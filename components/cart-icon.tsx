"use client"

import { ShoppingCart, ShoppingBag } from "lucide-react"
import { useState, useEffect } from "react"
import { useCart } from "@/lib/cart-context"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { CartItem } from "@/components/cart-item"
import { motion, AnimatePresence } from "framer-motion"
import { useRouter } from "next/navigation"

export function CartIcon() {
  const [isClicked, setIsClicked] = useState(false)
  const { cart, totalItems, totalPrice } = useCart()
  const [isOpen, setIsOpen] = useState(false)
  const [showAddedNotification, setShowAddedNotification] = useState(false)
  const [lastAddedItem, setLastAddedItem] = useState<string | null>(null)
  const router = useRouter()

  // Listen for changes to the cart to show notification
  useEffect(() => {
    if (cart.length > 0) {
      const currentCartItems = JSON.stringify(cart)
      const storedCartItems = localStorage.getItem("previousCartState")

      if (storedCartItems !== currentCartItems) {
        // Cart has changed
        if (storedCartItems) {
          const previousCart = JSON.parse(storedCartItems)
          if (cart.length > previousCart.length) {
            // Item was added
            const newItem = cart[cart.length - 1]
            setLastAddedItem(newItem.name)
            setShowAddedNotification(true)

            // Hide notification after 3 seconds
            setTimeout(() => {
              setShowAddedNotification(false)
            }, 3000)
          }
        }

        // Update stored cart state
        localStorage.setItem("previousCartState", currentCartItems)
      }
    }
  }, [cart])

  const handleClick = () => {
    setIsClicked(true)
    setIsOpen(true)
    setTimeout(() => setIsClicked(false), 300)
  }

  const handleCheckout = () => {
    setIsOpen(false)
    // Use setTimeout to ensure drawer closes before navigation
    setTimeout(() => {
      router.push("/checkout/personal-info")
    }, 300)
  }

  return (
    <div className="relative">
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger asChild>
          <button
            onClick={handleClick}
            className={`p-2 rounded-full bg-dark-400 hover:bg-dark-300 transition-colors duration-200 relative ${isClicked ? "animate-click" : ""}`}
            aria-label={`Shopping cart with ${totalItems} items`}
          >
            <ShoppingCart className="w-6 h-6 text-gray-100" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </button>
        </SheetTrigger>
        <SheetContent className="bg-[#111] text-white border-none shadow-2xl w-full sm:max-w-xl px-0 pt-0 pb-0 flex flex-col h-screen">
          <div className="flex flex-col h-full">
            {/* Header */}
            <div className="px-8 pt-8 pb-4 border-b border-[#222] flex items-center justify-between">
              <span className="text-2xl font-bold">Your Cart</span>
              <button onClick={() => setIsOpen(false)} aria-label="Close cart" className="text-gray-400 hover:text-white text-2xl">&times;</button>
            </div>
            {/* Product List */}
            <div className="flex-1 overflow-y-auto px-8 py-6">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <ShoppingCart className="w-16 h-16 text-gray-500 mb-4" />
                  <p className="text-gray-400 mb-4">Your cart is empty</p>
                  <Button variant="outline" onClick={() => setIsOpen(false)}>
                    Continue Shopping
                  </Button>
                </div>
              ) : (
                <AnimatePresence>
                  {cart.map((item) => (
                    <motion.div
                      key={`${item.id}-${item.size}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="border-b border-[#222] pb-6 last:border-0"
                    >
                      <CartItem item={item} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>
            {/* Sticky Footer */}
            {cart.length > 0 && (
              <div className="sticky bottom-0 left-0 w-full bg-[#111] px-8 pt-4 pb-8 border-t border-[#222] shadow-2xl z-20">
                <div className="flex justify-between mb-2">
                  <span className="text-gray-300">Subtotal</span>
                  <span className="font-medium">₹{totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between mb-4">
                  <span className="text-gray-300">Shipping</span>
                  <span className="text-gray-300">Free</span>
                </div>
                <Button className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-4 rounded-lg flex items-center justify-center gap-2 text-lg mb-3" onClick={handleCheckout}>
                  <ShoppingBag className="mr-2 h-5 w-5" />
                  Checkout Now
                </Button>
                <Button variant="outline" onClick={() => setIsOpen(false)} className="w-full border-white text-white font-semibold py-3 px-4 rounded-lg">
                  Continue Shopping
                </Button>
              </div>
            )}
          </div>
        </SheetContent>
      </Sheet>

      {/* Item added notification */}
      <AnimatePresence>
        {showAddedNotification && lastAddedItem && (
          <motion.div
            initial={{ opacity: 0, y: 20, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: -20, x: "-50%" }}
            className="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-green-600 text-white px-4 py-2 rounded-md shadow-lg z-50"
          >
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-white rounded-full flex items-center justify-center">
                <span className="text-green-600 text-xs">✓</span>
              </div>
              <span>{lastAddedItem} added to cart</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
