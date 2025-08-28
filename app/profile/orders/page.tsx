"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { DownloadInvoiceButton } from "@/components/download-invoice-button"
import { motion } from "framer-motion"
import { ArrowLeft, Package } from "lucide-react"

export default function OrdersPage() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const [orders, setOrders] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login")
    } else if (user) {
      // Here you would fetch orders from your database
      // For now, we'll use mock data
      setTimeout(() => {
        setOrders([
          {
            id: "ORD123456",
            date: "2023-11-15",
            status: "Delivered",
            total: 299.98,
            estimatedDelivery: "2023-11-20",
            trackingNumber: "BLUEDART123456",
            trackingProvider: "bluedart",
            customerInfo: {
              address: "123 Main Street",
              city: "Chennai",
              state: "TN",
              postalCode: "600001",
              country: "India",
              phone: "+91-9876543210"
            },
            items: [
              { name: "Reptile Classic Black", quantity: 1, price: 149.99 },
              { name: "Reptile Premium Gray", quantity: 1, price: 149.99 },
            ],
          },
          {
            id: "ORD789012",
            date: "2023-10-28",
            status: "Processing",
            total: 159.99,
            estimatedDelivery: "2023-11-03",
            trackingNumber: null,
            trackingProvider: null,
            customerInfo: {
              address: "456 Market Road",
              city: "Bangalore",
              state: "KA",
              postalCode: "560001",
              country: "India",
              phone: "+91-9123456780"
            },
            items: [{ name: "Reptile Signature Navy", quantity: 1, price: 159.99 }],
          },
        ])
        setIsLoading(false)
      }, 1000)
    }
  }, [user, loading, router])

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

  if (!user) {
    return null // Will redirect in useEffect
  }

  return (
    <div className="min-h-screen bg-dark-900 py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <Button variant="ghost" size="icon" onClick={() => router.push("/profile")}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h1 className="text-2xl font-bold">My Orders</h1>
          </div>

          {orders.length === 0 ? (
            <div className="bg-dark-800 rounded-lg p-8 text-center">
              <div className="w-16 h-16 bg-dark-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <Package className="h-8 w-8 text-gray-400" />
              </div>
              <h2 className="text-xl font-medium mb-2">No orders yet</h2>
              <p className="text-gray-400 mb-6">You haven't placed any orders yet.</p>
              <Button onClick={() => router.push("/collections/men")}>Start Shopping</Button>
            </div>
          ) : (
            <div className="space-y-6">
              {orders.map((order) => (
                <div key={order.id} className="bg-dark-800 rounded-lg p-6">
                  <div className="flex flex-col md:flex-row justify-between mb-4 pb-4 border-b border-dark-600">
                    <div>
                      <h2 className="font-medium">Order #{order.id}</h2>
                      <p className="text-sm text-gray-400">Placed on {order.date}</p>
                    </div>
                    <div className="mt-2 md:mt-0">
                      <span
                        className={`inline-block px-2 py-1 text-xs rounded ${
                          order.status === "Delivered"
                            ? "bg-green-900/20 text-green-500"
                            : "bg-blue-900/20 text-blue-500"
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>
                  </div>

                  {/* Shipping Address */}
                  <div className="mb-2">
                    <b>Shipping Address:</b>
                    <div>{order.customerInfo.address}</div>
                    <div>{order.customerInfo.city}, {order.customerInfo.state} {order.customerInfo.postalCode}</div>
                    <div>{order.customerInfo.country}</div>
                    <div>Phone: {order.customerInfo.phone}</div>
                  </div>

                  {/* Estimated Delivery */}
                  <div className="mb-2 text-sm text-gray-400">
                    Estimated Delivery: {order.estimatedDelivery}
                  </div>

                  {/* Tracking Link */}
                  {order.trackingNumber && order.trackingProvider && (
                    <a
                      href={`https://www.${order.trackingProvider}.com/track?trackingnumber=${order.trackingNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-500 underline mb-2 inline-block"
                    >
                      Track Package
                    </a>
                  )}

                  <div className="space-y-4 mb-4">
                    {order.items.map((item: any, index: number) => (
                      <div key={index} className="flex justify-between">
                        <div>
                          <p>{item.name}</p>
                          <p className="text-sm text-gray-400">Quantity: {item.quantity}</p>
                        </div>
                        <p>₹{item.price.toFixed(2)}</p>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between pt-4 border-t border-dark-600">
                    <p className="font-medium">Total</p>
                    <p className="font-medium">₹{order.total.toFixed(2)}</p>
                  </div>

                  <div className="mt-6 flex flex-col gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full"
                      onClick={() => router.push(`/profile/orders/${order.id}`)}
                    >
                      View Order Details
                    </Button>
                    <DownloadInvoiceButton
                      order={{
                        customerName: user?.displayName || "Customer",
                        email: user?.email || "",
                        orderId: order.id,
                        products: order.items,
                        subtotal: order.items.reduce((sum: number, item: any) => sum + item.price * item.quantity, 0),
                        taxes: 0,
                        total: order.total,
                        date: order.date,
                        paymentMethod: "Razorpay"
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
