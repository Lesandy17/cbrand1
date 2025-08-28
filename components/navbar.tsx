"use client"

import { useState } from "react"
import Link from "next/link"
import { Search, User, ShoppingCart, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Logo } from "./logo"
import { SearchDialog } from "./search-dialog"
import { useAuth } from "@/lib/auth-context"
import { useCart } from "@/lib/cart-context"

export function Navbar() {
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { user } = useAuth()
  const { cart, totalItems } = useCart()

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black">
        {/* Desktop Navigation */}
        <div className="hidden lg:block">
          <div className="max-w-7xl mx-auto px-8">
            <div className="flex items-center justify-center h-20">
              {/* Perfectly Centered Navigation Container */}
              <div className="flex items-center justify-center gap-[36px]">
                {/* Left group */}
                <div className="flex items-center gap-[36px]">
                  <Link
                    href="/collections/men"
                    className="text-white text-lg font-bold hover:text-gray-300 transition-colors duration-200"
                  >
                    Men
                  </Link>
                  <Link
                    href="/collections/women"
                    className="text-white text-lg font-bold hover:text-gray-300 transition-colors duration-200 ml-16"
                  >
                    Women
                  </Link>
                </div>
                {/* Center logo */}
                <div className="flex items-center justify-center mx-6">
                  <Link href="/">
                    <Logo />
                  </Link>
                </div>
                {/* Right group */}
                <div className="flex items-center gap-[36px]">
                  <Link
                    href="/collections/new"
                    className="text-white text-lg font-bold hover:text-gray-300 transition-colors duration-200"
                  >
                    New
                  </Link>
                  <Link
                    href="/collections/bestsellers"
                    className="text-white text-lg font-bold hover:text-gray-300 transition-colors duration-200 ml-16"
                  >
                    Bestsellers
                  </Link>
                </div>
              </div>

              {/* Right Side Icons - Positioned Absolutely */}
              <div className="absolute right-8 flex items-center space-x-4">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsSearchOpen(true)}
                  className="text-white hover:text-gray-300 hover:bg-gray-800 w-11 h-11"
                >
                  <Search className="h-6 w-6" />
                </Button>

                {/* Cart Icon triggers drawer */}
                <div>
                  {/* Import and use CartIcon component here */}
                  {/* ...existing code... */}
                  {require('@/components/cart-icon').CartIcon()}
                </div>

                {/* Admin Dashboard link for admin users */}
                {user && user.email === "reptilefactory0@gmail.com" && (
                  <Link href="/admin">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-white hover:text-yellow-400 hover:bg-gray-800 w-11 h-11 border border-yellow-400"
                    >
                      <span className="font-bold">Admin</span>
                    </Button>
                  </Link>
                )}
                <Link href={user ? "/profile" : "/login"}>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-white hover:text-gray-300 hover:bg-gray-800 w-11 h-11"
                  >
                    <User className="h-6 w-6" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Navigation - Perfectly Centered */}
        <div className="lg:hidden">
          <div className="flex items-center justify-between h-16 px-4">
            {/* Left - Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white hover:text-gray-300 hover:bg-gray-800 min-w-[44px] min-h-[44px]"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>

            {/* Center - Logo (Perfectly Centered) */}
            <div className="absolute left-1/2 transform -translate-x-1/2">
              <Link href="/">
                <Logo />
              </Link>
            </div>

            {/* Right - User Options */}
            <div className="flex items-center space-x-2">
              {/* Cart Icon triggers drawer */}
              <div>
                {require('@/components/cart-icon').CartIcon()}
              </div>

              <Link href={user ? "/profile" : "/login"}>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-white hover:text-gray-300 hover:bg-gray-800 min-w-[44px] min-h-[44px]"
                >
                  <User className="h-6 w-6" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Mobile Menu Dropdown - Centered Items */}
          {isMobileMenuOpen && (
            <div className="bg-black border-t border-gray-800">
              <div className="px-4 py-4 space-y-4 text-center">
                <Link
                  href="/collections/men"
                  className="block text-white text-lg font-bold hover:text-gray-300 transition-colors py-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Men
                </Link>
                <Link
                  href="/collections/women"
                  className="block text-white text-lg font-bold hover:text-gray-300 transition-colors py-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Women
                </Link>
                <Link
                  href="/collections/new"
                  className="block text-white text-lg font-bold hover:text-gray-300 transition-colors py-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  New
                </Link>
                <Link
                  href="/collections/bestsellers"
                  className="block text-white text-lg font-bold hover:text-gray-300 transition-colors py-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Bestsellers
                </Link>
                <div className="flex justify-center">
                  <Button
                    variant="ghost"
                    onClick={() => {
                      setIsSearchOpen(true)
                      setIsMobileMenuOpen(false)
                    }}
                    className="text-white hover:text-gray-300 hover:bg-gray-800 py-2"
                  >
                    <Search className="h-6 w-6 mr-2" />
                    Search
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      <SearchDialog open={isSearchOpen} onOpenChange={setIsSearchOpen} />
    </>
  )
}
