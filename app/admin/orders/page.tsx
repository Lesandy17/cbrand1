"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { ArrowLeft, ShieldCheck } from "lucide-react"
import { db } from "@/lib/firebase"
import { collection, getDocs, doc, updateDoc } from "firebase/firestore"
import { Badge } from "@/components/ui/badge"

export default function OrdersPage() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const [orders, setOrders] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.push("/login")
      } else if (user.email !== "reptilefactory0@gmail.com") {
        router.push("/")
      } else {
        fetchOrders()
      }
    }
  }, [user, loading, router])

  const fetchOrders = async () => {
    try {
      const ordersCollection = collection(db, "orders")
      const ordersSnapshot = await getDocs(ordersCollection)
      const ordersList = ordersSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }))

      // Sort orders by date (newest first)
      ordersList.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

      setOrders(ordersList)
    } catch (error) {
      console.error("Error fetching orders:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const updateOrderStatus = async (orderId: string, status: string) => {
    try {
      await updateDoc(doc(db, "orders", orderId), {
        status: status,
        updatedAt: new Date().toISOString(),
      })
      fetchOrders()
      alert(`Order status updated to ${status}`)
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

  if (!user || user.email !== "reptilefactory0@gmail.com") {
    return null // Will redirect in useEffect
  }

  return (
    <div className="min-h-screen bg-dark-900 py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <Button variant="ghost" size="icon" onClick={() => router.push("/admin")}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h1 className="text-2xl font-bold flex items-center gap-2">
              <ShieldCheck className="h-6 w-6 text-green-500" />
              Order Management
            </h1>
          </div>

          <div className="bg-dark-800 p-6 rounded-lg">
            <h2 className="text-xl font-semibold mb-6">All Orders</h2>

            {orders.length === 0 ? (
              <div className="text-center py-8 text-gray-400">No orders found.</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="text-left border-b border-dark-600">
                    <tr>
                      <th className="pb-2">Order ID</th>
                      <th className="pb-2">Date</th>
                      <th className="pb-2">Customer</th>
                      <th className="pb-2">Items</th>
                      <th className="pb-2">Total</th>
                      <th className="pb-2">Status</th>
                      <th className="pb-2">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order.id} className="border-b border-dark-700">
                        <td className="py-3">{order.orderId}</td>
                        <td className="py-3">{new Date(order.createdAt).toLocaleDateString()}</td>
                        <td className="py-3">
                          {order.customerInfo.firstName} {order.customerInfo.lastName}
                          <div className="text-xs text-gray-400">{order.customerInfo.phone}</div>
                        </td>
                        <td className="py-3">{order.items.length} items</td>
                        <td className="py-3">₹{order.totalPrice.toFixed(2)}</td>
                        <td className="py-3">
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
                        </td>
                        <td className="py-3">
                          <div className="flex gap-2">
                            <select
                              className="bg-dark-700 border border-dark-600 rounded text-sm p-1"
                              value={order.status}
                              onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                            >
                              <option value="confirmed">Confirmed</option>
                              <option value="processing">Processing</option>
                              <option value="shipped">Shipped</option>
                              <option value="delivered">Delivered</option>
                              <option value="cancelled">Cancelled</option>
                            </select>
                            <Button size="sm" variant="ghost" onClick={() => router.push(`/admin/orders/${order.id}`)}>
                              View
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
