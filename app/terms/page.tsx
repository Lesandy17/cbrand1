"use client"

import { motion } from "framer-motion"

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-dark-900 py-32">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Terms & Conditions</h1>
          <p className="text-xl text-gray-300">Last updated: January 2025</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-dark-800 p-8 rounded-lg space-y-8"
        >
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">1. Acceptance of Terms</h2>
            <p className="text-gray-300 leading-relaxed">
              By accessing and using the Reptile Factory website, you accept and agree to be bound by the terms and
              provision of this agreement. If you do not agree to abide by the above, please do not use this service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">2. Use License</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              Permission is granted to temporarily download one copy of the materials on Reptile Factory's website for
              personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title,
              and under this license you may not:
            </p>
            <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
              <li>modify or copy the materials</li>
              <li>use the materials for any commercial purpose or for any public display</li>
              <li>attempt to reverse engineer any software contained on the website</li>
              <li>remove any copyright or other proprietary notations from the materials</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">3. Product Information</h2>
            <p className="text-gray-300 leading-relaxed">
              We strive to provide accurate product descriptions, images, and pricing. However, we do not warrant that
              product descriptions or other content is accurate, complete, reliable, current, or error-free. Colors
              shown in product images may vary due to monitor settings and lighting conditions.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">4. Pricing and Payment</h2>
            <div className="space-y-4 text-gray-300">
              <p>All prices are listed in Indian Rupees (INR) and are subject to change without notice.</p>
              <p>
                Payment must be received before products are shipped. We accept major credit cards, debit cards, UPI,
                and other payment methods as displayed during checkout.
              </p>
              <p>In case of pricing errors, we reserve the right to cancel orders and issue full refunds.</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">5. Shipping and Delivery</h2>
            <div className="space-y-4 text-gray-300">
              <p>Shipping times are estimates and may vary based on location and product availability.</p>
              <p>Risk of loss and title for products pass to you upon delivery to the shipping carrier.</p>
              <p>We are not responsible for delays caused by shipping carriers or customs procedures.</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">6. Returns and Refunds</h2>
            <p className="text-gray-300 leading-relaxed">
              Returns are accepted within 30 days of purchase for unworn items with original tags. Refunds will be
              processed to the original payment method within 5-7 business days after we receive the returned item.
              Please refer to our Shipping & Returns page for detailed information.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">7. User Accounts</h2>
            <div className="space-y-4 text-gray-300">
              <p>You are responsible for maintaining the confidentiality of your account credentials.</p>
              <p>You agree to provide accurate and complete information when creating an account.</p>
              <p>We reserve the right to suspend or terminate accounts that violate these terms.</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">8. Prohibited Uses</h2>
            <p className="text-gray-300 leading-relaxed mb-4">You may not use our website:</p>
            <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
              <li>For any unlawful purpose or to solicit others to perform unlawful acts</li>
              <li>
                To violate any international, federal, provincial, or state regulations, rules, laws, or local
                ordinances
              </li>
              <li>
                To infringe upon or violate our intellectual property rights or the intellectual property rights of
                others
              </li>
              <li>To harass, abuse, insult, harm, defame, slander, disparage, intimidate, or discriminate</li>
              <li>To submit false or misleading information</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">9. Intellectual Property</h2>
            <p className="text-gray-300 leading-relaxed">
              All content on this website, including but not limited to text, graphics, logos, images, and software, is
              the property of Reptile Factory and is protected by copyright and other intellectual property laws.
              Unauthorized use is prohibited.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">10. Limitation of Liability</h2>
            <p className="text-gray-300 leading-relaxed">
              In no event shall Reptile Factory or its suppliers be liable for any damages (including, without
              limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or
              inability to use the materials on our website, even if we have been notified orally or in writing of the
              possibility of such damage.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">11. Governing Law</h2>
            <p className="text-gray-300 leading-relaxed">
              These terms and conditions are governed by and construed in accordance with the laws of India, and you
              irrevocably submit to the exclusive jurisdiction of the courts in Mumbai, Maharashtra.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">12. Changes to Terms</h2>
            <p className="text-gray-300 leading-relaxed">
              We reserve the right to revise these terms at any time without notice. By using this website, you are
              agreeing to be bound by the then current version of these terms and conditions.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">13. Contact Information</h2>
            <div className="text-gray-300 space-y-2">
              <p>If you have any questions about these Terms & Conditions, please contact us:</p>
              <p>Email: reptilefactory0@gmail.com</p>
              <p>Phone: +91 86789 68608</p>
              <p>WhatsApp: +91 86789 68608</p>
            </div>
          </section>
        </motion.div>
      </div>
    </div>
  )
}
