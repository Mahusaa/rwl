import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Heart, Users, Leaf, Shield, ArrowRight } from "lucide-react"

export default function AboutPage() {
  const values = [
    {
      icon: Heart,
      title: "Made with Love",
      description: "Every piece in our collection is carefully selected and curated with love for the hijabi community.",
    },
    {
      icon: Users,
      title: "Community First",
      description: "We're building a community where modest fashion is accessible, affordable, and celebrated.",
    },
    {
      icon: Leaf,
      title: "Sustainable Fashion",
      description: "Renting reduces waste and promotes sustainable consumption in the fashion industry.",
    },
    {
      icon: Shield,
      title: "Quality Assured",
      description: "Every item is thoroughly inspected, professionally cleaned, and maintained to the highest standards.",
    },
  ]

  const team = [
    {
      name: "Our Mission",
      role: "Empowering Hijabis",
      description: "To make premium modest fashion accessible to every woman, for every occasion, without breaking the bank.",
    },
    {
      name: "Our Vision",
      role: "Building Community",
      description: "Creating the largest community-driven platform for modest fashion rental in Indonesia.",
    },
    {
      name: "Our Promise",
      role: "Quality & Care",
      description: "Delivering exceptional service, pristine quality, and unforgettable experiences with every rental.",
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-16" style={{ background: 'linear-gradient(to bottom right, #FAF5F3, #FFF5F0)' }}>
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="font-display mb-6 text-4xl font-bold text-neutral-900 md:text-5xl">
              About Rent with Love
            </h1>
            <p className="mb-8 text-lg text-neutral-600">
              We&apos;re on a mission to make premium modest fashion accessible to everyone.
              Because every woman deserves to look and feel amazing, no matter the occasion.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 className="font-display mb-6 text-3xl font-bold text-neutral-900">Our Story</h2>
              <div className="space-y-4 text-neutral-600">
                <p>
                  Rent with Love was born from a simple observation: modest fashion lovers often
                  struggle to find the perfect outfit for special occasions without spending a fortune.
                </p>
                <p>
                  We saw friends and family buying expensive outfits for one-time events, only to
                  let them gather dust in their wardrobes. We knew there had to be a better way.
                </p>
                <p>
                  Today, we&apos;re proud to offer a curated collection of premium hijab fashion that
                  you can rent for a fraction of the retail price. From elegant abayas to stunning
                  gamis and chic blazers, we&apos;ve got your special moments covered.
                </p>
                <p>
                  But we&apos;re more than just a rental service. We&apos;re building a community of
                  women who believe in sustainable fashion, smart spending, and looking fabulous
                  while doing it.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                  <Image
                    src="/image-hijab-2.jpeg"
                    alt="Our Collection"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="mt-8 space-y-4">
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                  <Image
                    src="/image-hijab-4.webp"
                    alt="Quality Fashion"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16" style={{ background: 'linear-gradient(to bottom right, #FAF5F3, #FFF5F0)' }}>
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="font-display mb-4 text-3xl font-bold text-neutral-900">Our Values</h2>
            <p className="mx-auto max-w-2xl text-neutral-600">
              These principles guide everything we do, from selecting our collection to serving our community.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <Card key={index}>
                <CardContent className="flex flex-col items-center p-6 text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full" style={{ backgroundColor: 'var(--brand-peachy)' }}>
                    <value.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="mb-3 text-xl font-bold text-neutral-900">
                    {value.title}
                  </h3>
                  <p className="text-neutral-600">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mission, Vision, Promise */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 lg:grid-cols-3">
            {team.map((item, index) => (
              <Card key={index}>
                <CardContent className="p-8">
                  <div className="mb-2 text-sm font-semibold uppercase tracking-wide" style={{ color: 'var(--brand-peachy)' }}>
                    {item.role}
                  </div>
                  <h3 className="mb-4 text-2xl font-bold text-neutral-900">
                    {item.name}
                  </h3>
                  <p className="text-neutral-600">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16" style={{ background: 'linear-gradient(to bottom right, #FAF5F3, #FFF5F0)' }}>
        <div className="container mx-auto px-4">
          <div className="grid gap-8 text-center md:grid-cols-3">
            <div>
              <div className="mb-2 text-4xl font-bold" style={{ color: 'var(--brand-peachy)' }}>500+</div>
              <div className="text-lg text-neutral-600">Happy Customers</div>
            </div>
            <div>
              <div className="mb-2 text-4xl font-bold" style={{ color: 'var(--brand-peachy)' }}>1000+</div>
              <div className="text-lg text-neutral-600">Rentals Completed</div>
            </div>
            <div>
              <div className="mb-2 text-4xl font-bold" style={{ color: 'var(--brand-peachy)' }}>100+</div>
              <div className="text-lg text-neutral-600">Premium Pieces</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 text-white" style={{ backgroundColor: 'var(--brand-charcoal)' }}>
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display mb-4 text-3xl font-bold">Join Our Community</h2>
          <p className="mb-8 text-lg text-neutral-300">
            Discover beautiful modest fashion and be part of the sustainable fashion movement
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/products">
              <Button
                size="lg"
                className="bg-white hover:bg-neutral-100"
                style={{ color: 'var(--brand-charcoal)' }}
              >
                Browse Collection
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10"
              >
                Get in Touch
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
