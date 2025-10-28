import Link from "next/link"

export default function Footer() {
  return (
    <footer className="border-t bg-neutral-50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Brand */}
          <div>
            <h3 className="mb-4 text-lg font-bold" style={{ color: 'var(--brand-peachy)' }}>
              RWL
            </h3>
            <p className="text-sm text-neutral-600">
              Your trusted platform for renting beautiful hijab and modest fashion pieces
              for every special occasion.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 font-semibold text-neutral-900">Quick Links</h4>
            <ul className="space-y-2 text-sm text-neutral-600">
              <li>
                <Link href="/products" className="hover:text-neutral-900">
                  Browse Collection
                </Link>
              </li>
              <li>
                <Link href="/how-to-rent" className="hover:text-neutral-900">
                  How to Rent
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-neutral-900">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-neutral-900">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="mb-4 font-semibold text-neutral-900">Categories</h4>
            <ul className="space-y-2 text-sm text-neutral-600">
              <li>
                <Link href="/products?type=Kebaya" className="hover:text-neutral-900">
                  Kebaya
                </Link>
              </li>
              <li>
                <Link href="/products?type=Cheongsam" className="hover:text-neutral-900">
                  Cheongsam
                </Link>
              </li>
              <li>
                <Link href="/products?type=One+Set" className="hover:text-neutral-900">
                  One Set
                </Link>
              </li>
              <li>
                <Link
                  href="/products?type=Bumil+Friendly"
                  className="hover:text-neutral-900"
                >
                  Maternity Friendly
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 font-semibold text-neutral-900">Contact Us</h4>
            <ul className="space-y-2 text-sm text-neutral-600">
              <li>Email: hello@rentwithlove.com</li>
              <li>Phone: +62 812 3456 7890</li>
              <li>WhatsApp: +62 812 3456 7890</li>
              <li>Instagram: @rentwithlove</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t pt-8 text-center text-sm text-neutral-600">
          <p>&copy; {new Date().getFullYear()} RWL (Rent with Love). All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
