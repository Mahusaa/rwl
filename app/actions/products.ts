"use server"

import { mockProducts, getUniqueBrands, getUniqueColors, getPriceRange } from "@/lib/mock-data"
import type { Product, FilterOptions, AvailabilityCheck, AvailabilityResult } from "@/types/product"

/**
 * Get all products with optional filtering and sorting
 * Used by: Public product listing page
 */
export async function getProducts(filters?: FilterOptions): Promise<Product[]> {
  let products = [...mockProducts]

  // Apply filters
  if (filters) {
    // Filter by brands
    if (filters.brands && filters.brands.length > 0) {
      products = products.filter((p) => filters.brands?.includes(p.brand))
    }

    // Filter by price range
    if (filters.minPrice !== undefined) {
      products = products.filter((p) => p.price >= filters.minPrice!)
    }
    if (filters.maxPrice !== undefined) {
      products = products.filter((p) => p.price <= filters.maxPrice!)
    }

    // Filter by sizes
    if (filters.sizes && filters.sizes.length > 0) {
      products = products.filter((p) =>
        p.variants.some((variant) => filters.sizes?.includes(variant.size))
      )
    }

    // Filter by colors
    if (filters.colors && filters.colors.length > 0) {
      products = products.filter((p) =>
        p.variants.some((variant) => filters.colors?.includes(variant.color))
      )
    }

    // Filter by product types
    if (filters.types && filters.types.length > 0) {
      products = products.filter((p) => filters.types?.includes(p.type))
    }

    // Filter by inner type
    if (filters.inner && filters.inner.length > 0) {
      products = products.filter((p) => filters.inner?.includes(p.inner))
    }

    // Filter by availability
    if (filters.showAvailableOnly) {
      products = products.filter((p) => p.isAvailable)
    }

    // Filter by search query
    if (filters.search) {
      const query = filters.search.toLowerCase()
      products = products.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.brand.toLowerCase().includes(query)
      )
    }

    // Apply sorting
    if (filters.sortBy) {
      switch (filters.sortBy) {
        case "name-asc":
          products.sort((a, b) => a.name.localeCompare(b.name))
          break
        case "name-desc":
          products.sort((a, b) => b.name.localeCompare(a.name))
          break
        case "price-asc":
          products.sort((a, b) => a.price - b.price)
          break
        case "price-desc":
          products.sort((a, b) => b.price - a.price)
          break
        case "newest":
          products.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
          break
      }
    }
  }

  return products
}

/**
 * Get single product by ID
 * Used by: Product detail page
 */
export async function getProductById(id: string): Promise<Product | null> {
  const product = mockProducts.find((p) => p.id === id)
  return product || null
}

/**
 * Check if specific variant is available for given date range
 * Used by: Users checking availability before renting
 */
export async function checkAvailability(
  check: AvailabilityCheck
): Promise<AvailabilityResult> {
  const product = mockProducts.find((p) => p.id === check.productId)

  if (!product) {
    return {
      available: false,
      message: "Product not found",
    }
  }

  // Find the specific variant
  const variant = product.variants.find((v) => v.id === check.variantId)

  if (!variant) {
    return {
      available: false,
      message: "Size/color variant not found",
    }
  }

  if (!variant.isAvailable || variant.stock === 0) {
    // Find other available variants
    const availableVariants = product.variants.filter((v) => v.isAvailable && v.stock > 0)

    return {
      available: false,
      message: `This ${variant.size} in ${variant.color} is currently out of stock`,
      availableVariants,
    }
  }

  const requestStart = new Date(check.startDate)
  const requestEnd = new Date(check.endDate)

  // Check for conflicts with existing rental periods for this specific variant
  const conflicts = product.rentalPeriods.filter((period) => {
    if (period.variantId !== check.variantId || period.status !== "active") {
      return false
    }

    const periodStart = new Date(period.startDate)
    const periodEnd = new Date(period.endDate)

    // Check if dates overlap
    return (
      (requestStart >= periodStart && requestStart <= periodEnd) ||
      (requestEnd >= periodStart && requestEnd <= periodEnd) ||
      (requestStart <= periodStart && requestEnd >= periodEnd)
    )
  })

  if (conflicts.length > 0) {
    // Find other available variants
    const availableVariants = product.variants.filter((v) => {
      if (!v.isAvailable || v.stock === 0) return false

      // Check if this variant has conflicts
      const variantConflicts = product.rentalPeriods.filter((period) => {
        if (period.variantId !== v.id || period.status !== "active") return false

        const periodStart = new Date(period.startDate)
        const periodEnd = new Date(period.endDate)

        return (
          (requestStart >= periodStart && requestStart <= periodEnd) ||
          (requestEnd >= periodStart && requestEnd <= periodEnd) ||
          (requestStart <= periodStart && requestEnd >= periodEnd)
        )
      })

      return variantConflicts.length === 0
    })

    return {
      available: false,
      conflictingPeriods: conflicts,
      message: `This ${variant.size} in ${variant.color} is already rented during this period`,
      availableVariants,
    }
  }

  return {
    available: true,
    message: `${variant.size} in ${variant.color} is available for your selected dates!`,
  }
}

/**
 * Get filter options (brands, colors, price range)
 * Used by: Filter sidebar
 */
export async function getFilterOptions() {
  return {
    brands: getUniqueBrands(),
    colors: getUniqueColors(),
    priceRange: getPriceRange(),
    types: [
      "Bumil Friendly",
      "Busui Friendly",
      "Cheongsam",
      "Clutch",
      "Kebaya",
      "One Set",
    ] as const,
    innerTypes: ["Accessories", "Hijab", "Non-Hijab"] as const,
    sizes: ["S", "M", "L", "XL", "One Size"],
  }
}
