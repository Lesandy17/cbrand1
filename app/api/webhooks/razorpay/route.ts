import { type NextRequest, NextResponse } from "next/server"
import crypto from "crypto"

export async function POST(request: NextRequest) {
  try {
    // Get the webhook payload
    const payload = await request.json()

    // Get the webhook signature from headers
    const webhookSignature = request.headers.get("x-razorpay-signature")

    if (!webhookSignature) {
      return NextResponse.json({ error: "Missing signature" }, { status: 400 })
    }

    // Verify webhook signature
    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET as string
    const expectedSignature = crypto.createHmac("sha256", webhookSecret).update(JSON.stringify(payload)).digest("hex")

    if (expectedSignature !== webhookSignature) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 401 })
    }

    // Process the webhook event
    const event = payload.event

    if (event === "payment.authorized") {
      // Payment was successful
      const paymentId = payload.payload.payment.entity.id
      const orderId = payload.payload.payment.entity.order_id

      // Here you would update your database to mark the order as paid
      console.log(`Payment ${paymentId} for order ${orderId} was successful`)

      // You could also trigger order fulfillment processes here
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error processing Razorpay webhook:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
