"use client"

import { useState, useEffect, useCallback } from "react"
import { useCart } from "@/lib/cart-context"
import { Button } from "@/components/ui/button"
import { CartItem } from "@/components/cart-item"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { CreditCard, Lock, ArrowLeft, ShoppingBag, AlertCircle } from "lucide-react"
import Script from "next/script"
import { createRazorpayOrder, getRazorpayConfig } from "@/lib/actions/payment"

declare global {
  interface Window {
    Razorpay: any
  }
}

export default function PaymentPage() {
  const { cart, totalPrice, clearCart } = useCart()
  const router = useRouter()
  const [isProcessing, setIsProcessing] = useState(false)
  const [razorpayLoaded, setRazorpayLoaded] = useState(false)
  const [personalInfo, setPersonalInfo] = useState<any>({})
  const [razorpayKey, setRazorpayKey] = useState<string>("")
  const [error, setError] = useState<string>("")
  const [retryCount, setRetryCount] = useState(0)

  // Preload Razorpay configuration
  const loadRazorpayConfig = useCallback(async () => {
    try {
      const config = await getRazorpayConfig()
      if (config.success && config.keyId) {
        setRazorpayKey(config.keyId)
      } else {
        throw new Error("Failed to load payment configuration")
      }
    } catch (error) {
      console.error("Failed to get Razorpay config:", error)
      setError("Payment configuration failed to load. Please refresh the page.")
    }
  }, [])

  useEffect(() => {
    loadRazorpayConfig()

    // Load personal info from localStorage
    const storedInfo = localStorage.getItem("checkoutPersonalInfo")
    if (storedInfo) {
      setPersonalInfo(JSON.parse(storedInfo))
    } else {
      router.push("/checkout/personal-info")
    }
  }, [router, loadRazorpayConfig])

  useEffect(() => {
    // Check if cart is empty
    if (cart.length === 0) {
      router.push("/")
    }
  }, [cart, router])

  // Enhanced payment handler with better error handling and retry logic
  const handlePayment = useCallback(async () => {
    if (!razorpayKey) {
      setError("Payment configuration not loaded. Please refresh the page.")
      return
    }

    if (!razorpayLoaded) {
      setError("Payment gateway is still loading. Please wait a moment and try again.")
      return
    }

    setIsProcessing(true)
    setError("")

    try {
      // Create Razorpay order with timeout
      const orderPromise = createRazorpayOrder({
        amount: totalPrice,
        currency: "INR",
        receipt: `receipt_${Date.now()}`,
        notes: {
          customerName: `${personalInfo.firstName} ${personalInfo.lastName}`,
          customerPhone: personalInfo.phone,
          shippingAddress: personalInfo.address,
        },
      })

      // Add timeout to order creation
      const timeoutPromise = new Promise((_, reject) => setTimeout(() => reject(new Error("Request timeout")), 30000))

      const orderResponse = (await Promise.race([orderPromise, timeoutPromise])) as any

      if (!orderResponse.success || !orderResponse.order) {
        throw new Error(orderResponse.error || "Failed to create order")
      }

      // Enhanced Razorpay options with better error handling
      const options = {
        key: razorpayKey,
        amount: orderResponse.order.amount,
        currency: orderResponse.order.currency,
        name: "Reptile Factory",
        description: "Purchase from Reptile Factory",
        order_id: orderResponse.order.id,
        prefill: {
          name: `${personalInfo.firstName} ${personalInfo.lastName}`,
          contact: personalInfo.phone,
          email: personalInfo.email || "",
        },
        notes: {
          address: personalInfo.address,
          shipping_address: personalInfo.address,
          billing_address: personalInfo.address,
        },
        theme: {
          color: "#dc2626",
        },
        modal: {
          confirm_close: true,
          escape: true,
          animation: true,
          backdropclose: false,
          ondismiss: () => {
            setIsProcessing(false)
          },
        },
        retry: {
          enabled: true,
          max_count: 3,
        },
        timeout: 300,
        remember_customer: false,
        readonly: {
          contact: false,
          email: false,
          name: false,
        },
        hidden: {
          contact: false,
          email: false,
        },
        handler: (response: any) => {
          console.log("Payment successful:", response)
          clearCart()
          localStorage.removeItem("checkoutPersonalInfo")
          router.push(`/checkout/success?orderId=${response.razorpay_order_id}`)
        },
      }

      // Initialize Razorpay with enhanced error handling
      const razorpay = new window.Razorpay(options)

      // Handle payment failures
      razorpay.on("payment.failed", (response: any) => {
        console.error("Payment failed:", response.error)
        setError(`Payment failed: ${response.error.description || "Please try again"}`)
        setIsProcessing(false)
        setRetryCount((prev) => prev + 1)
      })

      // Handle browser compatibility issues
      razorpay.on("payment.error", (error: any) => {
        console.error("Payment error:", error)
        setError(`Payment error: ${error.description || "Please try a different browser or payment method"}`)
        setIsProcessing(false)
      })

      // Handle modal close
      razorpay.on("payment.cancel", () => {
        setIsProcessing(false)
      })

      // Open Razorpay checkout
      razorpay.open()
    } catch (error: any) {
      console.error("Error initiating payment:", error)
      if (error.message === "Request timeout") {
        setError("Payment request timed out. Please check your internet connection and try again.")
      } else {
        setError("Failed to initiate payment. Please try again or contact support.")
      }
      setIsProcessing(false)
      setRetryCount((prev) => prev + 1)
    }
  }, [razorpayKey, razorpayLoaded, totalPrice, personalInfo, clearCart, router])

  // Retry payment configuration
  const retryConfiguration = useCallback(() => {
    setError("")
    setRazorpayLoaded(false)
    loadRazorpayConfig()
  }, [loadRazorpayConfig])

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-32 text-center">
        <h1 className="text-2xl font-bold mb-4">Your cart is empty</h1>
        <p className="mb-8">Add some products to your cart to checkout</p>
        <Button onClick={() => router.push("/")}>Continue Shopping</Button>
      </div>
    )
  }

  return (
    <>
      <Script
        src="https://checkout.razorpay.com/v1/checkout.js"
        strategy="afterInteractive"
        onLoad={() => {
          console.log("[Razorpay] Script loaded successfully.", window.Razorpay);
          if (window.Razorpay) {
            setRazorpayLoaded(true);
          } else {
            console.warn("[Razorpay] Script loaded but window.Razorpay is undefined!");
            setError("Payment gateway loaded but is not available. Please refresh the page or try a different browser.");
          }
        }}
        onError={(e) => {
          console.error("[Razorpay] Script failed to load:", e);
          setError("Payment gateway failed to load. Please check your internet connection and refresh the page.");
        }}
      />
      <div className="container mx-auto px-4 py-16 md:py-32">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold mb-8 text-center">Payment</h1>

          <div className="flex flex-col md:flex-row gap-8">
            {/* Payment Section */}
            <div className="md:w-2/3">
              <div className="bg-dark-800 p-6 rounded-lg">
                <h2 className="text-xl font-semibold mb-6 flex items-center">
                  <CreditCard className="mr-2 h-5 w-5" />
                  Payment Method
                </h2>

                {error && (
                  <div className="mb-6 p-4 bg-red-900/80 border-2 border-red-600 rounded-lg flex flex-col items-center gap-4 animate-pulse">
                    <AlertCircle className="h-8 w-8 text-red-300" />
                    <p className="text-red-100 text-lg font-semibold text-center">{error}</p>
                    <Button
                      variant="destructive"
                      size="lg"
                      onClick={retryConfiguration}
                      className="border-red-500 hover:bg-red-900/60"
                    >
                      Retry Loading Payment Gateway
                    </Button>
                  </div>
                )}

                <div className="border border-dark-600 p-4 rounded-lg mb-6">
                  <div className="flex items-center gap-2 mb-4">
                    <CreditCard className="w-5 h-5" />
                    <span className="font-medium">Razorpay Secure Checkout</span>
                    {razorpayLoaded && (
                      <span className="text-xs bg-green-900/50 text-green-300 px-2 py-1 rounded">Ready</span>
                    )}
                  </div>

                  <p className="text-gray-400 mb-4">
                    You'll be redirected to Razorpay's secure payment gateway to complete your purchase. Supports all
                    major credit/debit cards, UPI, and net banking.
                  </p>

                  <div className="flex items-center gap-2 text-sm text-gray-400 mb-6">
                    <Lock className="w-4 h-4" />
                    <span>Your payment information is secure and encrypted</span>
                  </div>

                  <Button
                    onClick={handlePayment}
                    className="w-full bg-red-600 hover:bg-red-700 text-white sticky bottom-0 z-10 py-6 md:py-2 mt-4"
                    size="lg"
                    disabled={isProcessing || !razorpayKey || !razorpayLoaded}
                  >
                    {isProcessing ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                          className="mr-2 h-4 w-4 border-2 border-white border-t-transparent rounded-full"
                        />
                        Processing Payment...
                      </>
                    ) : !razorpayKey ? (
                      "Loading Payment Configuration..."
                    ) : !razorpayLoaded ? (
                      "Loading Payment Gateway..."
                    ) : (
                      <>
                        <ShoppingBag className="mr-2 h-4 w-4" />
                        Pay ₹{totalPrice.toFixed(2)}
                      </>
                    )}
                  </Button>
                </div>

                <Button variant="outline" className="w-full" onClick={() => router.push("/checkout/personal-info")}>
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Personal Information
                </Button>
              </div>
            </div>

            {/* Order Summary */}
            <div className="md:w-1/3">
              <div className="bg-dark-800 p-4 md:p-6 rounded-lg md:sticky md:top-24">
                <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

                <div className="divide-y divide-dark-600 max-h-[40vh] overflow-y-auto pr-2">
                  {cart.map((item) => (
                    <div key={`${item.id}-${item.size}`} className="py-4">
                      <CartItem item={item} />
                    </div>
                  ))}
                </div>

                <div className="border-t border-dark-600 mt-4 pt-4">
                  <div className="flex justify-between mb-2">
                    <span>Subtotal</span>
                    <span>₹{totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span>Shipping</span>
                    <span>Free</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg mt-4">
                    <span>Total</span>
                    <span>₹{totalPrice.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
