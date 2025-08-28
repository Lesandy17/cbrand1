import { HoodieCard } from "@/components/hoodie-card"
import { AutoSliderBanner } from "@/components/auto-slider-banner"
import { Button } from "@/components/ui/button"
import { menProducts, womenProducts } from "@/lib/product-data"
import { NewsletterForm } from "@/components/newsletter-form"
import Link from "next/link"

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      {/* Full-screen Auto-sliding Banner */}
      <AutoSliderBanner />

      {/* Men's Featured Products */}
      <section className="w-full py-12 md:py-16 bg-gradient-to-b from-blue-900 to-dark-900">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-100">Men's Collection</h2>
              <p className="text-gray-400">Our most popular designs for men</p>
            </div>
            <Link href="/collections/men">
              <Button variant="outline">View All</Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
            {menProducts.slice(0, 4).map((hoodie) => (
              <HoodieCard
                key={hoodie.id}
                {...hoodie}
                variant="featured"
                badge={hoodie.badge}
                discount={hoodie.discount}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Women's Featured Products */}
      <section className="w-full py-12 md:py-16 bg-gradient-to-b from-purple-900 to-dark-900">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-100">Women's Collection</h2>
              <p className="text-gray-400">Our most popular designs for women</p>
            </div>
            <Link href="/collections/women">
              <Button variant="outline">View All</Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
            {womenProducts.slice(0, 4).map((hoodie) => (
              <HoodieCard
                key={hoodie.id}
                {...hoodie}
                variant="featured"
                badge={hoodie.badge}
                discount={hoodie.discount}
              />
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section id="product-section" className="w-full py-12 md:py-16 bg-dark-900">
        <div className="container mx-auto px-4">
          <h2 className="mb-2 text-2xl md:text-3xl font-bold text-center text-gray-100">New Arrivals</h2>
          <p className="mb-6 md:mb-8 text-center text-gray-400">The latest additions to our collection</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {[...menProducts, ...womenProducts]
              .filter((product) => product.badge === "new")
              .slice(0, 4)
              .map((product) => (
                <HoodieCard key={product.id} {...product} badge={product.badge} discount={product.discount} />
              ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/collections/new">
              <Button variant="outline">View All New Arrivals</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="w-full py-12 md:py-20 bg-dark-800">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Join Our Community</h2>
          <p className="text-gray-400 mb-6 md:mb-8">
            Subscribe to our newsletter for exclusive offers and early access to new releases
          </p>
          <NewsletterForm />
        </div>
      </section>

      {/* Payment Methods */}
      <section className="w-full py-8 md:py-10 bg-dark-900">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center items-center gap-6 md:gap-8">
            <div className="text-center">
              <h3 className="text-lg font-medium mb-3 md:mb-4">Secure Payment</h3>
              <div className="flex gap-2 md:gap-4 justify-center">
                <div className="w-10 md:w-12 h-8 bg-white rounded flex items-center justify-center">
                  <span className="text-black font-bold text-xs">VISA</span>
                </div>
                <div className="w-10 md:w-12 h-8 bg-white rounded flex items-center justify-center">
                  <span className="text-black font-bold text-xs">UPI</span>
                </div>
                <div className="w-10 md:w-12 h-8 bg-white rounded flex items-center justify-center">
                  <span className="text-black font-bold text-xs">Net</span>
                </div>
                <div className="w-10 md:w-12 h-8 bg-white rounded flex items-center justify-center">
                  <span className="text-black font-bold text-xs">PAYP</span>
                </div>
              </div>
            </div>
            <div className="text-center">
              <h3 className="text-lg font-medium mb-3 md:mb-4">Free Shipping</h3>
              <p className="text-sm text-gray-400">On all orders over ₹1000</p>
            </div>
            <div className="text-center">
              <h3 className="text-lg font-medium mb-3 md:mb-4">Easy Returns</h3>
              <p className="text-sm text-gray-400">7 days return policy</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
