import { z } from "zod"

// Product validators
export const productTypeSchema = z.enum([
  "Bumil Friendly",
  "Busui Friendly",
  "Cheongsam",
  "Clutch",
  "Kebaya",
  "One Set",
])

export const innerTypeSchema = z.enum(["Accessories", "Hijab", "Non-Hijab"])

export const colorSchema = z.object({
  name: z.string(),
  hexCode: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
})

// Admin: Create product
export const createProductSchema = z.object({
  name: z.string().min(1, "Product name is required"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  brand: z.string().min(1, "Brand is required"),
  price: z.number().positive("Price must be positive"),
  originalPrice: z.number().positive().optional(),
  type: productTypeSchema,
  inner: innerTypeSchema,
  sizes: z.array(z.string()).min(1, "At least one size is required"),
  colors: z.array(colorSchema).min(1, "At least one color is required"),
  images: z.array(z.string()).min(1, "At least one image is required"),
  stock: z.number().int().nonnegative("Stock must be non-negative").default(0),
})

// Admin: Update product
export const updateProductSchema = createProductSchema.partial().extend({
  id: z.string(),
})

// User: Filter products
export const filterOptionsSchema = z.object({
  brands: z.array(z.string()).optional(),
  minPrice: z.number().nonnegative().optional(),
  maxPrice: z.number().positive().optional(),
  sizes: z.array(z.string()).optional(),
  colors: z.array(z.string()).optional(),
  types: z.array(productTypeSchema).optional(),
  inner: z.array(innerTypeSchema).optional(),
  showAvailableOnly: z.boolean().optional(),
  search: z.string().optional(),
  sortBy: z
    .enum(["name-asc", "name-desc", "price-asc", "price-desc", "newest"])
    .optional(),
})

// User: Check availability (read-only)
export const availabilityCheckSchema = z.object({
  productId: z.string(),
  startDate: z.string(),
  endDate: z.string(),
})

// Admin: Create rental period (mark as rented)
export const createRentalPeriodSchema = z.object({
  productId: z.string(),
  startDate: z.string(),
  endDate: z.string(),
  renterId: z.string().optional(),
  renterName: z.string().optional(),
})

// Admin: Update rental period
export const updateRentalPeriodSchema = z.object({
  id: z.string(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  status: z.enum(["active", "completed", "cancelled"]).optional(),
})
