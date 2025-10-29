import Link from "next/link"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import type { Product } from "@/types/product"
import { cn } from "@/lib/utils"

interface ProductCardProps {
  product: Product
  className?: string
}

export default function ProductCard({ product, className }: ProductCardProps) {
  const hasDiscount = product.originalPrice && product.discountPercentage

  return (
    <Link href={`/products/${product.id}`}>
      <Card
        className={cn(
          "group flex h-full flex-col overflow-hidden p-0 transition-all hover:shadow-lg",
          !product.isAvailable && "opacity-60",
          className
        )}
      >
        <div className="relative aspect-[3/4] overflow-hidden bg-neutral-100">
          {/* Product Image */}
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />

          {/* Badges */}
          <div className="absolute left-3 top-3 flex flex-col gap-2">
            {hasDiscount && (
              <Badge style={{ backgroundColor: 'var(--brand-peachy)', color: 'white' }} className="hover:opacity-90">
                {product.discountPercentage}% OFF
              </Badge>
            )}
            {!product.isAvailable && (
              <Badge variant="destructive">Not Available</Badge>
            )}
          </div>

          {/* Hijab Friendly Ribbon - Diagonal */}
          {product.inner === "Hijab" && (
            <div className="absolute -right-8 top-6 w-32 rotate-45 overflow-hidden text-center">
              <div style={{ backgroundColor: 'var(--brand-charcoal)' }} className="py-1 text-xs font-semibold text-white shadow-md">
                Hijab Friendly
              </div>
            </div>
          )}

          {/* Stock indicator */}
          {product.isAvailable && product.totalStock <= 3 && product.totalStock > 0 && (
            <Badge className="absolute bottom-3 right-3 bg-amber-600">
              Only {product.totalStock} left
            </Badge>
          )}
        </div>

        <CardContent className="flex flex-1 flex-col p-3 sm:p-4">
          {/* Type Badge */}
          <p className="mb-1 text-xs font-medium uppercase tracking-wide text-neutral-500">
            {product.type}
          </p>

          {/* Product Name */}
          <h3 className="mb-1 line-clamp-2 text-sm font-semibold text-neutral-900 sm:text-base">
            {product.name}
          </h3>

          {/* Brand */}
          <p className="mb-2 text-xs text-neutral-600 sm:mb-3 sm:text-sm">{product.brand}</p>

          {/* Spacer to push price to bottom */}
          <div className="flex-1"></div>

          {/* Price */}
          <div className="flex flex-wrap items-center gap-1 sm:gap-2">
            <span className="text-base font-bold text-neutral-900 sm:text-lg">
              Rp {product.price.toLocaleString("id-ID")}
            </span>
            {hasDiscount && (
              <span className="text-xs text-neutral-500 line-through sm:text-sm">
                Rp {product.originalPrice?.toLocaleString("id-ID")}
              </span>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
