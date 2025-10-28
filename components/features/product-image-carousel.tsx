"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface ProductImageCarouselProps {
  images: string[]
  productName: string
  hasDiscount?: boolean
  discountPercentage?: number
}

export default function ProductImageCarousel({
  images,
  productName,
  hasDiscount,
  discountPercentage,
}: ProductImageCarouselProps) {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [thumbnailStartIndex, setThumbnailStartIndex] = useState(0)
  const THUMBNAILS_TO_SHOW = 4

  // Update thumbnail window when selected index changes
  useEffect(() => {
    // Calculate which thumbnail window should be shown
    const windowIndex = Math.floor(selectedIndex / THUMBNAILS_TO_SHOW)
    const newStartIndex = windowIndex * THUMBNAILS_TO_SHOW
    setThumbnailStartIndex(newStartIndex)
  }, [selectedIndex])

  const handlePrevious = () => {
    setSelectedIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setSelectedIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))
  }

  const handleThumbnailClick = (index: number) => {
    setSelectedIndex(index)
  }

  // Get current thumbnails to display
  const visibleThumbnails = images.slice(
    thumbnailStartIndex,
    thumbnailStartIndex + THUMBNAILS_TO_SHOW
  )

  // Calculate actual indices for thumbnails
  const thumbnailIndices = Array.from(
    { length: visibleThumbnails.length },
    (_, i) => thumbnailStartIndex + i
  )

  return (
    <div className="space-y-4">
      {/* Main Image */}
      <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-neutral-100">
        <Image
          src={images[selectedIndex]}
          alt={`${productName} ${selectedIndex + 1}`}
          fill
          className="object-cover transition-opacity duration-300"
          priority
        />

        {/* Discount Badge */}
        {hasDiscount && discountPercentage && (
          <Badge className="absolute left-4 top-4 text-lg" style={{ backgroundColor: 'var(--brand-peachy)', color: 'white' }}>
            {discountPercentage}% OFF
          </Badge>
        )}

        {/* Navigation Arrows */}
        {images.length > 1 && (
          <>
            <Button
              variant="secondary"
              size="icon"
              className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full shadow-lg"
              onClick={handlePrevious}
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <Button
              variant="secondary"
              size="icon"
              className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full shadow-lg"
              onClick={handleNext}
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </>
        )}

        {/* Image Counter */}
        {images.length > 1 && (
          <div className="absolute bottom-4 right-4 rounded-full bg-black/60 px-3 py-1 text-sm text-white">
            {selectedIndex + 1} / {images.length}
          </div>
        )}
      </div>

      {/* Thumbnail Grid - Shows current window of 4 images */}
      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-3 md:gap-4">
          {visibleThumbnails.map((image, i) => {
            const actualIndex = thumbnailIndices[i]
            return (
              <button
                key={actualIndex}
                onClick={() => handleThumbnailClick(actualIndex)}
                className={cn(
                  "relative aspect-square overflow-hidden rounded-lg bg-neutral-100 transition-all ring-offset-2",
                  actualIndex === selectedIndex
                    ? "ring-2 opacity-100"
                    : "opacity-60 hover:opacity-100"
                )}
                style={actualIndex === selectedIndex ? { '--tw-ring-color': 'var(--brand-peachy)' } as React.CSSProperties : {}}
              >
                <Image
                  src={image}
                  alt={`${productName} thumbnail ${actualIndex + 1}`}
                  fill
                  className="object-cover"
                />
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
