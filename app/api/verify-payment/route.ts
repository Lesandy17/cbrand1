import { type NextRequest, NextResponse } from "next/server"
import crypto from "crypto"

export async function POST(request: NextRequest) {
  try {
    const { orderId, paymentId, signature } = await request.json()

    // Verify signature
    const body = orderId + "|" + paymentId
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET as string)
      .update(body)
      .digest("hex")

    const isAuthentic = expectedSignature === signature

    return NextResponse.json({ success: isAuthentic })
  } catch (error) {
    console.error("Error verifying payment:", error)
    return NextResponse.json({ success: false, error: (error as Error).message }, { status: 500 })
  }
}
