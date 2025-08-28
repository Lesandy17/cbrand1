"use client"
import { useEffect } from "react"
import { useAuth } from "@/lib/auth-context"
import { useCartStore } from "@/lib/store/cart-store"
import { Button } from "@/components/ui/button"
import { SplashScreen } from "@/components/splash-screen"
import { CustomCursor } from "@/components/custom-cursor"
import { Navbar } from "@/components/navbar"
import { CartProvider } from "@/lib/cart-context"
import { AuthProvider } from "@/lib/auth-context"
import Link from "next/link"
import { ToastProvider } from "@/components/ui/use-toast"
import { Inter } from "next/font/google"

const inter = Inter({ subsets: ["latin"] })

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <InnerClientLayout>{children}</InnerClientLayout>
    </AuthProvider>
  )
}

function InnerClientLayout({ children }: { children: React.ReactNode }) {
  const { user } = useAuth()
  const syncWithFirestore = useCartStore((state: any) => state.syncWithFirestore)

  useEffect(() => {
    if (user?.uid) {
      syncWithFirestore(user.uid)
    }
  }, [user, syncWithFirestore])

  return (
    <CartProvider>
      <SplashScreen />
      <Navbar />
      <ToastProvider>
        {children}
      </ToastProvider>
      <footer className="w-full py-8 px-4 bg-dark-600 text-gray-400">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-white font-medium mb-4">Shop</h3>
              <ul className="space-y-2">
                  <li>
                    <Link href="/collections/men" className="hover:text-white transition-colors">
                      All Products
                    </Link>
                  </li>
                  <li>
                    <Link href="/collections/women" className="hover:text-white transition-colors">
                      Women's Collection
                    </Link>
                  </li>
                  <li>
                    <Link href="/collections/men" className="hover:text-white transition-colors">
                      Men's Collection
                    </Link>
                  </li>
                  <li>
                    <Link href="/collections/new" className="hover:text-white transition-colors">
                      New Arrivals
                    </Link>
                  </li>
                  <li>
                    <Link href="/collections/bestsellers" className="hover:text-white transition-colors">
                      Best Sellers
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-white font-medium mb-4">Info</h3>
                <ul className="space-y-2">
                  <li>
                    <Link href="/about" className="hover:text-white transition-colors">
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link href="/contact" className="hover:text-white transition-colors">
                      Contact
                    </Link>
                  </li>
                  <li>
                    <Link href="/faq" className="hover:text-white transition-colors">
                      FAQ
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-white font-medium mb-4">Policies</h3>
                <ul className="space-y-2">
                  <li>
                    <Link href="/shipping" className="hover:text-white transition-colors">
                      Shipping & Returns
                    </Link>
                  </li>
                  <li>
                    <Link href="/terms" className="hover:text-white transition-colors">
                      Terms & Conditions
                    </Link>
                  </li>
                  <li>
                    <Link href="/privacy" className="hover:text-white transition-colors">
                      Privacy Policy
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-white font-medium mb-4">Newsletter</h3>
                <p className="mb-4">Subscribe to get special offers and updates</p>
                <div className="flex flex-col sm:flex-row">
                  <input
                    type="email"
                    placeholder="Your email"
                    className="bg-dark-500 border-none p-2 w-full mb-2 sm:mb-0"
                  />
                  <Button variant="accent" className="sm:ml-2">
                    Subscribe
                  </Button>
                </div>
              </div>
            </div>
            <div className="border-t border-dark-500 mt-8 pt-8 text-center">
              <p>&copy; 2025 Reptile Factory. All rights reserved.</p>
            </div>
          </div>
        </footer>
        <CustomCursor />
      </CartProvider>
  )
}
