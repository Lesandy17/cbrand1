"use client"

import { motion } from "framer-motion"
import { Truck, RotateCcw, Shield, Clock } from "lucide-react"

export default function ShippingPage() {
  return (
    <div className="min-h-screen bg-dark-900 py-32">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Shipping & Returns</h1>
          <p className="text-xl text-gray-300">Everything you need to know about our shipping and return policies</p>
        </motion.div>

        <div className="space-y-12">
          {/* Shipping Information */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="bg-dark-800 p-8 rounded-lg"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center">
                <Truck className="w-6 h-6 text-blue-500" />
              </div>
              <h2 className="text-2xl font-bold text-white">Shipping Information</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Shipping Options</h3>
                <div className="space-y-4">
                  <div className="border-l-4 border-blue-500 pl-4">
                    <h4 className="font-medium text-white">Standard Shipping</h4>
                    <p className="text-gray-300 text-sm">3-5 business days • Free on orders over ₹1000</p>
                    <p className="text-gray-400 text-sm">₹99 for orders under ₹1000</p>
                  </div>
                  <div className="border-l-4 border-green-500 pl-4">
                    <h4 className="font-medium text-white">Express Shipping</h4>
                    <p className="text-gray-300 text-sm">1-2 business days • ₹199</p>
                    <p className="text-gray-400 text-sm">Available in major cities</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Processing Time</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-300">Orders placed before 2 PM are processed the same day</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-300">Weekend orders are processed on Monday</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-300">Custom orders may take 5-7 business days</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 p-4 bg-dark-700 rounded-lg">
              <h4 className="font-medium text-white mb-2">Tracking Your Order</h4>
              <p className="text-gray-300 text-sm">
                Once your order ships, you'll receive a tracking number via email and WhatsApp. You can also track your
                order status in your account dashboard.
              </p>
            </div>
          </motion.section>

          {/* Returns Information */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-dark-800 p-8 rounded-lg"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-red-600/20 rounded-lg flex items-center justify-center">
                <RotateCcw className="w-6 h-6 text-red-500" />
              </div>
              <h2 className="text-2xl font-bold text-white">Return Policy</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Return Window</h3>
                <div className="space-y-4">
                  <div className="border-l-4 border-red-500 pl-4">
                    <h4 className="font-medium text-white">30-Day Returns</h4>
                    <p className="text-gray-300 text-sm">Return items within 30 days of delivery</p>
                  </div>
                  <div className="border-l-4 border-yellow-500 pl-4">
                    <h4 className="font-medium text-white">Original Condition</h4>
                    <p className="text-gray-300 text-sm">Items must be unworn with original tags</p>
                  </div>
                  <div className="border-l-4 border-green-500 pl-4">
                    <h4 className="font-medium text-white">Free Returns</h4>
                    <p className="text-gray-300 text-sm">We provide prepaid return labels</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Return Process</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-red-600 rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5">
                      1
                    </div>
                    <span className="text-gray-300 text-sm">Contact our support team or initiate return online</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-red-600 rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5">
                      2
                    </div>
                    <span className="text-gray-300 text-sm">Pack items securely with original packaging</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-red-600 rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5">
                      3
                    </div>
                    <span className="text-gray-300 text-sm">Use provided return label and drop off at courier</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-red-600 rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5">
                      4
                    </div>
                    <span className="text-gray-300 text-sm">Refund processed within 5-7 business days</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.section>

          {/* Exchange Information */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="bg-dark-800 p-8 rounded-lg"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-green-600/20 rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-green-500" />
              </div>
              <h2 className="text-2xl font-bold text-white">Exchanges & Size Changes</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Size Exchange</h3>
                <p className="text-gray-300 mb-4">
                  Need a different size? We offer free size exchanges within 30 days of purchase.
                </p>
                <ul className="space-y-2 text-gray-300 text-sm">
                  <li>• Item must be in original condition</li>
                  <li>• New size must be in stock</li>
                  <li>• Free shipping both ways</li>
                  <li>• Process takes 5-7 business days</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Defective Items</h3>
                <p className="text-gray-300 mb-4">Received a defective item? We'll make it right immediately.</p>
                <ul className="space-y-2 text-gray-300 text-sm">
                  <li>• Contact us within 7 days</li>
                  <li>• Provide photos of the defect</li>
                  <li>• Immediate replacement or refund</li>
                  <li>• No return shipping required</li>
                </ul>
              </div>
            </div>
          </motion.section>

          {/* Contact for Returns */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-gradient-to-r from-red-600/20 to-purple-600/20 p-8 rounded-lg border border-red-600/30"
          >
            <h2 className="text-2xl font-bold text-white mb-4">Need Help with Returns?</h2>
            <p className="text-gray-300 mb-6">
              Our customer support team is here to help you with any questions about shipping or returns.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://wa.me/918678968608"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
              >
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp Support
              </a>
              <a
                href="mailto:reptilefactory0@gmail.com"
                className="flex items-center justify-center gap-2 px-6 py-3 bg-dark-700 hover:bg-dark-600 text-white rounded-lg transition-colors border border-dark-600"
              >
                Email Support
              </a>
            </div>
          </motion.section>
        </div>
      </div>
    </div>
  )
}
