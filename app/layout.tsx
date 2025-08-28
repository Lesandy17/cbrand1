

import "./globals.css"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import type React from "react"
import ClientLayout from "./client-layout"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Reptile Factory - Premium Hoodies for Men and Women",
  description: "Shop the latest collection of premium hoodies for men and women.",
  generator: 'v0.dev'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.className} bg-dark-900 text-white`}>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  )
}