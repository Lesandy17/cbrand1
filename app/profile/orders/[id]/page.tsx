"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { ArrowLeft, Package, Truck, CheckCircle } from "lucide-react"
import { db } from "@/lib/firebase"
import { doc, getDoc } from "firebase/firestore"

export default function OrderDetailsPage({ params }: { params: { id: string } }) {
  const { user, loading } = useAuth()
  const router = useRouter()
  const [order, setOrder] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const orderId = params.id

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login")
    } else if (user) {
      const fetchOrder = async () => {
        try {
          const orderDoc = await getDoc(doc(db, "orders", orderId))
          if (orderDoc.exists()) {
            setOrder(orderDoc.data())
          } else {
            // Order not found
            router.push("/profile/orders")
          }
        } catch (error) {
          console.error("Error fetching order:", error)
        } finally {
          setIsLoading(false)
        }
      }

      fetchOrder()
    }
  }, [user, loading, router, orderId])

  if (loading || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
          className="h-8 w-8 border-2 border-red-500 border-t-transparent rounded-full"
        />
      </div>
    )
  }

  if (!user || !order) {
    return null // Will redirect in useEffect
  }

  // Format date
  const orderDate = new Date(order.createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <div className="min-h-screen bg-dark-900 py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <Button variant="ghost" size="icon" onClick={() => router.push("/profile/orders")}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h1 className="text-2xl font-bold">Order Details</h1>
          </div>

          <div className="bg-dark-800 rounded-lg p-6 mb-6">
            <div className="flex flex-col md:flex-row justify-between mb-4 pb-4 border-b border-dark-600">
              <div>
                <h2 className="font-medium">Order #{order.orderId}</h2>
                <p className="text-sm text-gray-400">Placed on {orderDate}</p>
              </div>
              <div className="mt-2 md:mt-0">
                <span className="inline-block px-2 py-1 text-xs rounded bg-green-900/20 text-green-500">
                  {order.status}
                </span>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="font-medium mb-3">Items</h3>
              <div className="space-y-4">
                {order.items.map((item: any, index: number) => (
                  <div key={index} className="flex justify-between border-b border-dark-700 pb-3">
                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className="text-sm text-gray-400">Size: {item.size}</p>
                      <p className="text-sm text-gray-400">Quantity: {item.quantity}</p>
                    </div>
                    <p>₹{(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <h3 className="font-medium mb-3">Shipping Address</h3>
              <div className="bg-dark-700 p-4 rounded-lg">
                <p>
                  {order.customerInfo.firstName} {order.customerInfo.lastName}
                </p>
                <p>{order.customerInfo.address}</p>
                <p>
                  {order.customerInfo.city}, {order.customerInfo.postalCode}
                </p>
                <p>{order.customerInfo.country}</p>
                <p className="mt-2 text-gray-400">{order.customerInfo.phone}</p>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="font-medium mb-3">Payment Information</h3>
              <div className="bg-dark-700 p-4 rounded-lg">
                <div className="flex justify-between mb-2">
                  <span>Subtotal</span>
                  <span>₹{order.totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
                <div className="flex justify-between font-bold">
                  <span>Total</span>
                  <span>₹{order.totalPrice.toFixed(2)}</span>
                </div>
                {order.paymentId && <p className="text-sm text-gray-400 mt-3">Payment ID: {order.paymentId}</p>}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="outline" className="flex items-center gap-2">
                <Truck className="w-4 h-4" />
                Track Order
              </Button>
              <a
                href={`https://wa.me/918678968608?text=Hi, I need help with my order ${order.orderId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md border border-green-600 text-green-500 hover:bg-green-600/10"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Contact Support
              </a>
            </div>
          </div>

          <div className="bg-dark-800 rounded-lg p-6">
            <h3 className="font-medium mb-4">Order Timeline</h3>
            <div className="space-y-6">
              <div className="flex">
                <div className="mr-4 flex flex-col items-center">
                  <div className="rounded-full h-8 w-8 bg-green-600 flex items-center justify-center">
                    <CheckCircle className="h-5 w-5 text-white" />
                  </div>
                  <div className="h-full border-l border-dark-600 mx-auto"></div>
                </div>
                <div>
                  <p className="font-medium">Order Confirmed</p>
                  <p className="text-sm text-gray-400">{orderDate}</p>
                  <p className="text-sm text-gray-400 mt-1">Your order has been confirmed and is being processed.</p>
                </div>
              </div>

              <div className="flex">
                <div className="mr-4 flex flex-col items-center">
                  <div className="rounded-full h-8 w-8 bg-dark-600 flex items-center justify-center">
                    <Package className="h-5 w-5 text-gray-400" />
                  </div>
                  <div className="h-full border-l border-dark-600 mx-auto"></div>
                </div>
                <div>
                  <p className="font-medium text-gray-400">Processing</p>
                  <p className="text-sm text-gray-400">
                    Estimated:{" "}
                    {new Date(new Date(order.createdAt).getTime() + 2 * 24 * 60 * 60 * 1000).toLocaleDateString()}
                  </p>
                  <p className="text-sm text-gray-400 mt-1">Your order is being prepared for shipping.</p>
                </div>
              </div>

              <div className="flex">
                <div className="mr-4 flex flex-col items-center">
                  <div className="rounded-full h-8 w-8 bg-dark-600 flex items-center justify-center">
                    <Truck className="h-5 w-5 text-gray-400" />
                  </div>
                </div>
                <div>
                  <p className="font-medium text-gray-400">Shipping</p>
                  <p className="text-sm text-gray-400">
                    Estimated:{" "}
                    {new Date(new Date(order.createdAt).getTime() + 4 * 24 * 60 * 60 * 1000).toLocaleDateString()}
                  </p>
                  <p className="text-sm text-gray-400 mt-1">Your order will be shipped soon.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
