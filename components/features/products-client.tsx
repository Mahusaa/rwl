"use client"

import { useState, useMemo, useCallback, useRef, useEffect } from "react"
import { useRouter } from "next/navigation"
import ProductCard from "@/components/features/product-card"
import ProductFilter from "@/components/features/product-filter"
import ProductSort from "@/components/features/product-sort"
import ProductSearch from "@/components/features/product-search"
import type { Product, FilterOptions, SortOption, ProductType, InnerType } from "@/types/product"

interface ProductsClientProps {
  initialProducts: Product[]
  filterOptions: {
    brands: string[]
    colors: Array<{ name: string; hexCode: string }>
    priceRange: { min: number; max: number }
    types: readonly ProductType[]
    innerTypes: readonly InnerType[]
    sizes: string[]
  }
  initialFilters: FilterOptions
}

export default function ProductsClient({
  initialProducts,
  filterOptions,
  initialFilters,
}: ProductsClientProps) {
  const router = useRouter()
  const [filters, setFilters] = useState<FilterOptions>(initialFilters)
  const updateTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (updateTimeoutRef.current) {
        clearTimeout(updateTimeoutRef.current)
      }
    }
  }, [])

  // Client-side filtering and sorting
  const filteredProducts = useMemo(() => {
    let products = [...initialProducts]

    // Search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase()
      products = products.filter(
        (p) =>
          p.name.toLowerCase().includes(searchLower) ||
          p.brand.toLowerCase().includes(searchLower) ||
          p.type.toLowerCase().includes(searchLower)
      )
    }

    // Availability filter
    if (filters.showAvailableOnly) {
      products = products.filter((p) => p.isAvailable)
    }

    // Brand filter
    if (filters.brands?.length) {
      products = products.filter((p) => filters.brands!.includes(p.brand))
    }

    // Type filter
    if (filters.types?.length) {
      products = products.filter((p) => filters.types!.includes(p.type))
    }

    // Inner type filter
    if (filters.inner?.length) {
      products = products.filter((p) => filters.inner!.includes(p.inner))
    }

    // Size filter
    if (filters.sizes?.length) {
      products = products.filter((p) =>
        p.variants.some((variant) => filters.sizes!.includes(variant.size))
      )
    }

    // Color filter
    if (filters.colors?.length) {
      products = products.filter((p) =>
        p.variants.some((variant) => filters.colors!.includes(variant.color))
      )
    }

    // Price range filter
    if (filters.minPrice !== undefined) {
      products = products.filter((p) => p.price >= filters.minPrice!)
    }
    if (filters.maxPrice !== undefined) {
      products = products.filter((p) => p.price <= filters.maxPrice!)
    }

    // Sorting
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

    return products
  }, [initialProducts, filters])

  const updateURL = useCallback((newFilters: FilterOptions) => {
    // Clear any existing timeout
    if (updateTimeoutRef.current) {
      clearTimeout(updateTimeoutRef.current)
    }

    // Debounce URL updates to prevent excessive re-renders
    updateTimeoutRef.current = setTimeout(() => {
      const params = new URLSearchParams()

      if (newFilters.search) params.set("search", newFilters.search)
      if (newFilters.sortBy) params.set("sortBy", newFilters.sortBy)
      if (newFilters.showAvailableOnly) params.set("available", "true")
      if (newFilters.brands?.length) params.set("brands", newFilters.brands.join(","))
      if (newFilters.minPrice) params.set("minPrice", newFilters.minPrice.toString())
      if (newFilters.maxPrice) params.set("maxPrice", newFilters.maxPrice.toString())
      if (newFilters.sizes?.length) params.set("sizes", newFilters.sizes.join(","))
      if (newFilters.colors?.length) params.set("colors", newFilters.colors.join(","))
      if (newFilters.types?.length) params.set("types", newFilters.types.join(","))
      if (newFilters.inner?.length) params.set("inner", newFilters.inner.join(","))

      const url = params.toString() ? `/products?${params.toString()}` : '/products'
      router.replace(url, { scroll: false })
    }, 500) // Wait 500ms before updating URL
  }, [router])

  const handleFilterChange = useCallback((newFilters: FilterOptions) => {
    setFilters(newFilters)
    updateURL(newFilters)
  }, [updateURL])

  const handleSortChange = useCallback((sortBy: SortOption) => {
    setFilters(prev => {
      const newFilters = { ...prev, sortBy }
      updateURL(newFilters)
      return newFilters
    })
  }, [updateURL])

  const handleSearchChange = useCallback((search: string) => {
    setFilters(prev => {
      const newFilters = { ...prev, search }
      updateURL(newFilters)
      return newFilters
    })
  }, [updateURL])

  return (
    <>
      {/* Search and Sort Bar */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <ProductSearch value={filters.search} onChange={handleSearchChange} />
        <div className="flex items-center justify-between gap-3 sm:justify-end">
          <div className="lg:hidden">
            <ProductFilter
              filters={filters}
              onFilterChange={handleFilterChange}
              filterOptions={filterOptions}
            />
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-neutral-600">
              {filteredProducts.length}{" "}
              {filteredProducts.length === 1 ? "product" : "products"}
            </span>
            <ProductSort value={filters.sortBy} onChange={handleSortChange} />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
        {/* Desktop Sidebar Filter */}
        <aside className="hidden h-fit lg:sticky lg:top-20 lg:block">
          <div className="rounded-lg bg-white p-4 shadow-sm">
            <h2 className="mb-4 font-semibold">Filters</h2>
            <ProductFilter
              filters={filters}
              onFilterChange={handleFilterChange}
              filterOptions={filterOptions}
            />
          </div>
        </aside>

        {/* Products Grid */}
        <div>
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="flex min-h-[400px] flex-col items-center justify-center rounded-lg bg-white p-12 text-center">
              <p className="text-lg font-medium text-neutral-900">
                No products found
              </p>
              <p className="mt-2 text-neutral-600">
                Try adjusting your filters or search terms
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
