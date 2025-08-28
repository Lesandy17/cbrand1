"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useCart } from "@/lib/cart-context"
import { Button } from "@/components/ui/button"
import { CartItem } from "@/components/cart-item"
import { Check, CreditCard, Lock, ShoppingBag } from "lucide-react"
import { createRazorpayOrder, getRazorpayConfig } from "@/lib/actions/payment"
import Script from "next/script"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"

declare global {
  interface Window {
    Razorpay: any
  }
}

export default function CheckoutPage() {
  const { cart, totalPrice, clearCart } = useCart()
  const [step, setStep] = useState(1)
  const [paymentProcessing, setPaymentProcessing] = useState(false)
  const [paymentComplete, setPaymentComplete] = useState(false)
  const [razorpayLoaded, setRazorpayLoaded] = useState(false)
  const [razorpayKey, setRazorpayKey] = useState<string>("")
  const [orderDetails, setOrderDetails] = useState({
    firstName: "",
    lastName: "",
    email: "",
    address: "",
    city: "",
    postalCode: "",
    country: "India",
  })
  const [orderId, setOrderId] = useState("")
  const router = useRouter()

  useEffect(() => {
    // Get Razorpay configuration from server
    const getRazorpayKey = async () => {
      try {
        const config = await getRazorpayConfig()
        if (config.success && config.keyId) {
          setRazorpayKey(config.keyId)
        }
      } catch (error) {
        console.error("Failed to get Razorpay config:", error)
      }
    }

    getRazorpayKey()

    if (typeof window !== "undefined" && window.Razorpay) {
      setRazorpayLoaded(true)
    }
  }, [])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setOrderDetails((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handlePayment = async () => {
    if (!razorpayKey) {
      alert("Payment configuration not loaded. Please refresh the page.")
      return
    }

    if (!razorpayLoaded) {
      alert("Payment gateway is still loading. Please try again in a moment.")
      return
    }

    setPaymentProcessing(true)

    try {
      // Create a Razorpay order
      const result = await createRazorpayOrder({
        amount: totalPrice,
        currency: "INR",
        receipt: `receipt_${Date.now()}`,
        notes: {
          customerName: `${orderDetails.firstName} ${orderDetails.lastName}`,
          customerEmail: orderDetails.email,
        },
      })

      if (!result.success || !result.order) {
        throw new Error(result.error || "Failed to create order")
      }

      setOrderId(result.order.id)

      // Initialize Razorpay payment
      const options = {
        key: razorpayKey,
        amount: result.order.amount,
        currency: result.order.currency,
        name: "Reptile Factory",
        description: "Purchase from Reptile Factory",
        order_id: result.order.id,
        handler: (response: any) => {
          // Payment successful
          console.log("Payment successful:", response)
          setPaymentProcessing(false)
          setPaymentComplete(true)
          clearCart()

          // Redirect to success page
          router.push(`/checkout/success?orderId=${response.razorpay_order_id}`)
        },
        prefill: {
          name: `${orderDetails.firstName} ${orderDetails.lastName}`,
          email: orderDetails.email,
          contact: "",
        },
        theme: {
          color: "#dc2626",
        },
      }

      const razorpay = new window.Razorpay(options)
      razorpay.open()

      razorpay.on("payment.failed", (response: any) => {
        console.error("Payment failed:", response.error)
        setPaymentProcessing(false)
        alert("Payment failed: " + response.error.description)
      })
    } catch (error) {
      console.error("Error initiating payment:", error)
      setPaymentProcessing(false)
      alert("Failed to initiate payment. Please try again.")
    }
  }

  if (cart.length === 0 && !paymentComplete) {
    return (
      <div className="container mx-auto px-4 py-32 text-center">
        <h1 className="text-2xl font-bold mb-4">Your cart is empty</h1>
        <p className="mb-8">Add some products to your cart to checkout</p>
        <Button onClick={() => router.push("/")}>Continue Shopping</Button>
      </div>
    )
  }

  if (paymentComplete) {
    return (
      <div className="container mx-auto px-4 py-32 max-w-2xl mx-auto text-center">
        <div className="bg-dark-800 p-8 rounded-lg">
          <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold mb-4">Payment Successful!</h1>
          <p className="mb-8 text-gray-300">Your order has been placed and will be processed soon.</p>
          <p className="mb-4 text-gray-300">Order reference: #{orderId.slice(-8)}</p>
          <Button onClick={() => router.push("/")} className="mt-4">
            Continue Shopping
          </Button>
        </div>
      </div>
    )
  }

  return (
    <>
      <Script
        src="https://checkout.razorpay.com/v1/checkout.js"
        onLoad={() => setRazorpayLoaded(true)}
        strategy="afterInteractive"
      />
      <div className="container mx-auto px-4 py-16 md:py-32">
        <h1 className="text-3xl font-bold mb-8 text-center">Checkout</h1>

        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-2/3">
            <div className="bg-dark-800 p-6 rounded-lg mb-6">
              <h2 className="text-xl font-semibold mb-4">
                {step === 1 ? "1. Shipping Information" : "✓ Shipping Information"}
              </h2>

              {step === 1 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm mb-1">First Name</label>
                    <input
                      type="text"
                      name="firstName"
                      value={orderDetails.firstName}
                      onChange={handleInputChange}
                      className="w-full p-2 bg-dark-700 border border-dark-600 rounded"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-1">Last Name</label>
                    <input
                      type="text"
                      name="lastName"
                      value={orderDetails.lastName}
                      onChange={handleInputChange}
                      className="w-full p-2 bg-dark-700 border border-dark-600 rounded"
                      required
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm mb-1">Email (for order confirmation)</label>
                    <input
                      type="email"
                      name="email"
                      value={orderDetails.email}
                      onChange={handleInputChange}
                      className="w-full p-2 bg-dark-700 border border-dark-600 rounded"
                      required
                      placeholder="Enter your email"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm mb-1">Address</label>
                    <input
                      type="text"
                      name="address"
                      value={orderDetails.address}
                      onChange={handleInputChange}
                      className="w-full p-2 bg-dark-700 border border-dark-600 rounded"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-1">City</label>
                    <input
                      type="text"
                      name="city"
                      value={orderDetails.city}
                      onChange={handleInputChange}
                      className="w-full p-2 bg-dark-700 border border-dark-600 rounded"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-1">Postal Code</label>
                    <input
                      type="text"
                      name="postalCode"
                      value={orderDetails.postalCode}
                      onChange={handleInputChange}
                      className="w-full p-2 bg-dark-700 border border-dark-600 rounded"
                      required
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm mb-1">Country</label>
                    <select
                      name="country"
                      value={orderDetails.country}
                      onChange={handleInputChange}
                      className="w-full p-2 bg-dark-700 border border-dark-600 rounded"
                    >
                      <option value="India">India</option>
                      <option value="United States">United States</option>
                      <option value="Canada">Canada</option>
                      <option value="United Kingdom">United Kingdom</option>
                      <option value="Australia">Australia</option>
                    </select>
                  </div>
                  <div className="md:col-span-2 mt-4">
                    <Button
                      onClick={() => {
                        // Basic validation
                        if (
                          orderDetails.firstName &&
                          orderDetails.lastName &&
                          orderDetails.email &&
                          orderDetails.address &&
                          orderDetails.city &&
                          orderDetails.postalCode
                        ) {
                          setStep(2)
                        } else {
                          alert("Please fill in all required fields")
                        }
                      }}
                      className="w-full"
                    >
                      Continue to Payment
                    </Button>
                  </div>
                </div>
              ) : (
                <Button variant="ghost" onClick={() => setStep(1)}>
                  Edit
                </Button>
              )}
            </div>

            <div className="bg-dark-800 p-6 rounded-lg">
              <h2 className="text-xl font-semibold mb-4">{step === 2 ? "2. Payment Method" : "2. Payment Method"}</h2>

              {step === 2 && (
                <div>
                  <div className="border border-dark-600 p-4 rounded-lg mb-6">
                    <div className="flex items-center gap-2 mb-4">
                      <CreditCard className="w-5 h-5" />
                      <span className="font-medium">Razorpay Secure Checkout</span>
                    </div>

                    <p className="text-gray-400 mb-4">
                      You'll be redirected to Razorpay's secure payment gateway to complete your purchase.
                    </p>

                    <div className="flex items-center gap-2 text-sm text-gray-400 mb-6">
                      <Lock className="w-4 h-4" />
                      <span>Your payment information is secure and encrypted</span>
                    </div>

                    <Button
                      onClick={handlePayment}
                      className="w-full sticky bottom-0 z-10 py-6 md:py-2"
                      variant="accent"
                      disabled={paymentProcessing || !razorpayLoaded || !razorpayKey}
                    >
                      {paymentProcessing ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                            className="mr-2 h-4 w-4 border-2 border-white border-t-transparent rounded-full"
                          />
                          Processing...
                        </>
                      ) : !razorpayKey ? (
                        "Loading Payment Gateway..."
                      ) : (
                        <>
                          <ShoppingBag className="mr-2 h-4 w-4" />
                          Pay ₹{totalPrice.toFixed(2)}
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="lg:w-1/3">
            <div className="bg-dark-800 p-6 rounded-lg sticky top-24">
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
    </>
  )
}
