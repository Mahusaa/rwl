import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import AvailabilityChecker from "@/components/features/availability-checker"
import ProductCard from "@/components/features/product-card"
import { getProductById, getProducts } from "@/app/actions/products"
import { ChevronLeft, Check, Package, Ruler, Palette } from "lucide-react"
import { getUniqueSizes, getUniqueColors } from "@/types/product"

interface ProductPageProps {
  params: Promise<{ id: string }>
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params
  const product = await getProductById(id)

  if (!product) {
    notFound()
  }

  // Get related products (same type or brand)
  const allProducts = await getProducts({
    types: [product.type],
  })
  const relatedProducts = allProducts
    .filter((p) => p.id !== product.id)
    .slice(0, 4)

  const hasDiscount = product.originalPrice && product.discountPercentage

  return (
    <div className="bg-white py-8">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <Link
          href="/products"
          className="mb-6 inline-flex items-center text-sm text-neutral-600 hover:text-neutral-900"
        >
          <ChevronLeft className="mr-1 h-4 w-4" />
          Back to Products
        </Link>

        {/* Main Product Section */}
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Images Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-neutral-100">
              <Image
                src={product.images[0]}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
              {hasDiscount && (
                <Badge className="absolute left-4 top-4 bg-purple-600 text-lg">
                  {product.discountPercentage}% OFF
                </Badge>
              )}
            </div>

            {/* Thumbnail Images */}
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {product.images.slice(1).map((image, index) => (
                  <div
                    key={index}
                    className="relative aspect-square overflow-hidden rounded-lg bg-neutral-100"
                  >
                    <Image
                      src={image}
                      alt={`${product.name} ${index + 2}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Type Badge */}
            <Badge variant="secondary" className="text-sm">
              {product.type}
            </Badge>

            {/* Title */}
            <div>
              <h1 className="text-3xl font-bold text-neutral-900">
                {product.name}
              </h1>
              <p className="mt-2 text-lg text-neutral-600">{product.brand}</p>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3">
              <span className="text-3xl font-bold text-neutral-900">
                Rp {product.price.toLocaleString("id-ID")}
                <span className="text-base font-normal text-neutral-600">
                  /rental
                </span>
              </span>
              {hasDiscount && (
                <span className="text-xl text-neutral-500 line-through">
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
                    Available ({product.totalStock} in stock)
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

            {/* Sizes */}
            <div>
              <div className="mb-3 flex items-center gap-2">
                <Ruler className="h-5 w-5 text-neutral-600" />
                <h2 className="font-semibold text-neutral-900">Available Sizes</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {getUniqueSizes(product.variants).map((size) => (
                  <Badge
                    key={size}
                    variant="default"
                  >
                    {size}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Colors */}
            <div>
              <div className="mb-3 flex items-center gap-2">
                <Palette className="h-5 w-5 text-neutral-600" />
                <h2 className="font-semibold text-neutral-900">
                  Available Colors
                </h2>
              </div>
              <div className="flex flex-wrap gap-3">
                {getUniqueColors(product.variants).map((color) => (
                  <div key={color.name} className="flex items-center gap-2">
                    <div
                      className="h-8 w-8 rounded-full border-2 border-neutral-300"
                      style={{ backgroundColor: color.hexCode }}
                      title={color.name}
                    />
                    <span className="text-sm text-neutral-600">{color.name}</span>
                  </div>
                ))}
              </div>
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
          </div>
        </div>

        {/* Availability Checker */}
        <div className="mt-12">
          <AvailabilityChecker product={product} />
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
          <div className="mt-16">
            <h2 className="mb-6 text-2xl font-bold text-neutral-900">
              You May Also Like
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
