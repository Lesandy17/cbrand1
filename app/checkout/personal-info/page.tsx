"use client"

import type React from "react"

import { useState } from "react"
import { useCart } from "@/lib/cart-context"
import { Button } from "@/components/ui/button"
import { CartItem } from "@/components/cart-item"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { User, Phone, MapPin, CreditCard } from "lucide-react"

export default function PersonalInfoPage() {
  const { cart, totalPrice } = useCart()
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [personalInfo, setPersonalInfo] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    country: "India",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target

    // Validation for name fields - only alphabetic characters and spaces
    if (name === "firstName" || name === "lastName") {
      const nameRegex = /^[a-zA-Z\s]*$/
      if (!nameRegex.test(value)) {
        return // Don't update state if invalid characters
      }
    }

    // Validation for phone field - only numeric characters
    if (name === "phone") {
      const phoneRegex = /^[0-9]*$/
      if (!phoneRegex.test(value) || value.length > 10) {
        return // Don't update state if invalid characters or too long
      }
    }

    setPersonalInfo((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Store personal info in localStorage for the payment page
      localStorage.setItem("checkoutPersonalInfo", JSON.stringify(personalInfo))

      // Redirect to payment page
      setTimeout(() => {
        router.push("/checkout/payment")
      }, 500)
    } catch (error) {
      console.error("Error saving personal info:", error)
      alert("Something went wrong. Please try again.")
      setIsSubmitting(false)
    }
  }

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
    <div className="container mx-auto px-4 py-32">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-center">Checkout</h1>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Personal Information Form */}
          <div className="md:w-2/3">
            <div className="bg-dark-800 p-6 rounded-lg">
              <h2 className="text-xl font-semibold mb-6 flex items-center">
                <User className="mr-2 h-5 w-5" />
                Personal Information
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm mb-1 text-gray-200">First Name*</label>
                    <input
                      type="text"
                      name="firstName"
                      value={personalInfo.firstName}
                      onChange={handleInputChange}
                      className="w-full p-2 bg-dark-700 border border-dark-600 rounded text-white placeholder-gray-500"
                      required
                      placeholder="Enter first name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-1 text-gray-200">Last Name*</label>
                    <input
                      type="text"
                      name="lastName"
                      value={personalInfo.lastName}
                      onChange={handleInputChange}
                      className="w-full p-2 bg-dark-700 border border-dark-600 rounded text-white placeholder-gray-500"
                      required
                      placeholder="Enter last name"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm mb-1 text-gray-200 flex items-center">
                    <Phone className="mr-2 h-4 w-4" />
                    Phone Number* (for WhatsApp confirmation)
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={personalInfo.phone}
                    onChange={handleInputChange}
                    className="w-full p-2 bg-dark-700 border border-dark-600 rounded text-white placeholder-gray-500"
                    required
                    pattern="[0-9]{10}"
                    placeholder="10-digit phone number without country code"
                  />
                  <p className="text-xs text-gray-400 mt-1">We'll send your order confirmation on WhatsApp</p>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-3 flex items-center text-gray-200">
                    <MapPin className="mr-2 h-5 w-5" />
                    Shipping Address
                  </h3>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm mb-1 text-gray-200">Address*</label>
                      <textarea
                        name="address"
                        value={personalInfo.address}
                        onChange={handleInputChange}
                        className="w-full p-2 bg-dark-700 border border-dark-600 rounded text-white placeholder-gray-500"
                        required
                        rows={3}
                        placeholder="Enter your full address"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm mb-1 text-gray-200">City*</label>
                        <input
                          type="text"
                          name="city"
                          value={personalInfo.city}
                          onChange={handleInputChange}
                          className="w-full p-2 bg-dark-700 border border-dark-600 rounded text-white placeholder-gray-500"
                          required
                          placeholder="Enter city"
                        />
                      </div>
                      <div>
                        <label className="block text-sm mb-1 text-gray-200">Postal Code*</label>
                        <input
                          type="text"
                          name="postalCode"
                          value={personalInfo.postalCode}
                          onChange={handleInputChange}
                          className="w-full p-2 bg-dark-700 border border-dark-600 rounded text-white placeholder-gray-500"
                          required
                          placeholder="Enter postal code"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm mb-1 text-gray-200">Country*</label>
                      <select
                        name="country"
                        value={personalInfo.country}
                        onChange={handleInputChange}
                        className="w-full p-2 bg-dark-700 border border-dark-600 rounded text-white"
                        required
                      >
                        <option value="India">India</option>
                        <option value="United States">United States</option>
                        <option value="United Kingdom">United Kingdom</option>
                        <option value="Canada">Canada</option>
                        <option value="Australia">Australia</option>
                      </select>
                    </div>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-red-600 hover:bg-red-700 text-white"
                  size="lg"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                      className="mr-2 h-4 w-4 border-2 border-white border-t-transparent rounded-full"
                    />
                  ) : (
                    <CreditCard className="mr-2 h-4 w-4" />
                  )}
                  {isSubmitting ? "Processing..." : "Continue to Payment"}
                </Button>
              </form>
            </div>
          </div>

          {/* Order Summary */}
          <div className="md:w-1/3">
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
    </div>
  )
}
