"use client"

import Image from "next/image"
import { Minus, Plus, Trash2 } from "lucide-react"
import { useCart } from "@/lib/cart-context"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useState } from "react"
import { motion } from "framer-motion"

interface CartItemProps {
  item: {
    id: number
    name: string
    price: number
    image1: string
    quantity: number
    size: string
  }
}

export function CartItem({ item }: CartItemProps) {
  const { removeFromCart, updateQuantity } = useCart()
  const [isRemoving, setIsRemoving] = useState(false)

  const handleRemove = () => {
    setIsRemoving(true)
    // Small delay to allow animation to complete
    setTimeout(() => {
      removeFromCart(item.id, item.size)
    }, 300)
  }

  return (
    <motion.div
      className="flex gap-4 items-start"
      animate={{ opacity: isRemoving ? 0 : 1, height: isRemoving ? 0 : "auto" }}
      transition={{ duration: 0.3 }}
    >
      <Link
        href={`/product/${item.id}`}
        className="relative w-20 h-20 flex-shrink-0 overflow-hidden rounded-md hover:opacity-90 transition-opacity"
        onClick={(e) => e.stopPropagation()}
      >
        <Image src={item.image1 || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
      </Link>
      <div className="flex-grow">
        <div className="flex justify-between">
          <Link
            href={`/product/${item.id}`}
            className="font-medium hover:text-gray-300 transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            {item.name}
          </Link>
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6 text-gray-400 hover:text-white -mt-1 -mr-1"
            onClick={handleRemove}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
        <p className="text-sm text-gray-400 mb-2">Size: {item.size}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center border border-dark-600 rounded-md">
            <button
              onClick={() => updateQuantity(item.id, item.size, Math.max(1, item.quantity - 1))}
              className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-white"
              aria-label="Decrease quantity"
            >
              <Minus className="w-3 h-3" />
            </button>
            <span className="w-8 text-center">{item.quantity}</span>
            <button
              onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
              className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-white"
              aria-label="Increase quantity"
            >
              <Plus className="w-3 h-3" />
            </button>
          </div>
          <div className="text-right">
            <span className="font-medium">₹{(item.price * item.quantity).toFixed(2)}</span>
            <p className="text-xs text-gray-400">₹{item.price.toFixed(2)} each</p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
