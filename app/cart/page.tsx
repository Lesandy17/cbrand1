"use client"

import { useCart } from "@/lib/cart-context"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function CartPage() {
  const { cart, totalItems } = useCart()

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-xl bg-black rounded-xl shadow-2xl p-6">
        <h1 className="text-3xl font-bold mb-6">Your Cart</h1>
        {totalItems === 0 ? (
          <div className="flex flex-col items-center justify-center py-16">
            <p className="mb-4 text-lg">No items in your cart.</p>
            <Link href="/">
              <Button className="bg-pink-600 hover:bg-pink-700 text-white font-semibold px-6 py-3 rounded-lg">Browse Products</Button>
            </Link>
          </div>
        ) : (
          <>
            <div className="flex flex-col gap-6">
              {cart.map((item: any) => (
                <div key={item.id} className="flex items-center gap-4 border-b border-gray-700 pb-6">
                  <img src={item.image || "/placeholder.jpg"} alt={item.name} className="w-20 h-20 object-cover rounded-lg" />
                  <div className="flex-1">
                    <p className="font-semibold text-lg">{item.name}</p>
                    <p className="text-gray-400 text-sm">Size: {item.size || "M"}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <Button variant="ghost" size="icon" className="border border-gray-700 text-white" onClick={() => item.decrement && item.decrement(item.id)}>-</Button>
                      <span className="px-3 text-lg font-bold">{item.quantity}</span>
                      <Button variant="ghost" size="icon" className="border border-gray-700 text-white" onClick={() => item.increment && item.increment(item.id)}>+</Button>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-xl">₹{item.price}</p>
                    <p className="text-gray-400 text-sm">₹{item.price} each</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <div className="flex justify-between mb-2">
                <span className="text-lg">Subtotal</span>
                <span className="font-bold text-lg">₹{cart.reduce((sum: number, item: any) => sum + item.price * item.quantity, 0)}</span>
              </div>
              <div className="flex justify-between mb-6">
                <span className="text-lg">Shipping</span>
                <span className="font-bold text-lg">Free</span>
              </div>
              <div className="flex flex-col gap-4">
                <Button className="bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-4 rounded-lg flex items-center justify-center gap-2">
                  <span className="material-icons">shopping_bag</span> Checkout Now
                </Button>
                <Link href="/">
                  <Button variant="outline" className="w-full border-white text-white font-semibold py-3 px-4 rounded-lg">Continue Shopping</Button>
                </Link>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
