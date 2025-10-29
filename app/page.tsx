import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import ProductCard from "@/components/features/product-card"
import { getProducts } from "@/app/actions/products"
import { ArrowRight, Sparkles, Shield, Clock } from "lucide-react"

export default async function HomePage() {
  // Get featured products (newest)
  const featuredProducts = await getProducts({ sortBy: "newest" })
  const featured = featuredProducts.slice(0, 4)

  // Get products with discounts
  const discountedProducts = featuredProducts.filter((p) => p.discountPercentage)
  const hotDeals = discountedProducts.slice(0, 4)

  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-3" style={{ background: 'linear-gradient(to bottom right, #FAF5F3, #FFF5F0, white)' }}>
        <div className="container mx-auto px-4">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            {/* Text Content */}
            <div className="space-y-6">
              <h1 className="font-display text-4xl font-bold leading-tight text-neutral-900 md:text-5xl lg:text-6xl">
                Rent Beautiful
                <br />
                <span style={{ color: 'var(--brand-peachy)' }}>Hijab Fashion</span>
                <br />
                for Every Occasion
              </h1>
              <p className="text-lg text-neutral-600">
                Premium quality modest fashion pieces at affordable rental prices.
                Perfect for weddings, events, and special moments.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/products">
                  <Button size="lg" className="hover:opacity-90" style={{ backgroundColor: 'var(--brand-peachy)', color: 'white' }}>
                    Browse Collection
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/how-to-rent">
                  <Button size="lg" variant="outline">
                    How It Works
                  </Button>
                </Link>
              </div>
            </div>

            {/* Hero Images */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                  <Image
                    src="/image-hijab-2.jpeg"
                    alt="Fashion 1"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-square overflow-hidden rounded-2xl">
                  <Image
                    src="/image-hijab-5.jpeg"
                    alt="Fashion 2"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="mt-8 space-y-4">
                <div className="relative aspect-square overflow-hidden rounded-2xl">
                  <Image
                    src="/image-hijab-4.webp"
                    alt="Fashion 3"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                  <Image
                    src="/image-hijab-7.jpeg"
                    alt="Fashion 4"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-b bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-3">
            <Card>
              <CardContent className="flex flex-col items-center p-6 text-center">
                <div className="mb-4 rounded-full p-3" style={{ backgroundColor: '#FAF5F3' }}>
                  <Sparkles className="h-6 w-6" style={{ color: 'var(--brand-peachy)' }} />
                </div>
                <h3 className="mb-2 text-lg font-semibold">Premium Quality</h3>
                <p className="text-sm text-neutral-600">
                  Carefully curated collection from top designers and brands
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="flex flex-col items-center p-6 text-center">
                <div className="mb-4 rounded-full p-3" style={{ backgroundColor: '#FAF5F3' }}>
                  <Clock className="h-6 w-6" style={{ color: 'var(--brand-peachy)' }} />
                </div>
                <h3 className="mb-2 text-lg font-semibold">Flexible Rental</h3>
                <p className="text-sm text-neutral-600">
                  Rent for 1-7 days, pick your dates with our easy calendar
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="flex flex-col items-center p-6 text-center">
                <div className="mb-4 rounded-full p-3" style={{ backgroundColor: '#FAF5F3' }}>
                  <Shield className="h-6 w-6" style={{ color: 'var(--brand-peachy)' }} />
                </div>
                <h3 className="mb-2 text-lg font-semibold">Hijab Friendly</h3>
                <p className="text-sm text-neutral-600">
                  Modest fashion designed with hijabis in mind
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h2 className="font-display text-3xl font-bold text-neutral-900">New Arrivals</h2>
              <p className="mt-2 text-neutral-600">
                Discover our latest collection of stunning pieces
              </p>
            </div>
            <Link href="/products?sortBy=newest">
              <Button variant="outline">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Hot Deals */}
      {hotDeals.length > 0 && (
        <section className="py-16" style={{ background: 'linear-gradient(to bottom right, #FAF5F3, #FFF5F0)' }}>
          <div className="container mx-auto px-4">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <h2 className="font-display text-3xl font-bold text-neutral-900">Hot Deals</h2>
                <p className="mt-2 text-neutral-600">
                  Limited time offers - rent now and save up to 30%
                </p>
              </div>
              <Link href="/products">
                <Button variant="outline">
                  View All Deals
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
              {hotDeals.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-16 text-white" style={{ backgroundColor: 'var(--brand-charcoal)' }}>
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display mb-4 text-3xl font-bold">Ready to Look Stunning?</h2>
          <p className="mb-8 text-lg text-neutral-300">
            Browse our full collection and find your perfect outfit today
          </p>
          <Link href="/products">
            <Button
              size="lg"
              variant="secondary"
              className="bg-white hover:bg-neutral-100"
              style={{ color: 'var(--brand-charcoal)' }}
            >
              Start Shopping
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
