"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { ArrowLeft, ShieldCheck, Package, MapPin, Phone, Mail } from "lucide-react"
import { db } from "@/lib/firebase"
import { doc, getDoc, updateDoc } from "firebase/firestore"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"

export default function OrderDetailsPage({ params }: { params: { id: string } }) {
  const { user, loading } = useAuth()
  const router = useRouter()
  const [order, setOrder] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [status, setStatus] = useState("")
  const orderId = params.id

  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.push("/login")
      } else if (user.email !== "reptilefactory0@gmail.com") {
        router.push("/")
      } else {
        fetchOrder()
      }
    }
  }, [user, loading, router, orderId])

  const fetchOrder = async () => {
    try {
      const orderDoc = await getDoc(doc(db, "orders", orderId))
      if (orderDoc.exists()) {
        const orderData = orderDoc.data()
        setOrder(orderData)
        setStatus(orderData.status || "confirmed")
      } else {
        router.push("/admin/orders")
      }
    } catch (error) {
      console.error("Error fetching order:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const updateOrderStatus = async () => {
    try {
      await updateDoc(doc(db, "orders", orderId), {
        status: status,
        updatedAt: new Date().toISOString(),
      })
      alert("Order status updated successfully")
    } catch (error) {
      console.error("Error updating order status:", error)
      alert("Failed to update order status. Please try again.")
    }
  }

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

  if (!user || user.email !== "reptilefactory0@gmail.com" || !order) {
    return null // Will redirect in useEffect
  }

  // Format date
  const orderDate = new Date(order.createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })

  return (
    <div className="min-h-screen bg-dark-900 py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <Button variant="ghost" size="icon" onClick={() => router.push("/admin/orders")}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h1 className="text-2xl font-bold flex items-center gap-2">
              <ShieldCheck className="h-6 w-6 text-green-500" />
              Order Details
            </h1>
          </div>

          <div className="bg-dark-800 rounded-lg p-6 mb-6">
            <div className="flex flex-col md:flex-row justify-between mb-4 pb-4 border-b border-dark-600">
              <div>
                <h2 className="font-medium">Order #{order.orderId}</h2>
                <p className="text-sm text-gray-400">Placed on {orderDate}</p>
              </div>
              <div className="mt-2 md:mt-0 flex items-center gap-4">
                <Badge
                  variant={
                    order.status === "confirmed"
                      ? "new"
                      : order.status === "processing"
                        ? "limited"
                        : order.status === "shipped"
                          ? "bestseller"
                          : order.status === "delivered"
                            ? "sale"
                            : "default"
                  }
                >
                  {order.status}
                </Badge>
                <div className="flex items-center gap-2">
                  <select
                    className="bg-dark-700 border border-dark-600 rounded p-1"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                  >
                    <option value="confirmed">Confirmed</option>
                    <option value="processing">Processing</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                  <Button size="sm" onClick={updateOrderStatus}>
                    Update
                  </Button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <h3 className="font-medium mb-3 flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  Shipping Address
                </h3>
                <div className="bg-dark-700 p-4 rounded-lg">
                  <p className="font-medium">
                    {order.customerInfo.firstName} {order.customerInfo.lastName}
                  </p>
                  <p>{order.customerInfo.address}</p>
                  <p>
                    {order.customerInfo.city}, {order.customerInfo.postalCode}
                  </p>
                  <p>{order.customerInfo.country}</p>
                </div>
              </div>
              <div>
                <h3 className="font-medium mb-3 flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  Contact Information
                </h3>
                <div className="bg-dark-700 p-4 rounded-lg">
                  <p className="flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    {order.customerInfo.phone}
                  </p>
                  {order.customerInfo.email && (
                    <p className="flex items-center gap-2 mt-2">
                      <Mail className="h-4 w-4" />
                      {order.customerInfo.email}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="font-medium mb-3 flex items-center gap-2">
                <Package className="h-4 w-4" />
                Order Items
              </h3>
              <div className="bg-dark-700 p-4 rounded-lg">
                <table className="w-full">
                  <thead className="text-left border-b border-dark-600">
                    <tr>
                      <th className="pb-2">Item</th>
                      <th className="pb-2">Size</th>
                      <th className="pb-2">Quantity</th>
                      <th className="pb-2">Price</th>
                      <th className="pb-2">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {order.items.map((item: any, index: number) => (
                      <tr key={index} className="border-b border-dark-600 last:border-0">
                        <td className="py-3 flex items-center gap-2">
                          {item.image1 && (
                            <div className="relative w-10 h-10 flex-shrink-0">
                              <Image
                                src={item.image1 || "/placeholder.svg"}
                                alt={item.name}
                                fill
                                className="object-cover rounded"
                              />
                            </div>
                          )}
                          <span>{item.name}</span>
                        </td>
                        <td className="py-3">{item.size}</td>
                        <td className="py-3">{item.quantity}</td>
                        <td className="py-3">₹{item.price.toFixed(2)}</td>
                        <td className="py-3">₹{(item.price * item.quantity).toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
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
                <div className="flex justify-between font-bold border-t border-dark-600 pt-2 mt-2">
                  <span>Total</span>
                  <span>₹{order.totalPrice.toFixed(2)}</span>
                </div>
                {order.paymentId && <p className="text-sm text-gray-400 mt-3">Payment ID: {order.paymentId}</p>}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                variant="outline"
                className="flex items-center gap-2"
                onClick={() => router.push("/admin/orders")}
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Orders
              </Button>
              <a
                href={`https://wa.me/${order.customerInfo.phone}?text=Hi, this is Reptile Factory regarding your order ${order.orderId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md border border-green-600 text-green-500 hover:bg-green-600/10"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Contact Customer
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
