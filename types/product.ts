export type ProductType =
  | "Bumil Friendly"
  | "Busui Friendly"
  | "Cheongsam"
  | "Clutch"
  | "Kebaya"
  | "One Set"

export type InnerType = "Accessories" | "Hijab" | "Non-Hijab"

export type SortOption =
  | "name-asc"
  | "name-desc"
  | "price-asc"
  | "price-desc"
  | "newest"

export interface Color {
  name: string
  hexCode: string
}

// Product Variant - each combination of size + color has its own stock
export interface ProductVariant {
  id: string
  size: string
  color: string
  colorHex: string
  stock: number
  isAvailable: boolean
}

export interface RentalPeriod {
  id: string
  variantId: string // Which size/color variant is rented
  startDate: string // ISO date string
  endDate: string // ISO date string
  renterId?: string
  renterName?: string
  status: "active" | "completed" | "cancelled"
}

export interface Product {
  id: string
  name: string
  description: string
  brand: string
  price: number
  originalPrice?: number // For discount display
  discountPercentage?: number
  images: string[]
  variants: ProductVariant[] // All size/color combinations with individual stock
  type: ProductType
  inner: InnerType
  isAvailable: boolean // At least one variant is available
  totalStock: number // Sum of all variant stocks
  rentalPeriods: RentalPeriod[]
  createdAt: string // ISO date string
}

// Helper to get unique sizes from variants
export function getUniqueSizes(variants: ProductVariant[]): string[] {
  return Array.from(new Set(variants.map((v) => v.size)))
}

// Helper to get unique colors from variants
export function getUniqueColors(variants: ProductVariant[]): Color[] {
  const colorMap = new Map<string, string>()
  variants.forEach((v) => colorMap.set(v.color, v.colorHex))
  return Array.from(colorMap.entries()).map(([name, hexCode]) => ({ name, hexCode }))
}

export interface FilterOptions {
  brands?: string[]
  minPrice?: number
  maxPrice?: number
  sizes?: string[]
  colors?: string[]
  types?: ProductType[]
  inner?: InnerType[]
  showAvailableOnly?: boolean
  search?: string
  sortBy?: SortOption
}

export interface AvailabilityCheck {
  productId: string
  variantId?: string // Optional: Specific size/color variant. If not provided, checks all variants.
  startDate: string
  endDate: string
}

export interface AvailabilityResult {
  available: boolean
  conflictingPeriods?: RentalPeriod[]
  message?: string
  availableVariants?: ProductVariant[] // Other variants that are available
}

// Form input types
export interface CreateProductInput {
  name: string
  description: string
  brand: string
  price: number
  originalPrice?: number
  type: ProductType
  inner: InnerType
  variants: ProductVariant[] // Array of size/color/stock combinations
  images: string[]
}

export interface UpdateProductInput extends Partial<CreateProductInput> {
  id: string
}

export interface CreateRentalPeriodInput {
  productId: string
  variantId: string // Which size/color variant
  startDate: string
  endDate: string
  renterId?: string
  renterName?: string
}
