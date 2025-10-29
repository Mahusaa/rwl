import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Search, Calendar, Package, Sparkles } from "lucide-react"

export default function HowToRentPage() {
  const steps = [
    {
      icon: Search,
      title: "Browse & Choose",
      description: "Explore our curated collection of premium hijab fashion. Filter by type, occasion, size, and brand to find your perfect outfit.",
    },
    {
      icon: Calendar,
      title: "Select Your Dates",
      description: "Pick your rental period (1-7 days) using our easy calendar. Check real-time availability and secure your dates instantly.",
    },
    {
      icon: Package,
      title: "Receive & Enjoy",
      description: "Get your outfit delivered in pristine condition. Wear it with confidence at your special event, then return it hassle-free.",
    },
    {
      icon: Sparkles,
      title: "Return & Repeat",
      description: "Return the item after your event. No dry cleaning needed! Browse again for your next occasion.",
    },
  ]

  const faqs = [
    {
      question: "How long can I rent an item?",
      answer: "You can rent items for 1 to 7 days. Simply select your start and end dates when booking.",
    },
    {
      question: "What if the size doesn't fit?",
      answer: "All our products have detailed size charts. We recommend checking measurements carefully before booking. Contact us if you need sizing assistance.",
    },
    {
      question: "Do I need to dry clean before returning?",
      answer: "No! We handle all cleaning. Just return the item in the same condition you received it.",
    },
    {
      question: "What if I damage the item?",
      answer: "Minor wear is expected. For significant damage, a repair fee may apply based on the extent of damage.",
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-16" style={{ background: 'linear-gradient(to bottom right, #FAF5F3, #FFF5F0)' }}>
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-display mb-4 text-4xl font-bold text-neutral-900 md:text-5xl">
            How Renting Works
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-neutral-600">
            Rent beautiful hijab fashion in 4 simple steps. It&apos;s easy, affordable, and sustainable.
          </p>
        </div>
      </section>

      {/* Steps Section */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <Card key={index}>
                <CardContent className="flex flex-col items-center p-6 text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full" style={{ backgroundColor: 'var(--brand-peachy)' }}>
                    <step.icon className="h-8 w-8 text-white" />
                  </div>
                  <div className="mb-2 text-sm font-semibold" style={{ color: 'var(--brand-peachy)' }}>
                    Step {index + 1}
                  </div>
                  <h3 className="mb-3 text-xl font-bold text-neutral-900">
                    {step.title}
                  </h3>
                  <p className="text-neutral-600">
                    {step.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Info */}
      <section className="py-16" style={{ background: 'linear-gradient(to bottom right, #FAF5F3, #FFF5F0)' }}>
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-display mb-8 text-center text-3xl font-bold text-neutral-900">
              Transparent Pricing
            </h2>
            <Card>
              <CardContent className="p-8">
                <div className="space-y-6">
                  <div>
                    <h3 className="mb-2 text-lg font-semibold text-neutral-900">Daily Rental Rates</h3>
                    <p className="text-neutral-600">
                      Each item has a daily rental rate clearly displayed. The total is calculated based on your selected dates. Longer rentals may qualify for discounts.
                    </p>
                  </div>
                  <div>
                    <h3 className="mb-2 text-lg font-semibold text-neutral-900">What&apos;s Included</h3>
                    <ul className="list-inside list-disc space-y-1 text-neutral-600">
                      <li>Professional cleaning after your rental</li>
                      <li>Quality inspection before and after</li>
                      <li>Delivery and return (fees may apply based on location)</li>
                      <li>Customer support throughout your rental period</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="mb-2 text-lg font-semibold text-neutral-900">Security Deposit</h3>
                    <p className="text-neutral-600">
                      A refundable security deposit may be required for high-value items. This is fully refunded upon return in good condition.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-display mb-8 text-center text-3xl font-bold text-neutral-900">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <h3 className="mb-2 text-lg font-semibold text-neutral-900">
                      {faq.question}
                    </h3>
                    <p className="text-neutral-600">{faq.answer}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="mt-8 text-center">
              <p className="mb-4 text-neutral-600">Have more questions?</p>
              <Link href="/faq">
                <Button variant="outline">
                  View All FAQs
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16" style={{ backgroundColor: 'var(--brand-charcoal)' }}>
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display mb-4 text-3xl font-bold text-white">Ready to Get Started?</h2>
          <p className="mb-8 text-lg text-neutral-300">
            Browse our collection and find your perfect outfit today
          </p>
          <Link href="/products">
            <Button
              size="lg"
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
