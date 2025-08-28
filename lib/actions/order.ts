

import { adminDb } from "../firebase-admin"
import { v4 as uuidv4 } from "uuid"
import nodemailer from "nodemailer"

interface OrderItem {
  id: number
  name: string
  price: number
  quantity: number
  size: string
}

interface OrderDetails {
  items: OrderItem[]
  totalPrice: number
  customerInfo: {
    firstName: string
    lastName: string
    email: string
    phone: string
    address: string
    city: string
    postalCode: string
    country: string
  }
  paymentId?: string
  orderId?: string
}

export async function placeOrder(orderDetails: OrderDetails) {
  try {
    // Generate a unique order ID if not provided
    const orderId = orderDetails.orderId || `ORD-${uuidv4().substring(0, 8).toUpperCase()}`

    // Create order document
    const orderData = {
      orderId,
      items: orderDetails.items,
      totalPrice: orderDetails.totalPrice,
      customerInfo: orderDetails.customerInfo,
      paymentId: orderDetails.paymentId || null,
      status: "confirmed",
      createdAt: new Date().toISOString(),
    }

    // Save to Firestore
    await adminDb.collection("orders").doc(orderId).set(orderData)

    // Send order details email to admin
    // You must set these environment variables in your .env.local:
    // GMAIL_USER=your_gmail_address
    // GMAIL_PASS=your_gmail_app_password
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_PASS,
      },
    })

    const { customerInfo, items, totalPrice } = orderDetails
    const mailOptions = {
      from: `Reptile Factory Orders <${process.env.GMAIL_USER}>`,
      to: "reptilefactory0@gmail.com",
      subject: `New Order Received: ${orderId}`,
      html: `
        <h2>New Order Received</h2>
        <p><b>Order ID:</b> ${orderId}</p>
        <p><b>Name:</b> ${customerInfo.firstName} ${customerInfo.lastName}</p>
        <p><b>Email:</b> ${customerInfo.email}</p>
        <p><b>Phone:</b> ${customerInfo.phone}</p>
        <p><b>Address:</b> ${customerInfo.address}, ${customerInfo.city}, ${customerInfo.postalCode}, ${customerInfo.country}</p>
        <p><b>Total Price:</b> ₹${totalPrice.toFixed(2)}</p>
        <h3>Items:</h3>
        <ul>
          ${items.map((item: any) => `<li>${item.name} (${item.size}) x${item.quantity} - ₹${(item.price * item.quantity).toFixed(2)}</li>`).join("")}
        </ul>
      `,
    }

    await transporter.sendMail(mailOptions)

    return { success: true, orderId }
  } catch (error) {
    console.error("Error saving order to Firebase or sending email:", error)
    return { success: false, error: (error as Error).message }
  }
}

export async function sendWhatsAppConfirmation(orderDetails: OrderDetails, orderId: string) {
  try {
    const customerPhone = orderDetails.customerInfo.phone
    const adminPhone = "+918678968608" // Your WhatsApp number

    // Format the items for WhatsApp message
    const itemsList = orderDetails.items
      .map((item) => `• ${item.name} (${item.size}) x${item.quantity} - ₹${(item.price * item.quantity).toFixed(2)}`)
      .join("\n")
    // TODO: Implement WhatsApp API integration here
    // Example: send message to customerPhone and adminPhone
    return { success: true }
  } catch (error) {
    console.error("Error sending WhatsApp confirmation:", error)
    return { success: false, error: (error as Error).message }
  }
}
