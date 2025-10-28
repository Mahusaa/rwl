"use client"

import { useState, useTransition } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import ProductCard from "@/components/features/product-card"
import ProductFilter from "@/components/features/product-filter"
import ProductSort from "@/components/features/product-sort"
import ProductSearch from "@/components/features/product-search"
import type { Product, FilterOptions, SortOption } from "@/types/product"

interface ProductsClientProps {
  initialProducts: Product[]
  filterOptions: any
}

export default function ProductsClient({
  initialProducts,
  filterOptions,
}: ProductsClientProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [isPending, startTransition] = useTransition()

  const [filters, setFilters] = useState<FilterOptions>({
    search: searchParams.get("search") || undefined,
    sortBy: (searchParams.get("sortBy") as SortOption) || undefined,
    showAvailableOnly: searchParams.get("available") === "true",
  })

  const updateURL = (newFilters: FilterOptions) => {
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

    startTransition(() => {
      router.push(`/products?${params.toString()}`, { scroll: false })
    })
  }

  const handleFilterChange = (newFilters: FilterOptions) => {
    setFilters(newFilters)
    updateURL(newFilters)
  }

  const handleSortChange = (sortBy: SortOption) => {
    const newFilters = { ...filters, sortBy }
    setFilters(newFilters)
    updateURL(newFilters)
  }

  const handleSearchChange = (search: string) => {
    const newFilters = { ...filters, search }
    setFilters(newFilters)
    updateURL(newFilters)
  }

  return (
    <>
      {/* Search and Sort Bar */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <ProductSearch value={filters.search} onChange={handleSearchChange} />
        <div className="flex items-center gap-4">
          <span className="text-sm text-neutral-600">
            {initialProducts.length}{" "}
            {initialProducts.length === 1 ? "product" : "products"}
          </span>
          <ProductSort value={filters.sortBy} onChange={handleSortChange} />
        </div>
      </div>

      {/* Main Content */}
      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
        {/* Sidebar Filter */}
        <aside className="h-fit lg:sticky lg:top-20">
          <div className="rounded-lg bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-semibold">Filters</h2>
            <ProductFilter
              filters={filters}
              onFilterChange={handleFilterChange}
              filterOptions={filterOptions}
            />
          </div>
        </aside>

        {/* Products Grid */}
        <div>
          {initialProducts.length > 0 ? (
            <div
              className={`grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3 ${isPending ? "opacity-50" : ""}`}
            >
              {initialProducts.map((product) => (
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
