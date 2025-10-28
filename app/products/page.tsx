import { Suspense } from "react"
import { Skeleton } from "@/components/ui/skeleton"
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

function ProductsLoading() {
  return (
    <div className="bg-neutral-50 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-neutral-900">Shop Collection</h1>
          <p className="mt-2 text-neutral-600">
            Browse our carefully curated collection of hijab and modest fashion
          </p>
        </div>

        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Skeleton className="h-10 w-80" />
          <Skeleton className="h-10 w-[180px]" />
        </div>

        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          <aside>
            <div className="rounded-lg bg-white p-6">
              <Skeleton className="mb-4 h-6 w-32" />
              <div className="space-y-4">
                <Skeleton className="h-20 w-full" />
                <Skeleton className="h-32 w-full" />
                <Skeleton className="h-48 w-full" />
              </div>
            </div>
          </aside>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="aspect-[3/4] w-full" />
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

async function ProductsContent({ searchParams }: ProductsPageProps) {
  const params = await searchParams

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

  // Fetch data on server
  const [products, filterOptions] = await Promise.all([
    getProducts(filters),
    getFilterOptions(),
  ])

  return (
    <ProductsClient initialProducts={products} filterOptions={filterOptions} />
  )
}

export default function ProductsPage(props: ProductsPageProps) {
  return (
    <div className="bg-neutral-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-neutral-900">Shop Collection</h1>
          <p className="mt-2 text-neutral-600">
            Browse our carefully curated collection of hijab and modest fashion
          </p>
        </div>

        <Suspense fallback={<ProductsLoading />}>
          <ProductsContent searchParams={props.searchParams} />
        </Suspense>
      </div>
    </div>
  )
}
