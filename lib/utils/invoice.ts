import pdfMake from "pdfmake/build/pdfmake"
import pdfFonts from "pdfmake/build/vfs_fonts"
if (typeof window !== "undefined" && pdfMake && pdfFonts && pdfFonts.pdfMake) {
  pdfMake.vfs = pdfFonts.pdfMake.vfs
}

type InvoiceProduct = {
  name: string
  quantity: number
  price: number
}

type InvoiceData = {
  customerName: string
  email: string
  orderId: string
  products: InvoiceProduct[]
  subtotal: number
  taxes?: number
  total: number
  date: string // formatted date string
  paymentMethod: string
}

export function downloadInvoicePDF(data: InvoiceData) {
  const productRows = data.products.map(p => [
    { text: p.name, alignment: "left" },
    { text: p.quantity.toString(), alignment: "center" },
    { text: `₹${p.price.toFixed(2)}`, alignment: "right" }
  ])

  const docDefinition: any = {
    content: [
      {
        columns: [
          [
            { text: "Reptile Factory", style: "header" },
            { text: "Premium Hoodies & Streetwear", style: "subheader" }
          ]
        ]
      },
      { text: "INVOICE", style: "invoiceTitle", margin: [0, 20, 0, 10] },
      {
        columns: [
          [
            { text: `Customer: ${data.customerName}` },
            { text: `Email: ${data.email}` },
            { text: `Order ID: ${data.orderId}` },
            { text: `Date: ${data.date}` },
            { text: `Payment: ${data.paymentMethod}` }
          ],
          [
            { text: "Reptile Factory", alignment: "right", bold: true },
            { text: "reptilefactory0@gmail.com", alignment: "right" }
          ]
        ]
      },
      { text: "\n" },
      {
        table: {
          headerRows: 1,
          widths: ["*", "auto", "auto"],
          body: [
            [
              { text: "Product", style: "tableHeader" },
              { text: "Qty", style: "tableHeader" },
              { text: "Price", style: "tableHeader" }
            ],
            ...productRows
          ]
        },
        layout: "lightHorizontalLines"
      },
      { text: "\n" },
      {
        columns: [
          { width: "*", text: "" },
          {
            width: "auto",
            table: {
              body: [
                ["Subtotal", `₹${data.subtotal.toFixed(2)}`],
                ...(data.taxes !== undefined
                  ? [["Taxes", `₹${data.taxes.toFixed(2)}`]]
                  : []),
                [{ text: "Total", bold: true }, { text: `₹${data.total.toFixed(2)}`, bold: true }]
              ]
            },
            layout: "noBorders"
          }
        ]
      },
      { text: "\n" },
      {
        text: "Thank you for shopping with Reptile Factory!",
        style: "footer",
        alignment: "center",
        margin: [0, 30, 0, 0]
      }
    ],
    styles: {
      header: { fontSize: 22, bold: true, color: "#1e293b" },
      subheader: { fontSize: 12, color: "#64748b", margin: [0, 2, 0, 0] },
      invoiceTitle: { fontSize: 18, bold: true, alignment: "center" },
      tableHeader: { bold: true, fillColor: "#f3f4f6", color: "#1e293b" },
      footer: { fontSize: 13, italics: true, color: "#22c55e" }
    },
    defaultStyle: {
  font: "Roboto"
    }
  }

  pdfMake.createPdf(docDefinition).download(`Invoice-${data.orderId}.pdf`)
}
