"use client"

import { useState, useEffect } from "react"
import { HoodieCard } from "@/components/hoodie-card"
import { Button } from "@/components/ui/button"
import { motion, AnimatePresence } from "framer-motion"
import { womenProducts } from "@/lib/product-data"

export default function WomenCollectionPage() {
  const [filter, setFilter] = useState("all")
  const [filteredHoodies, setFilteredHoodies] = useState(womenProducts)

  useEffect(() => {
    setFilteredHoodies(filter === "all" ? womenProducts : womenProducts.filter((hoodie) => hoodie.badge === filter))
  }, [filter])

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-500">
      {/* Hero Section with Video */}
      <div className="relative h-[50vh] overflow-hidden">
        <div className="absolute inset-0 w-full h-full">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
            poster="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop"
          >
            <source
              src="https://cdn.pixabay.com/vimeo/135736844/clothing-1006.mp4?width=1280&hash=a9a3cb4d7a7c54ff78f4dc8a08f2e3a5c5f9d93e"
              type="video/mp4"
            />
            Your browser does not support the video tag.
          </video>
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/70 flex items-end">
          <div className="container mx-auto px-4 pb-20">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-6xl font-bold text-white mb-4"
            >
              Women's Collection
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl text-gray-200 max-w-xl"
            >
              Discover our latest collection of premium hoodies designed specifically for women.
            </motion.p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap justify-center mb-12 gap-3"
        >
          <Button
            variant={filter === "all" ? "accent" : "outline"}
            onClick={() => setFilter("all")}
            className="hover:scale-105 transition-transform bg-white/10 backdrop-blur-sm"
          >
            All
          </Button>
          <Button
            variant={filter === "new" ? "accent" : "outline"}
            onClick={() => setFilter("new")}
            className="hover:scale-105 transition-transform bg-white/10 backdrop-blur-sm"
          >
            New Arrivals
          </Button>
          <Button
            variant={filter === "bestseller" ? "accent" : "outline"}
            onClick={() => setFilter("bestseller")}
            className="hover:scale-105 transition-transform bg-white/10 backdrop-blur-sm"
          >
            Best Sellers
          </Button>
          <Button
            variant={filter === "sale" ? "accent" : "outline"}
            onClick={() => setFilter("sale")}
            className="hover:scale-105 transition-transform bg-white/10 backdrop-blur-sm"
          >
            Sale
          </Button>
        </motion.div>

        {/* Products Grid */}
        <AnimatePresence>
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
            {filteredHoodies.map((hoodie) => (
              <motion.div
                key={hoodie.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <HoodieCard {...hoodie} variant="featured" badge={hoodie.badge} discount={hoodie.discount} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Features Section - Reduced size */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center p-4 bg-white/10 backdrop-blur-sm rounded-lg"
          >
            <h3 className="text-lg font-medium mb-1">Premium Quality</h3>
            <p className="text-gray-200 text-sm">Crafted with the finest materials for lasting comfort</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-center p-4 bg-white/10 backdrop-blur-sm rounded-lg"
          >
            <h3 className="text-lg font-medium mb-1">Stylish Design</h3>
            <p className="text-gray-200 text-sm">Contemporary designs that make a statement</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-center p-4 bg-white/10 backdrop-blur-sm rounded-lg"
          >
            <h3 className="text-lg font-medium mb-1">Perfect Fit</h3>
            <p className="text-gray-200 text-sm">Designed specifically for women's comfort</p>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
