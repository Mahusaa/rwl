import { Card, CardContent } from "@/components/ui/card"

export default function TermsPage() {
  const sections = [
    {
      title: "1. Acceptance of Terms",
      content: "By accessing and using Rent with Love's services, you accept and agree to be bound by the terms and conditions of this agreement. If you do not agree to these terms, please do not use our services.",
    },
    {
      title: "2. Rental Agreement",
      content: "When you rent an item from Rent with Love, you enter into a binding rental agreement. You agree to return the item by the specified return date in the same condition as received, normal wear and tear excepted. Late returns may incur additional fees.",
    },
    {
      title: "3. Eligibility",
      content: "You must be at least 18 years old to rent items from Rent with Love. By making a rental, you represent and warrant that you are at least 18 years of age and have the legal capacity to enter into this agreement.",
    },
    {
      title: "4. Account Responsibilities",
      content: "You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You agree to notify us immediately of any unauthorized use of your account.",
    },
    {
      title: "5. Pricing and Payment",
      content: "All prices are listed in Indonesian Rupiah (IDR) and are subject to change. Payment is required at the time of booking. We accept various payment methods including credit cards, debit cards, and e-wallets. A security deposit may be required for certain high-value items.",
    },
    {
      title: "6. Security Deposit",
      content: "For certain items, a refundable security deposit will be required. This deposit is held during your rental period and refunded within 3-5 business days after the item is returned in good condition. Damage or late fees will be deducted from the deposit if applicable.",
    },
    {
      title: "7. Cancellation Policy",
      content: "Cancellations made 48 hours or more before the rental start date will receive a full refund. Cancellations made within 48 hours of the rental start date may be subject to a 50% cancellation fee. No-shows or same-day cancellations are non-refundable.",
    },
    {
      title: "8. Delivery and Returns",
      content: "Delivery times and fees vary based on location. You are responsible for ensuring someone is available to receive the delivery. Items must be returned by the agreed return date. Late returns will incur fees of 50% of the daily rental rate per day.",
    },
    {
      title: "9. Item Condition and Care",
      content: "You agree to treat rented items with care and return them in the same condition as received. Normal wear and tear is acceptable. You are responsible for any damage beyond normal wear, including but not limited to stains, tears, missing components, or alterations. Professional cleaning is provided by us; you should not attempt to clean items yourself.",
    },
    {
      title: "10. Damage and Loss",
      content: "In the event of damage, loss, or theft of a rented item, you will be charged for repair or replacement costs. Minor damages may be repaired at our discretion with charges deducted from your security deposit. Significant damage or loss will require payment of the full replacement value of the item.",
    },
    {
      title: "11. Prohibited Uses",
      content: "You may not sublease, lend, or transfer rented items to any third party. Items may only be used for their intended purpose. Alterations, modifications, or professional cleaning of rented items by the renter are strictly prohibited. Items may not be used for commercial photography or resale purposes without written permission.",
    },
    {
      title: "12. Availability",
      content: "While we strive to maintain accurate availability calendars, items are subject to availability and rental dates are confirmed only upon successful booking and payment. We reserve the right to cancel bookings if items become unavailable due to damage or other unforeseen circumstances.",
    },
    {
      title: "13. Product Descriptions",
      content: "We make every effort to display colors and details accurately. However, actual items may vary slightly from photos due to lighting, screen settings, and individual item variations. All measurements and descriptions are provided to the best of our ability.",
    },
    {
      title: "14. Intellectual Property",
      content: "All content on the Rent with Love website, including but not limited to text, graphics, logos, images, and software, is the property of Rent with Love or its content suppliers and is protected by copyright and intellectual property laws.",
    },
    {
      title: "15. Privacy",
      content: "Your use of Rent with Love is also governed by our Privacy Policy. Please review our Privacy Policy to understand our practices regarding the collection and use of your personal information.",
    },
    {
      title: "16. Limitation of Liability",
      content: "Rent with Love shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use the service. Our total liability shall not exceed the amount you paid for the specific rental in question.",
    },
    {
      title: "17. Indemnification",
      content: "You agree to indemnify and hold harmless Rent with Love, its affiliates, and their respective officers, directors, employees, and agents from any claims, damages, or expenses arising from your use of rented items or violation of these terms.",
    },
    {
      title: "18. Modifications to Terms",
      content: "We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting to the website. Your continued use of our services after changes are posted constitutes acceptance of the modified terms.",
    },
    {
      title: "19. Governing Law",
      content: "These terms shall be governed by and construed in accordance with the laws of Indonesia. Any disputes arising from these terms or your use of our services shall be subject to the exclusive jurisdiction of the courts of Jakarta, Indonesia.",
    },
    {
      title: "20. Contact Information",
      content: "If you have any questions about these Terms and Conditions, please contact us at hello@rentwithlove.com or visit our Contact page.",
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-16" style={{ background: 'linear-gradient(to bottom right, #FAF5F3, #FFF5F0)' }}>
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-display mb-4 text-4xl font-bold text-neutral-900 md:text-5xl">
            Terms & Conditions
          </h1>
          <p className="mx-auto max-w-2xl text-neutral-600">
            Last updated: January 2024
          </p>
        </div>
      </section>

      {/* Terms Content */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <Card>
              <CardContent className="p-8">
                <div className="prose prose-neutral max-w-none">
                  <p className="mb-8 text-neutral-600">
                    Please read these terms and conditions carefully before using Rent with Love&apos;s services.
                    These terms govern your use of our website and rental services.
                  </p>

                  <div className="space-y-8">
                    {sections.map((section, index) => (
                      <div key={index}>
                        <h2 className="mb-3 text-xl font-bold text-neutral-900">
                          {section.title}
                        </h2>
                        <p className="text-neutral-600 leading-relaxed">
                          {section.content}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-12 border-t pt-8">
                    <p className="text-sm text-neutral-500">
                      By using Rent with Love, you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
