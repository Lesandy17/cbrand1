"use client"

import { useState } from "react"
import { useCart } from "@/lib/cart-context"
import { ProductGallery } from "@/components/product-gallery"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { HoodieCard } from "@/components/hoodie-card"
import { Minus, Plus, Check, ShoppingBag, CreditCard } from "lucide-react"
import { getProductById, getAllProducts } from "@/lib/product-data"
import { motion } from "framer-motion"
import Script from "next/script"
import { useRouter } from "next/navigation"

declare global {
  interface Window {
    Razorpay: any
  }
}

import React from "react"
export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = React.use(params);
  const productId = id;
  const [quantity, setQuantity] = useState(1)
  const [selectedSize, setSelectedSize] = useState("M")
  const [isAdding, setIsAdding] = useState(false)
  const [isAdded, setIsAdded] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [razorpayLoaded, setRazorpayLoaded] = useState(false)
  const { addToCart } = useCart()
  const router = useRouter()

  const product = getProductById(productId)
  const allProducts = getAllProducts()
  const relatedProducts = allProducts.filter((p) => p.id !== productId).slice(0, 4)

  if (!product) {
    return <div className="container mx-auto px-4 py-32 text-center">Product not found</div>
  }

  const images = [product.image1, product.image2, product.image1, product.image2]

  const handleAddToCart = () => {
    setIsAdding(true)
    setTimeout(() => {
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image1: product.image1,
        quantity,
        size: selectedSize,
      })
      setIsAdding(false)
      setIsAdded(true)
      setTimeout(() => setIsAdded(false), 2000)
    }, 500)
  }

  const handleBuyNow = async () => {
    // First add to cart so the item is saved
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image1: product.image1,
      quantity,
      size: selectedSize,
    })

    // Redirect to checkout page
    router.push("/checkout/personal-info")
  }

  return (
    <>
      <Script
        src="https://checkout.razorpay.com/v1/checkout.js"
        onLoad={() => setRazorpayLoaded(true)}
        strategy="afterInteractive"
      />
      <div className="container mx-auto px-4 py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <ProductGallery images={images} name={product.name} />

          <div className="flex flex-col">
            <h1 className="text-3xl font-bold mb-2">{product.name}</h1>

            {product.badge && (
              <Badge
                variant={product.badge === "bestseller" ? "secondary" : product.badge}
                className="mb-4 w-fit"
              >
                {product.badge === "sale"
                  ? `${product.discount}% OFF`
                  : product.badge === "bestseller"
                  ? "BESTSELLER"
                  : product.badge.toUpperCase()}
              </Badge>
            )}

            <div className="mb-6">
              {product.discount ? (
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold">₹{product.price.toFixed(2)}</span>
                  <span className="text-gray-400 line-through">
                    ₹{(product.price / (1 - (product.discount || 0) / 100)).toFixed(2)}
                  </span>
                </div>
              ) : (
                <span className="text-2xl font-bold">₹{product.price.toFixed(2)}</span>
              )}
            </div>

            <p className="text-gray-300 mb-8">{product.description}</p>

            <div className="mb-6">
              <h3 className="text-sm font-medium mb-2">Size</h3>
              <div className="flex gap-2">
                {["S", "M", "L", "XL", "XXL"].map((size) => (
                  <button
                    key={size}
                    className={`w-10 h-10 flex items-center justify-center border ${
                      selectedSize === size ? "border-white bg-dark-600" : "border-gray-600 hover:border-gray-400"
                    }`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-sm font-medium mb-2">Quantity</h3>
              <div className="flex items-center">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 flex items-center justify-center border border-gray-600"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <div className="w-16 h-10 flex items-center justify-center border-t border-b border-gray-600">
                  {quantity}
                </div>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 flex items-center justify-center border border-gray-600"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Button onClick={handleAddToCart} size="lg" variant="outline" disabled={isAdding}>
                {isAdding ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                    className="mr-2 h-5 w-5 border-2 border-white border-t-transparent rounded-full"
                  />
                ) : isAdded ? (
                  <Check className="mr-2 h-5 w-5" />
                ) : (
                  <ShoppingBag className="mr-2 h-5 w-5" />
                )}
                {isAdding ? "Adding..." : isAdded ? "Added" : "Add to Cart"}
              </Button>

              <Button onClick={handleBuyNow} size="lg" variant="accent" disabled={isProcessing}>
                {isProcessing ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                    className="mr-2 h-5 w-5 border-2 border-white border-t-transparent rounded-full"
                  />
                ) : (
                  <CreditCard className="mr-2 h-5 w-5" />
                )}
                {isProcessing ? "Processing..." : "Buy Now"}
              </Button>
            </div>
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-6">You May Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {relatedProducts.map((product) => (
              <HoodieCard
                key={product.id}
                {...product}
                variant="minimal"
                badge={product.badge}
                discount={product.discount}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
