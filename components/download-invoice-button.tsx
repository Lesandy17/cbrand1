import { Button } from "@/components/ui/button"
import { downloadInvoicePDF } from "@/lib/utils/invoice"

interface InvoiceProduct {
  name: string
  quantity: number
  price: number
}

interface InvoiceData {
  customerName: string
  email: string
  orderId: string
  products: InvoiceProduct[]
  subtotal: number
  taxes?: number
  total: number
  date: string
  paymentMethod: string
}

interface DownloadInvoiceButtonProps {
  order: InvoiceData
}

export function DownloadInvoiceButton({ order }: DownloadInvoiceButtonProps) {
  return (
    <Button
      onClick={() => downloadInvoicePDF(order)}
      className="w-full bg-green-600 hover:bg-green-700 text-white mt-4"
    >
      Download Invoice
    </Button>
  )
}
