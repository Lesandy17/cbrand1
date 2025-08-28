import { NextRequest, NextResponse } from "next/server";
import { placeOrder, sendWhatsAppConfirmation } from "@/lib/actions/order";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { items, totalPrice, customerInfo, orderId } = body;
    // Place order (save to Firestore, send email, etc)
    const orderResult = await placeOrder({ items, totalPrice, customerInfo, orderId });
    if (!orderResult.success) {
      return NextResponse.json({ success: false, error: orderResult.error }, { status: 500 });
    }
    // WhatsApp notification (optional)
    const waResult = await sendWhatsAppConfirmation({ items, totalPrice, customerInfo }, orderResult.orderId || orderId);
    return NextResponse.json({ success: true, orderId: orderResult.orderId, waResult });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message || "Unknown error" }, { status: 500 });
  }
}
