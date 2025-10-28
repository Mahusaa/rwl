"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Menu, X, Home, ShoppingBag, HelpCircle, Info, Mail, Settings } from "lucide-react"

export default function Navigation() {
  const [open, setOpen] = useState(false)

  const navLinks = [
    { href: "/", label: "Home", icon: Home },
    { href: "/products", label: "Shop", icon: ShoppingBag },
    { href: "/how-to-rent", label: "How to Rent", icon: HelpCircle },
    { href: "/about", label: "About", icon: Info },
    { href: "/contact", label: "Contact", icon: Mail },
  ]

  return (
    <nav className="sticky top-0 z-50 border-b bg-white shadow-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="text-3xl font-bold" style={{ color: 'var(--brand-peachy)' }}>RWL</span>
          <span className="hidden text-sm font-medium text-neutral-600 sm:block">
            Rent with Love
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden items-center gap-6 md:flex">
          <Link
            href="/products"
            className="text-sm font-medium text-neutral-700 transition-colors hover:text-neutral-900"
          >
            Shop
          </Link>
          <Link
            href="/how-to-rent"
            className="text-sm font-medium text-neutral-700 transition-colors hover:text-neutral-900"
          >
            How to Rent
          </Link>
          <Link
            href="/about"
            className="text-sm font-medium text-neutral-700 transition-colors hover:text-neutral-900"
          >
            About
          </Link>
          <Link
            href="/contact"
            className="text-sm font-medium text-neutral-700 transition-colors hover:text-neutral-900"
          >
            Contact
          </Link>
        </div>

        {/* Desktop CTA Buttons */}
        <div className="hidden items-center gap-3 md:flex">
          <Link href="/admin">
            <Button variant="outline" size="sm">
              Admin Panel
            </Button>
          </Link>
          <Link href="/products">
            <Button size="sm" style={{ backgroundColor: 'var(--brand-peachy)', color: 'white' }} className="hover:opacity-90">
              Browse Collection
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] sm:w-[400px]">
            <SheetHeader>
              <SheetTitle className="text-left text-2xl font-bold" style={{ color: 'var(--brand-peachy)' }}>
                RWL
              </SheetTitle>
            </SheetHeader>
            <div className="mt-8 flex flex-col gap-4">
              {/* Mobile Navigation Links */}
              {navLinks.map((link) => {
                const Icon = link.icon
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 rounded-lg p-3 text-base font-medium text-neutral-700 transition-colors hover:bg-neutral-100"
                    style={{
                      ['--hover-color' as any]: 'var(--brand-peachy)'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.color = 'var(--brand-peachy)'}
                    onMouseLeave={(e) => e.currentTarget.style.color = ''}
                  >
                    <Icon className="h-5 w-5" />
                    {link.label}
                  </Link>
                )
              })}

              {/* Divider */}
              <div className="my-4 border-t border-neutral-200" />

              {/* Mobile CTA Buttons */}
              <Link href="/products" onClick={() => setOpen(false)}>
                <Button size="lg" className="w-full hover:opacity-90" style={{ backgroundColor: 'var(--brand-peachy)', color: 'white' }}>
                  <ShoppingBag className="mr-2 h-5 w-5" />
                  Browse Collection
                </Button>
              </Link>
              <Link href="/admin" onClick={() => setOpen(false)}>
                <Button variant="outline" size="lg" className="w-full">
                  <Settings className="mr-2 h-5 w-5" />
                  Admin Panel
                </Button>
              </Link>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  )
}
