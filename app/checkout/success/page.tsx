"use client"

import { useEffect, useState } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { CheckCircle, ShoppingBag } from "lucide-react"
import { motion } from "framer-motion"

export default function CheckoutSuccessPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const orderId = searchParams.get("orderId")
  const [isProcessing, setIsProcessing] = useState(true)
  const [whatsAppLinks, setWhatsAppLinks] = useState<{
    customerWhatsAppLink: string
    adminWhatsAppLink: string
  } | null>(null)

  useEffect(() => {
    // Process the order when the component mounts
    const processOrder = async () => {
      try {
        // Get cart and personal info from localStorage
        const cartItems = localStorage.getItem("cart")
        const personalInfo = localStorage.getItem("checkoutPersonalInfo")

        if (cartItems && personalInfo && orderId) {
          const items = JSON.parse(cartItems)
          const customerInfo = JSON.parse(personalInfo)

          // Calculate total price
          const totalPrice = items.reduce((sum: number, item: any) => sum + item.price * item.quantity, 0)

          // Call API route to place order
          const res = await fetch("/api/place-order", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ items, totalPrice, customerInfo, orderId }),
          })
          const data = await res.json()
          if (data.success && data.waResult) {
            setWhatsAppLinks({
              customerWhatsAppLink: data.waResult.customerWhatsAppLink,
              adminWhatsAppLink: data.waResult.adminWhatsAppLink,
            })
          }
        }

        // Clear cart after successful payment
        localStorage.removeItem("cart")
        localStorage.removeItem("previousCartState")
      } catch (error) {
        console.error("Error processing order:", error)
      } finally {
        setIsProcessing(false)
      }
    }

    processOrder()
  }, [orderId])

  return (
    <div className="min-h-screen bg-dark-900 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-dark-800 p-8 rounded-lg shadow-xl max-w-md w-full text-center"
      >
        {isProcessing ? (
          <div className="py-8">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
              className="mx-auto h-12 w-12 border-2 border-red-500 border-t-transparent rounded-full mb-4"
            />
            <p className="text-gray-300">Processing your order...</p>
          </div>
        ) : (
          <>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="mx-auto w-16 h-16 mb-6 text-green-500"
            >
              <CheckCircle className="w-16 h-16" />
            </motion.div>

            <h1 className="text-2xl font-bold mb-4">Payment Successful!</h1>
            <p className="text-gray-400 mb-6">
              Thank you for your purchase. Your order has been confirmed and will be processed shortly.
            </p>

            {orderId && <p className="text-sm text-gray-500 mb-6">Order ID: {orderId}</p>}

            <div className="flex flex-col gap-4 mb-6">
              {whatsAppLinks && (
                <>
                  <a
                    href={whatsAppLinks.customerWhatsAppLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded flex items-center justify-center gap-2"
                  >
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    Get Order Details on WhatsApp
                  </a>
                  <a
                    href={whatsAppLinks.adminWhatsAppLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-gray-600 hover:bg-gray-700 text-white py-2 px-4 rounded flex items-center justify-center gap-2"
                  >
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    Contact Support
                  </a>
                </>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="outline" onClick={() => router.push("/")} className="flex items-center gap-2">
                <ShoppingBag className="w-4 h-4" />
                Continue Shopping
              </Button>
              <Button
                variant="default"
                onClick={() => router.push("/profile/orders")}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Package className="w-4 h-4" />
                Go to My Orders
              </Button>
            </div>
          </>
        )}
      </motion.div>
    </div>
  )
}
