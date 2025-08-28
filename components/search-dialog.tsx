"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Search, X } from "lucide-react"
import { HoodieCard } from "@/components/hoodie-card"
import { searchProducts } from "@/lib/product-data"
import { motion, AnimatePresence } from "framer-motion"

interface SearchDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function SearchDialog({ open, onOpenChange }: SearchDialogProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState([])
  const [isSearching, setIsSearching] = useState(false)

  useEffect(() => {
    if (searchQuery.trim().length > 2) {
      setIsSearching(true)

      // Simulate search delay
      const timer = setTimeout(() => {
        const results = searchProducts(searchQuery)
        setSearchResults(results)
        setIsSearching(false)
      }, 500)

      return () => clearTimeout(timer)
    } else {
      setSearchResults([])
    }
  }, [searchQuery])

  const handleClearSearch = () => {
    setSearchQuery("")
    setSearchResults([])
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[800px] bg-dark-800 border-dark-600 max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">Search Products</DialogTitle>
        </DialogHeader>

        <div className="relative mt-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for products..."
            className="pl-10 pr-10 py-6 bg-dark-700 border-dark-600"
            autoFocus
          />
          {searchQuery && (
            <button
              onClick={handleClearSearch}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
            >
              <X size={18} />
            </button>
          )}
        </div>

        <div className="mt-6">
          {isSearching ? (
            <div className="flex justify-center py-8">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                className="h-8 w-8 border-2 border-red-500 border-t-transparent rounded-full"
              />
            </div>
          ) : searchQuery.trim().length > 2 ? (
            searchResults.length > 0 ? (
              <div>
                <p className="text-sm text-gray-400 mb-4">
                  Found {searchResults.length} results for "{searchQuery}"
                </p>
                <AnimatePresence>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {searchResults.map((product) => (
                      <motion.div
                        key={product.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                      >
                        <HoodieCard {...product} variant="minimal" badge={product.badge} discount={product.discount} />
                      </motion.div>
                    ))}
                  </div>
                </AnimatePresence>
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-400">No products found for "{searchQuery}"</p>
                <p className="text-sm text-gray-500 mt-2">Try a different search term</p>
              </div>
            )
          ) : searchQuery.trim().length > 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-400">Type at least 3 characters to search</p>
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-400">Start typing to search for products</p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
