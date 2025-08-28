"use client"

import { useState, useEffect } from "react"
import { HoodieCard } from "@/components/hoodie-card"
import { motion, AnimatePresence } from "framer-motion"

// Combine both men and women products with 'bestseller' badge
const bestsellerProducts = [
  {
    id: 1,
    name: "Reptile Classic Black",
    price: 1,
    image1: "https://i.pinimg.com/736x/92/06/56/920656e03f09691d871e149b5dad8f7f.jpg",
    image2: "https://i.pinimg.com/736x/94/d3/14/94d31436dfc73fcf93058089f69ffd96.jpg",
    badge: "bestseller" as const,
    gender: "men",
  },
  {
    id: 101,
    name: "Reptile Women's Classic Black",
    price: 149.99,
    image1: "https://i.pinimg.com/736x/92/06/56/920656e03f09691d871e149b5dad8f7f.jpg",
    image2: "https://i.pinimg.com/736x/94/d3/14/94d31436dfc73fcf93058089f69ffd96.jpg",
    badge: "bestseller" as const,
    gender: "women",
  },
]

export default function BestsellersPage() {
  const [filter, setFilter] = useState("all")
  const [filteredProducts, setFilteredProducts] = useState(bestsellerProducts)

  useEffect(() => {
    if (filter === "all") {
      setFilteredProducts(bestsellerProducts)
    } else {
      setFilteredProducts(bestsellerProducts.filter((product) => product.gender === filter))
    }
  }, [filter])

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-900 to-dark-900">
      <div className="container mx-auto px-4 py-32">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-5xl font-bold mb-8 text-center text-white"
        >
          Best Sellers
        </motion.h1>

        <div className="flex justify-center mb-8">
          <div className="inline-flex rounded-md shadow-sm" role="group">
            <button
              onClick={() => setFilter("all")}
              className={`px-4 py-2 text-sm font-medium rounded-l-lg ${
                filter === "all"
                  ? "bg-red-600 text-white"
                  : "bg-dark-700 text-gray-300 hover:bg-dark-600 hover:text-white"
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter("men")}
              className={`px-4 py-2 text-sm font-medium ${
                filter === "men"
                  ? "bg-red-600 text-white"
                  : "bg-dark-700 text-gray-300 hover:bg-dark-600 hover:text-white"
              }`}
            >
              Men
            </button>
            <button
              onClick={() => setFilter("women")}
              className={`px-4 py-2 text-sm font-medium rounded-r-lg ${
                filter === "women"
                  ? "bg-red-600 text-white"
                  : "bg-dark-700 text-gray-300 hover:bg-dark-600 hover:text-white"
              }`}
            >
              Women
            </button>
          </div>
        </div>

        <AnimatePresence>
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-8">
            {filteredProducts.map((product) => (
              <motion.div
                key={`${product.gender}-${product.id}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <HoodieCard {...product} variant="featured" badge={product.badge} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
