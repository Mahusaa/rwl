import type { Metadata } from "next"
import { Playfair_Display, DM_Sans, Inter } from "next/font/google"
import { Toaster } from "sonner"
import Navigation from "@/components/layout/navigation"
import Footer from "@/components/layout/footer"
import "./globals.css"

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
})

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  title: "RWL - Hijab & Modest Fashion Rental",
  description:
    "Rent beautiful hijab and modest fashion pieces for your special occasions. Premium quality, affordable prices.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${dmSans.variable} ${inter.variable} font-sans antialiased`}>
        <Navigation />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <Toaster position="top-right" />
      </body>
    </html>
  )
}
