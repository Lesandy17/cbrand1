

import { create } from "zustand";
import { db } from "@/lib/firebase";
import { doc, setDoc, getDoc, onSnapshot, Unsubscribe } from "firebase/firestore";

type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
  size?: string;
};

type CartState = {
  items: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string, size?: string) => void;
  updateQuantity: (id: string, size: string, qty: number) => void;
  clearCart: () => void;
  setCart: (items: CartItem[]) => void;
  syncWithFirestore: (uid: string) => Promise<void>;
  listenToFirestoreCart: (uid: string) => void;
  stopListeningToFirestoreCart: () => void;
  _unsubscribe: Unsubscribe | null;
  _currentUid: string | null;
};

export const useCartStore = create<CartState>((set, get) => ({
  items: typeof window !== "undefined"
    ? JSON.parse(localStorage.getItem("cart") || "[]")
    : [],
  addToCart: (item: CartItem) => {
    const items = [...get().items];
    const idx = items.findIndex(i => i.id === item.id && i.size === item.size);
    if (idx > -1) {
      items[idx].quantity += item.quantity;
    } else {
      items.push(item);
    }
    localStorage.setItem("cart", JSON.stringify(items));
    set({ items });
    const uid = get()._currentUid;
    if (uid) setDoc(doc(db, "carts", uid), { items });
  },
  removeFromCart: (id: string, size?: string) => {
    const items = get().items.filter(i => !(i.id === id && i.size === size));
    localStorage.setItem("cart", JSON.stringify(items));
    set({ items });
    const uid = get()._currentUid;
    if (uid) setDoc(doc(db, "carts", uid), { items });
  },
  updateQuantity: (id: string, size: string, qty: number) => {
    const items = get().items.map(i =>
      i.id === id && i.size === size ? { ...i, quantity: qty } : i
    );
    localStorage.setItem("cart", JSON.stringify(items));
    set({ items });
    const uid = get()._currentUid;
    if (uid) setDoc(doc(db, "carts", uid), { items });
  },
  clearCart: () => {
    localStorage.removeItem("cart");
    set({ items: [] });
    const uid = get()._currentUid;
    if (uid) setDoc(doc(db, "carts", uid), { items: [] });
  },
  setCart: (items: CartItem[]) => {
    localStorage.setItem("cart", JSON.stringify(items));
    set({ items });
    const uid = get()._currentUid;
    if (uid) setDoc(doc(db, "carts", uid), { items });
  },
  syncWithFirestore: async (uid: string) => {
    set({ _currentUid: uid });
    const localItems = get().items;
    const cartRef = doc(db, "carts", uid);
    const snap = await getDoc(cartRef);
    let merged = localItems;
    if (snap.exists()) {
      const remote = snap.data().items || [];
      const map = new Map();
      [...remote, ...localItems].forEach((item: CartItem) => {
        const key = item.id + (item.size || "");
        if (!map.has(key) || item.quantity > map.get(key).quantity) {
          map.set(key, item);
        }
      });
      merged = Array.from(map.values());
    }
    await setDoc(cartRef, { items: merged });
    set({ items: merged });
    localStorage.setItem("cart", JSON.stringify(merged));
    get().listenToFirestoreCart(uid);
  },
  listenToFirestoreCart: (uid: string) => {
    if (get()._unsubscribe) get()._unsubscribe!();
    const cartRef = doc(db, "carts", uid);
    const unsubscribe = onSnapshot(cartRef, (snap) => {
      if (snap.exists()) {
        const items = snap.data().items || [];
        set({ items });
        localStorage.setItem("cart", JSON.stringify(items));
      }
    });
    set({ _unsubscribe: unsubscribe, _currentUid: uid });
  },
  stopListeningToFirestoreCart: () => {
    if (get()._unsubscribe) get()._unsubscribe!();
    set({ _unsubscribe: null, _currentUid: null });
  },
  _unsubscribe: null,
  _currentUid: null,
}));
