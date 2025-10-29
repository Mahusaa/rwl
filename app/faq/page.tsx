"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronDown, MessageCircle } from "lucide-react"
import { cn } from "@/lib/utils"

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqCategories = [
    {
      category: "Rental Process",
      questions: [
        {
          question: "How do I rent an item?",
          answer: "Browse our collection, select an item you like, choose your rental dates from the calendar, and proceed to checkout. You'll need to create an account and provide payment information. Once confirmed, we'll prepare your item for delivery.",
        },
        {
          question: "How long can I rent an item?",
          answer: "You can rent items for 1 to 7 days. Simply select your preferred start and end dates when booking. If you need an item for longer, please contact us for special arrangements.",
        },
        {
          question: "Can I extend my rental period?",
          answer: "Yes! If you'd like to extend your rental, contact us as soon as possible. Extensions are subject to availability and additional charges will apply based on the extended duration.",
        },
        {
          question: "What if I need to cancel my booking?",
          answer: "Cancellations made 48 hours or more before your rental start date receive a full refund. Cancellations made within 48 hours may be subject to a cancellation fee. Please review our Terms & Conditions for full details.",
        },
      ],
    },
    {
      category: "Sizing & Fit",
      questions: [
        {
          question: "How do I know what size to order?",
          answer: "Each product page includes detailed size charts with measurements. We recommend measuring yourself and comparing with our size guide. If you're between sizes or unsure, contact us and we'll help you choose the best fit.",
        },
        {
          question: "What if the item doesn't fit?",
          answer: "We provide accurate measurements for all items. If you've ordered based on our size guide and the item doesn't fit, please contact us immediately. We'll work with you to find a solution, which may include an exchange if time permits and alternative sizes are available.",
        },
        {
          question: "Can I try items before renting?",
          answer: "Currently, we don't offer in-person try-ons. However, we provide detailed photos, measurements, and descriptions to help you make informed decisions. Our customer service team is always available to answer specific questions about fit and style.",
        },
      ],
    },
    {
      category: "Delivery & Returns",
      questions: [
        {
          question: "How will my item be delivered?",
          answer: "Items are delivered via trusted courier services. You'll receive tracking information once your item ships. Delivery timing depends on your location, typically 1-3 business days within Jakarta and surrounding areas.",
        },
        {
          question: "Is there a delivery fee?",
          answer: "Delivery fees vary based on your location. The exact fee will be calculated at checkout. Free delivery may be available for certain areas or order values.",
        },
        {
          question: "How do I return the item?",
          answer: "We'll provide you with a prepaid return label and instructions. Simply pack the item in its original packaging and arrange pickup or drop-off as instructed. Items must be returned by the agreed return date.",
        },
        {
          question: "Do I need to clean the item before returning?",
          answer: "No! We handle all cleaning. Just return the item in the same condition you received it, without stains or damage. Normal wear is expected and acceptable.",
        },
      ],
    },
    {
      category: "Payment & Security",
      questions: [
        {
          question: "What payment methods do you accept?",
          answer: "We accept major credit cards, debit cards, bank transfers, and popular Indonesian e-wallets. All payments are processed securely through our payment partners.",
        },
        {
          question: "Is there a security deposit?",
          answer: "A refundable security deposit may be required for high-value items. The amount varies by item and will be clearly shown before checkout. Deposits are fully refunded within 3-5 business days after the item is returned in good condition.",
        },
        {
          question: "When will I be charged?",
          answer: "Your card is charged when you confirm your booking. Security deposits (if applicable) are placed as a hold and released after return. Any damage fees or late fees are charged separately if applicable.",
        },
        {
          question: "Is my payment information secure?",
          answer: "Absolutely! We use industry-standard encryption and secure payment gateways. We never store your full credit card information on our servers.",
        },
      ],
    },
    {
      category: "Care & Condition",
      questions: [
        {
          question: "What if I accidentally damage the item?",
          answer: "Minor wear and tear is expected and covered. For significant damage, stains, or missing items, repair or replacement fees may apply. We'll assess the damage and communicate any charges before processing them.",
        },
        {
          question: "What condition will I receive the item in?",
          answer: "Every item is professionally cleaned, inspected, and quality-checked before shipping. You'll receive your rental in pristine condition, ready to wear.",
        },
        {
          question: "Can I wear perfume or makeup with the items?",
          answer: "Yes, but please be careful to avoid direct contact with makeup, especially around necklines and collars. Strong perfumes should be applied before putting on the garment. We handle cleaning, but significant stains may incur fees.",
        },
      ],
    },
    {
      category: "Account & General",
      questions: [
        {
          question: "Do I need to create an account to rent?",
          answer: "Yes, an account is required to complete rentals. This helps us manage your bookings, save your preferences, and provide better service. Creating an account is quick and free.",
        },
        {
          question: "Can I rent multiple items at once?",
          answer: "Absolutely! You can add multiple items to your cart and rent them for overlapping or different dates. This is perfect for multi-day events or building a complete look.",
        },
        {
          question: "Are items hijab-friendly?",
          answer: "Yes! Our collection is curated specifically for the modest fashion community. Items marked with the 'Hijab Friendly' badge are specially designed with hijabis in mind, featuring appropriate necklines, sleeve lengths, and loose fits.",
        },
        {
          question: "Do you offer discounts?",
          answer: "Yes! We regularly offer promotions and discounts on selected items. Subscribe to our newsletter or follow our social media to stay updated on the latest deals.",
        },
      ],
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-16" style={{ background: 'linear-gradient(to bottom right, #FAF5F3, #FFF5F0)' }}>
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-display mb-4 text-4xl font-bold text-neutral-900 md:text-5xl">
            Frequently Asked Questions
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-neutral-600">
            Find answers to common questions about renting with us. Can&apos;t find what you&apos;re looking for? Contact our support team.
          </p>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl space-y-8">
            {faqCategories.map((category, categoryIndex) => (
              <div key={categoryIndex}>
                <h2 className="mb-4 text-2xl font-bold text-neutral-900">
                  {category.category}
                </h2>
                <div className="space-y-3">
                  {category.questions.map((faq, faqIndex) => {
                    const globalIndex = faqCategories
                      .slice(0, categoryIndex)
                      .reduce((acc, cat) => acc + cat.questions.length, 0) + faqIndex
                    const isOpen = openIndex === globalIndex

                    return (
                      <Card key={faqIndex}>
                        <CardContent className="p-0">
                          <button
                            onClick={() => setOpenIndex(isOpen ? null : globalIndex)}
                            className="flex w-full items-center justify-between p-6 text-left transition-colors hover:bg-neutral-50"
                          >
                            <span className="pr-4 font-semibold text-neutral-900">
                              {faq.question}
                            </span>
                            <ChevronDown
                              className={cn(
                                "h-5 w-5 flex-shrink-0 text-neutral-500 transition-transform",
                                isOpen && "rotate-180"
                              )}
                            />
                          </button>
                          {isOpen && (
                            <div className="border-t px-6 pb-6 pt-4 text-neutral-600">
                              {faq.answer}
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16" style={{ background: 'linear-gradient(to bottom right, #FAF5F3, #FFF5F0)' }}>
        <div className="container mx-auto px-4">
          <Card className="mx-auto max-w-2xl">
            <CardContent className="p-8 text-center">
              <MessageCircle className="mx-auto mb-4 h-12 w-12" style={{ color: 'var(--brand-peachy)' }} />
              <h2 className="font-display mb-3 text-2xl font-bold text-neutral-900">
                Still Have Questions?
              </h2>
              <p className="mb-6 text-neutral-600">
                Our team is here to help! Get in touch and we&apos;ll respond as soon as possible.
              </p>
              <Link href="/contact">
                <Button size="lg" style={{ backgroundColor: 'var(--brand-peachy)', color: 'white' }}>
                  Contact Us
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
