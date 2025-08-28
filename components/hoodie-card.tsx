"use client"

import type React from "react"
import Image from "next/image"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/lib/cart-context"
import Link from "next/link"
import { Check, ShoppingCart } from "lucide-react"
import { motion } from "framer-motion"

interface HoodieCardProps {
  id: number
  name: string
  price: number
  image1: string
  image2: string
  badge?: "sale" | "new" | "limited"
  discount?: number
  variant?: "default" | "minimal" | "featured" | "compact"
}

export function HoodieCard({ id, name, price, image1, image2, badge, discount, variant = "default" }: HoodieCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [isAdding, setIsAdding] = useState(false)
  const [isAdded, setIsAdded] = useState(false)
  const cartActions = useCart()
  const { addToCart } = cartActions

  const originalPrice = discount ? price / (1 - discount / 100) : price

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    setIsAdding(true)

    // Simulate adding to cart with a slight delay for better UX
    setTimeout(() => {
      addToCart({
        id,
        name,
        price,
        image1,
        quantity: 1,
        size: "M",
      })

      setIsAdding(false)
      setIsAdded(true)

      // Reset the added state after a delay
      setTimeout(() => {
        setIsAdded(false)
      }, 2000)
    }, 300)
  }

  if (variant === "minimal") {
    return (
      <Link href={`/product/${id}`} className="group">
        <div className="bg-dark-800 rounded-lg overflow-hidden transition-transform duration-300 group-hover:-translate-y-1">
          <div
            className="relative aspect-square"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <Image
              src={isHovered ? image2 : image1}
              alt={name}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              className="object-cover transition-opacity duration-300"
              priority={variant === "featured"}
            />
            {badge && (
              <Badge variant={badge} className="absolute top-2 left-2">
                {badge === "sale" ? `${discount}% OFF` : badge.toUpperCase()}
              </Badge>
            )}
          </div>
          <div className="p-3">
            <h3 className="text-sm font-medium text-gray-100">{name}</h3>
            <div className="flex items-center gap-2">
              <p className="text-gray-100">₹{price.toFixed(2)}</p>
              {discount && <p className="text-gray-400 line-through text-sm">₹{originalPrice.toFixed(2)}</p>}
            </div>
          </div>
        </div>
      </Link>
    )
  }

  if (variant === "featured") {
    return (
      <Link href={`/product/${id}`} className="group">
        <div className="bg-gradient-to-b from-dark-600 to-dark-800 rounded-lg overflow-hidden transition-all duration-300 group-hover:shadow-lg group-hover:shadow-red-900/20">
          <div
            className="relative aspect-square"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <Image
              src={isHovered ? image2 : image1}
              alt={name}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-opacity duration-300"
              priority
            />
            {badge && (
              <Badge variant={badge} className="absolute top-3 left-3">
                {badge === "sale" ? `${discount}% OFF` : badge.toUpperCase()}
              </Badge>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
              <div className="p-4 w-full">
                <Button onClick={handleQuickAdd} className="w-full" variant="accent" disabled={isAdding || isAdded}>
                  {isAdding ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                      className="mr-2 h-4 w-4 border-2 border-white border-t-transparent rounded-full"
                    />
                  ) : isAdded ? (
                    <Check className="mr-2 h-4 w-4" />
                  ) : (
                    <ShoppingCart className="mr-2 h-4 w-4" />
                  )}
                  {isAdding ? "Adding..." : isAdded ? "Added to Cart" : "Quick Add"}
                </Button>
              </div>
            </div>
          </div>
          <div className="p-4">
            <h3 className="text-lg font-semibold text-gray-100">{name}</h3>
            <div className="flex items-center gap-2 mt-1">
              <p className="text-gray-100 text-lg">₹{price.toFixed(2)}</p>
              {discount && <p className="text-gray-400 line-through">₹{originalPrice.toFixed(2)}</p>}
            </div>
          </div>
        </div>
      </Link>
    )
  }

  if (variant === "compact") {
    return (
      <Link
        href={`/product/${id}`}
        className="flex gap-3 items-center p-2 hover:bg-dark-800 rounded-lg transition-colors"
      >
        <div className="relative w-16 h-16 rounded overflow-hidden flex-shrink-0">
          <Image src={image1 || "/placeholder.svg"} alt={name} fill sizes="64px" className="object-cover" />
        </div>
        <div>
          <h3 className="text-sm font-medium text-gray-100">{name}</h3>
          <p className="text-gray-400 text-xs">₹{price.toFixed(2)}</p>
        </div>
      </Link>
    )
  }

  // Default variant
  return (
    <Link href={`/product/${id}`} className="group">
      <div className="bg-dark-800 rounded-lg overflow-hidden transition-transform duration-300 group-hover:-translate-y-1">
        <div
          className="relative aspect-square"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <Image
            src={isHovered ? image2 : image1}
            alt={name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            className="object-cover transition-opacity duration-300"
          />
          {badge && (
            <Badge variant={badge} className="absolute top-2 left-2">
              {badge === "sale" ? `${discount}% OFF` : badge.toUpperCase()}
            </Badge>
          )}
        </div>
        <div className="p-4">
          <h3 className="text-lg font-semibold text-gray-100">{name}</h3>
          <div className="flex items-center gap-2 mb-4">
            <p className="text-gray-100">₹{price.toFixed(2)}</p>
            {discount && <p className="text-gray-400 line-through">₹{originalPrice.toFixed(2)}</p>}
          </div>
          <Button
            onClick={handleQuickAdd}
            className="w-full"
            variant={isAdded ? "accent" : "outline"}
            disabled={isAdding}
          >
            {isAdding ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                className="mr-2 h-4 w-4 border-2 border-white border-t-transparent rounded-full"
              />
            ) : isAdded ? (
              <Check className="mr-2 h-4 w-4" />
            ) : null}
            {isAdding ? "Adding..." : isAdded ? "Added to Cart" : "Add to Cart"}
          </Button>
        </div>
      </div>
    </Link>
  )
}
