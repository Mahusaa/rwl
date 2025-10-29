import ProductsClient from "@/components/features/products-client"
import { getProducts, getFilterOptions } from "@/app/actions/products"
import type { FilterOptions, ProductType, InnerType, SortOption } from "@/types/product"

interface ProductsPageProps {
  searchParams: Promise<{
    search?: string
    sortBy?: string
    available?: string
    brands?: string
    minPrice?: string
    maxPrice?: string
    sizes?: string
    colors?: string
    types?: string
    inner?: string
  }>
}

export default async function ProductsPage(props: ProductsPageProps) {
  const params = await props.searchParams

  // Parse filters from URL
  const filters: FilterOptions = {
    search: params.search,
    sortBy: params.sortBy as SortOption,
    showAvailableOnly: params.available === "true",
    brands: params.brands?.split(","),
    minPrice: params.minPrice ? parseInt(params.minPrice) : undefined,
    maxPrice: params.maxPrice ? parseInt(params.maxPrice) : undefined,
    sizes: params.sizes?.split(","),
    colors: params.colors?.split(","),
    types: params.types?.split(",") as ProductType[],
    inner: params.inner?.split(",") as InnerType[],
  }

  // Fetch all products once
  const [allProducts, filterOptions] = await Promise.all([
    getProducts({}), // Get all products
    getFilterOptions(),
  ])

  return (
    <div className="bg-neutral-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold text-neutral-900 md:text-4xl">Shop Collection</h1>
          <p className="mt-2 text-neutral-600">
            Browse our carefully curated collection of hijab and modest fashion
          </p>
        </div>

        <ProductsClient
          initialProducts={allProducts}
          filterOptions={filterOptions}
          initialFilters={filters}
        />
      </div>
    </div>
  )
}
