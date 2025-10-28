"use client"

import { useState, useEffect } from "react"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import type { Product, ProductVariant } from "@/types/product"
import { getUniqueSizes, getUniqueColors } from "@/types/product"
import { cn } from "@/lib/utils"
import { Package } from "lucide-react"

interface VariantSelectorProps {
  product: Product
  onVariantChange: (variant: ProductVariant | null) => void
}

export default function VariantSelector({
  product,
  onVariantChange,
}: VariantSelectorProps) {
  const uniqueSizes = getUniqueSizes(product.variants)
  const uniqueColors = getUniqueColors(product.variants)

  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [selectedColor, setSelectedColor] = useState<string | null>(null)

  // Find matching variant
  useEffect(() => {
    if (selectedSize && selectedColor) {
      const variant = product.variants.find(
        (v) => v.size === selectedSize && v.color === selectedColor
      )
      onVariantChange(variant || null)
    } else {
      onVariantChange(null)
    }
  }, [selectedSize, selectedColor, product.variants, onVariantChange])

  // Check if a size is available in any color
  const isSizeAvailable = (size: string) => {
    return product.variants.some((v) => v.size === size && v.isAvailable)
  }

  // Check if a color is available for selected size
  const isColorAvailableForSize = (color: string) => {
    if (!selectedSize) {
      return product.variants.some((v) => v.color === color && v.isAvailable)
    }
    return product.variants.some(
      (v) => v.size === selectedSize && v.color === color && v.isAvailable
    )
  }

  // Get selected variant
  const selectedVariant =
    selectedSize && selectedColor
      ? product.variants.find(
          (v) => v.size === selectedSize && v.color === selectedColor
        )
      : null

  return (
    <div className="space-y-4 md:space-y-6">
      {/* Size Selector */}
      <div>
        <Label className="mb-2 block text-sm font-semibold md:mb-3 md:text-base">
          Select Size
        </Label>
        <div className="flex flex-wrap gap-2">
          {uniqueSizes.map((size) => {
            const available = isSizeAvailable(size)
            const isSelected = selectedSize === size

            return (
              <button
                key={size}
                onClick={() => {
                  setSelectedSize(isSelected ? null : size)
                  if (isSelected) setSelectedColor(null)
                }}
                disabled={!available}
                className={cn(
                  "min-w-[60px] rounded-lg border-2 px-4 py-3 font-medium transition-all touch-manipulation md:py-2",
                  isSelected
                    ? "text-white"
                    : available
                      ? "border-neutral-300 bg-white text-neutral-900 hover:opacity-80 active:bg-neutral-50"
                      : "cursor-not-allowed border-neutral-200 bg-neutral-100 text-neutral-400 line-through"
                )}
                style={isSelected ? { backgroundColor: 'var(--brand-peachy)', borderColor: 'var(--brand-peachy)' } : {}}
              >
                {size}
              </button>
            )
          })}
        </div>
      </div>

      {/* Color Selector */}
      <div>
        <Label className="mb-2 block text-sm font-semibold md:mb-3 md:text-base">
          Select Color
        </Label>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:gap-3 lg:grid-cols-3">
          {uniqueColors.map((color) => {
            const available = isColorAvailableForSize(color.name)
            const isSelected = selectedColor === color.name

            return (
              <button
                key={color.name}
                onClick={() =>
                  setSelectedColor(isSelected ? null : color.name)
                }
                disabled={!available}
                className={cn(
                  "flex items-center gap-3 rounded-lg border-2 p-3 transition-all touch-manipulation md:p-3",
                  isSelected
                    ? "bg-neutral-50"
                    : available
                      ? "border-neutral-300 bg-white hover:opacity-80 active:bg-neutral-50"
                      : "cursor-not-allowed border-neutral-200 bg-neutral-100 opacity-50"
                )}
                style={isSelected ? { borderColor: 'var(--brand-peachy)' } : {}}
              >
                <div
                  className={cn(
                    "h-10 w-10 flex-shrink-0 rounded-full border-2 md:h-8 md:w-8",
                    isSelected ? "" : "border-neutral-300"
                  )}
                  style={{
                    backgroundColor: color.hexCode,
                    borderColor: isSelected ? 'var(--brand-peachy)' : undefined
                  }}
                />
                <span className={cn("text-sm font-medium md:text-sm", !available && "line-through")}>
                  {color.name}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Selected Variant Info */}
      {selectedVariant && (
        <div className="rounded-lg border-2 p-4" style={{ borderColor: 'var(--brand-peachy-light)', backgroundColor: '#FAF5F3' }}>
          <div className="flex items-start justify-between">
            <div>
              <p className="font-semibold" style={{ color: 'var(--brand-charcoal)' }}>
                Selected: {selectedVariant.size} - {selectedVariant.color}
              </p>
              <div className="mt-2 flex items-center gap-2">
                {selectedVariant.isAvailable ? (
                  <>
                    <Package className="h-4 w-4 text-green-600" />
                    <span className="text-sm font-medium text-green-600">
                      {selectedVariant.stock} in stock
                    </span>
                  </>
                ) : (
                  <>
                    <Package className="h-4 w-4 text-red-600" />
                    <span className="text-sm font-medium text-red-600">
                      Out of stock
                    </span>
                  </>
                )}
              </div>
            </div>
            <Badge
              variant={selectedVariant.isAvailable ? "default" : "destructive"}
            >
              {selectedVariant.isAvailable ? "Available" : "Unavailable"}
            </Badge>
          </div>
        </div>
      )}

      {/* Prompt to select */}
      {(!selectedSize || !selectedColor) && (
        <p className="text-sm text-neutral-600">
          Please select both size and color to check availability
        </p>
      )}
    </div>
  )
}
