"use client"

import { useState } from "react"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import VariantSelector from "@/components/features/variant-selector"
import AvailabilityCheckerDialog from "@/components/features/availability-checker-dialog"
import ProductImageCarousel from "@/components/features/product-image-carousel"
import ProductCard from "@/components/features/product-card"
import { ChevronLeft, Check, Package } from "lucide-react"
import type { Product, ProductVariant } from "@/types/product"

interface ProductDetailClientProps {
  product: Product
  relatedProducts: Product[]
}

export default function ProductDetailClient({
  product,
  relatedProducts,
}: ProductDetailClientProps) {
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null)
  const hasDiscount = !!(product.originalPrice && product.discountPercentage)

  return (
    <div className="bg-white py-4 md:py-8">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <Link
          href="/products"
          className="mb-4 inline-flex items-center text-sm text-neutral-600 hover:text-neutral-900 md:mb-6"
        >
          <ChevronLeft className="mr-1 h-4 w-4" />
          Back to Products
        </Link>

        {/* Main Product Section */}
        <div className="grid gap-6 md:gap-8 lg:grid-cols-2">
          {/* Images Carousel */}
          <ProductImageCarousel
            images={product.images}
            productName={product.name}
            hasDiscount={hasDiscount}
            discountPercentage={product.discountPercentage}
          />

          {/* Product Info */}
          <div className="space-y-4 md:space-y-6">
            {/* Type Badge */}
            <Badge variant="secondary" className="text-sm">
              {product.type}
            </Badge>

            {/* Title */}
            <div>
              <h1 className="text-2xl font-bold text-neutral-900 md:text-3xl">
                {product.name}
              </h1>
              <p className="mt-2 text-base text-neutral-600 md:text-lg">{product.brand}</p>
            </div>

            {/* Price */}
            <div className="flex flex-wrap items-center gap-2 md:gap-3">
              <span className="text-2xl font-bold text-neutral-900 md:text-3xl">
                Rp {product.price.toLocaleString("id-ID")}
                <span className="text-sm font-normal text-neutral-600 md:text-base">
                  /rental
                </span>
              </span>
              {hasDiscount && (
                <span className="text-lg text-neutral-500 line-through md:text-xl">
                  Rp {product.originalPrice?.toLocaleString("id-ID")}
                </span>
              )}
            </div>

            {/* Stock Status */}
            <div>
              {product.isAvailable ? (
                <div className="flex items-center gap-2 text-green-600">
                  <Check className="h-5 w-5" />
                  <span className="font-medium">
                    Available ({product.totalStock} total in stock)
                  </span>
                </div>
              ) : (
                <div className="flex items-center gap-2 text-red-600">
                  <Package className="h-5 w-5" />
                  <span className="font-medium">Currently Unavailable</span>
                </div>
              )}
            </div>

            {/* Description */}
            <div>
              <h2 className="mb-2 font-semibold text-neutral-900">
                Description
              </h2>
              <p className="text-neutral-600">{product.description}</p>
            </div>

            {/* Inner Type */}
            <div>
              <h2 className="mb-2 font-semibold text-neutral-900">
                Inner Type
              </h2>
              <Badge variant="secondary" className="text-sm">
                {product.inner}
              </Badge>
            </div>

            {/* Variant Selector */}
            <div className="rounded-lg border-2 border-neutral-200 bg-neutral-50 p-4 md:p-6">
              <h2 className="mb-3 text-base font-semibold text-neutral-900 md:mb-4 md:text-lg">
                Choose Size & Color
              </h2>
              <VariantSelector
                product={product}
                onVariantChange={setSelectedVariant}
              />
            </div>

            {/* Availability Checker */}
            <AvailabilityCheckerDialog
              product={product}
              selectedVariant={selectedVariant}
            />
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <Card>
            <CardContent className="p-6">
              <h3 className="mb-2 font-semibold">Quality Guarantee</h3>
              <p className="text-sm text-neutral-600">
                All items are professionally cleaned and inspected before delivery
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h3 className="mb-2 font-semibold">Flexible Rental</h3>
              <p className="text-sm text-neutral-600">
                Choose your rental period from 1 to 7 days
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h3 className="mb-2 font-semibold">Easy Returns</h3>
              <p className="text-sm text-neutral-600">
                Simple return process with pickup service available
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-12 md:mt-16">
            <h2 className="mb-4 text-xl font-bold text-neutral-900 md:mb-6 md:text-2xl">
              You May Also Like
            </h2>
            <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
