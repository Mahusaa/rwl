import { Card, CardContent } from "@/components/ui/card"

export default function PrivacyPage() {
  const sections = [
    {
      title: "1. Information We Collect",
      content: "We collect information you provide directly to us when you create an account, make a rental, or communicate with us. This includes your name, email address, phone number, delivery address, payment information, and rental history. We also automatically collect certain information about your device and how you interact with our website, including IP address, browser type, pages visited, and access times.",
    },
    {
      title: "2. How We Use Your Information",
      content: "We use the information we collect to process your rentals, communicate with you about your orders, provide customer support, improve our services, and send you marketing communications (with your consent). We also use your information to prevent fraud, comply with legal obligations, and protect the security of our platform and users.",
    },
    {
      title: "3. Information Sharing and Disclosure",
      content: "We do not sell your personal information. We may share your information with service providers who help us operate our business (such as payment processors, delivery services, and customer support tools), when required by law or to protect our rights, and in connection with any merger, sale, or acquisition of our business. These third parties are obligated to protect your information and use it only for the purposes we specify.",
    },
    {
      title: "4. Payment Information",
      content: "Payment information is processed by our secure payment partners. We do not store your complete credit card information on our servers. Payment data is encrypted and handled in accordance with Payment Card Industry Data Security Standards (PCI DSS).",
    },
    {
      title: "5. Cookies and Tracking Technologies",
      content: "We use cookies and similar tracking technologies to track activity on our website and store certain information. Cookies are files with a small amount of data that are sent to your browser from a website and stored on your device. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, you may not be able to use some portions of our service.",
    },
    {
      title: "6. Data Security",
      content: "We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet or electronic storage is 100% secure, and we cannot guarantee absolute security.",
    },
    {
      title: "7. Data Retention",
      content: "We retain your personal information for as long as necessary to fulfill the purposes outlined in this privacy policy, unless a longer retention period is required or permitted by law. When we no longer need your information, we will securely delete or anonymize it.",
    },
    {
      title: "8. Your Rights and Choices",
      content: "You have the right to access, correct, or delete your personal information. You can update your account information at any time through your account settings. You may also opt out of receiving marketing communications by following the unsubscribe instructions in those communications or by contacting us directly. If you wish to delete your account, please contact us at hello@rentwithlove.com.",
    },
    {
      title: "9. Marketing Communications",
      content: "With your consent, we may send you promotional emails about new products, special offers, and other updates. You can opt out of these communications at any time by clicking the unsubscribe link in any email or by updating your communication preferences in your account settings.",
    },
    {
      title: "10. Third-Party Links",
      content: "Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of these third-party sites. We encourage you to read the privacy policies of any third-party sites you visit.",
    },
    {
      title: "11. Children's Privacy",
      content: "Our services are not intended for individuals under the age of 18. We do not knowingly collect personal information from children. If you are a parent or guardian and believe your child has provided us with personal information, please contact us so we can delete such information.",
    },
    {
      title: "12. International Data Transfers",
      content: "Your information may be transferred to and processed in countries other than your country of residence. These countries may have different data protection laws. When we transfer your information internationally, we take appropriate safeguards to ensure your information remains protected.",
    },
    {
      title: "13. Changes to This Privacy Policy",
      content: "We may update this privacy policy from time to time. We will notify you of any changes by posting the new privacy policy on this page and updating the 'Last Updated' date. We encourage you to review this privacy policy periodically for any changes. Your continued use of our services after changes are posted constitutes acceptance of the updated policy.",
    },
    {
      title: "14. Contact Us",
      content: "If you have any questions, concerns, or requests regarding this privacy policy or our data practices, please contact us at: Email: hello@rentwithlove.com, Phone: +62 812-3456-7890, or visit our Contact page.",
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-16" style={{ background: 'linear-gradient(to bottom right, #FAF5F3, #FFF5F0)' }}>
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-display mb-4 text-4xl font-bold text-neutral-900 md:text-5xl">
            Privacy Policy
          </h1>
          <p className="mx-auto max-w-2xl text-neutral-600">
            Last updated: January 2024
          </p>
        </div>
      </section>

      {/* Privacy Content */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <Card>
              <CardContent className="p-8">
                <div className="prose prose-neutral max-w-none">
                  <p className="mb-8 text-neutral-600">
                    At Rent with Love, we are committed to protecting your privacy and ensuring the security
                    of your personal information. This Privacy Policy explains how we collect, use, disclose,
                    and safeguard your information when you use our website and services.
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
                      By using Rent with Love, you consent to the collection and use of your information
                      as described in this Privacy Policy.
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
