"use server"

interface RazorpayOrder {
  id: string
  amount: number
  currency: string
  receipt: string
}

interface CreateOrderParams {
  amount: number
  currency: string
  receipt: string
  notes?: Record<string, string>
}

export async function createRazorpayOrder(params: CreateOrderParams) {
  try {
    const { amount, currency, receipt, notes } = params

    // Validate required environment variables (server-side)
    if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
      throw new Error("Missing Razorpay credentials")
    }

    const response = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Basic ${Buffer.from(
          `${process.env.RAZORPAY_KEY_ID}:${process.env.RAZORPAY_KEY_SECRET}`,
        ).toString("base64")}`,
      },
      body: JSON.stringify({
        amount: Math.round(amount * 100), // Convert to paise and ensure it's an integer
        currency,
        receipt,
        notes,
      }),
    })

    if (!response.ok) {
      const errorData = await response.json()
      console.error("Razorpay API error:", errorData)
      throw new Error(`Failed to create Razorpay order: ${errorData.error?.description || "Unknown error"}`)
    }

    const order = await response.json()
    return { success: true, order }
  } catch (error) {
    console.error("Error creating Razorpay order:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to create order",
    }
  }
}

export async function getRazorpayConfig() {
  try {
    // Validate required environment variable (client-side)
    if (!process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID) {
      throw new Error("Missing Razorpay key ID")
    }

    return {
      success: true,
      keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
      name: "Reptile Factory",
      description: "Premium Quality Hoodies",
      image: "/logo.svg",
    }
  } catch (error) {
    console.error("Error getting Razorpay config:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to get payment configuration",
    }
  }
}
