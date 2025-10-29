"use server"

import { revalidatePath } from "next/cache"
import { mockProducts } from "@/lib/mock-data"
import type { CreateProductInput, UpdateProductInput, CreateRentalPeriodInput, Product, RentalPeriod } from "@/types/product"

/**
 * ADMIN: Create new product
 * In Phase 2: Will insert into database
 */
export async function createProduct(input: CreateProductInput) {
  try {
    // Validate input (in real app, use Zod)
    if (!input.name || !input.brand || input.price <= 0) {
      return { success: false, error: "Invalid product data" }
    }

    // Calculate discount percentage if originalPrice provided
    const discountPercentage = input.originalPrice
      ? Math.round(((input.originalPrice - input.price) / input.originalPrice) * 100)
      : undefined

    // Calculate total stock from all variants
    const totalStock = input.variants.reduce((sum, v) => sum + v.stock, 0)

    // Create new product
    const newProduct: Product = {
      id: `${Date.now()}`, // In Phase 2: Use UUID from database
      name: input.name,
      description: input.description,
      brand: input.brand,
      price: input.price,
      originalPrice: input.originalPrice,
      discountPercentage,
      images: input.images,
      variants: input.variants,
      type: input.type,
      inner: input.inner,
      isAvailable: totalStock > 0,
      totalStock,
      rentalPeriods: [],
      createdAt: new Date().toISOString(),
    }

    // In Phase 2: Insert into database
    // await db.insert(products).values(newProduct)
    mockProducts.push(newProduct)

    // Revalidate pages
    revalidatePath("/products")
    revalidatePath("/admin/products")

    return { success: true, product: newProduct }
  } catch (error) {
    console.error("Error creating product:", error)
    return { success: false, error: "Failed to create product" }
  }
}

/**
 * ADMIN: Update existing product
 * In Phase 2: Will update database
 */
export async function updateProduct(input: UpdateProductInput) {
  try {
    const productIndex = mockProducts.findIndex((p) => p.id === input.id)

    if (productIndex === -1) {
      return { success: false, error: "Product not found" }
    }

    // Update product
    const existingProduct = mockProducts[productIndex]

    // Calculate total stock if variants are provided
    const totalStock = input.variants
      ? input.variants.reduce((sum, v) => sum + v.stock, 0)
      : existingProduct.totalStock

    const updatedProduct: Product = {
      ...existingProduct,
      ...input,
      variants: input.variants || existingProduct.variants,
      totalStock,
      isAvailable: totalStock > 0,
      discountPercentage:
        input.price && input.originalPrice
          ? Math.round(((input.originalPrice - input.price) / input.originalPrice) * 100)
          : existingProduct.discountPercentage,
    }

    // In Phase 2: Update in database
    // await db.update(products).set(updatedProduct).where(eq(products.id, input.id))
    mockProducts[productIndex] = updatedProduct

    // Revalidate pages
    revalidatePath("/products")
    revalidatePath(`/products/${input.id}`)
    revalidatePath("/admin/products")

    return { success: true, product: updatedProduct }
  } catch (error) {
    console.error("Error updating product:", error)
    return { success: false, error: "Failed to update product" }
  }
}

/**
 * ADMIN: Delete product
 * In Phase 2: Will delete from database
 */
export async function deleteProduct(id: string) {
  try {
    const productIndex = mockProducts.findIndex((p) => p.id === id)

    if (productIndex === -1) {
      return { success: false, error: "Product not found" }
    }

    // In Phase 2: Delete from database
    // await db.delete(products).where(eq(products.id, id))
    mockProducts.splice(productIndex, 1)

    // Revalidate pages
    revalidatePath("/products")
    revalidatePath("/admin/products")

    return { success: true }
  } catch (error) {
    console.error("Error deleting product:", error)
    return { success: false, error: "Failed to delete product" }
  }
}

/**
 * ADMIN: Add rental period (mark dates as rented)
 * In Phase 2: Will insert into database
 */
export async function createRentalPeriod(input: CreateRentalPeriodInput) {
  try {
    const product = mockProducts.find((p) => p.id === input.productId)

    if (!product) {
      return { success: false, error: "Product not found" }
    }

    // Check if the variant exists
    const variant = product.variants.find((v) => v.id === input.variantId)
    if (!variant) {
      return { success: false, error: "Variant not found" }
    }

    // Check for conflicts with this specific variant
    const requestStart = new Date(input.startDate)
    const requestEnd = new Date(input.endDate)

    const hasConflict = product.rentalPeriods.some((period) => {
      if (period.variantId !== input.variantId || period.status !== "active") {
        return false
      }

      const periodStart = new Date(period.startDate)
      const periodEnd = new Date(period.endDate)

      return (
        (requestStart >= periodStart && requestStart <= periodEnd) ||
        (requestEnd >= periodStart && requestEnd <= periodEnd) ||
        (requestStart <= periodStart && requestEnd >= periodEnd)
      )
    })

    if (hasConflict) {
      return { success: false, error: "This date range conflicts with existing rental for this variant" }
    }

    // Check if variant has stock
    if (variant.stock <= 0) {
      return { success: false, error: "This variant is out of stock" }
    }

    // Create rental period
    const newRentalPeriod: RentalPeriod = {
      id: `r${Date.now()}`,
      variantId: input.variantId,
      startDate: input.startDate,
      endDate: input.endDate,
      renterId: input.renterId,
      renterName: input.renterName,
      status: "active",
    }

    // In Phase 2: Insert into database
    // await db.insert(rentalPeriods).values(newRentalPeriod)
    product.rentalPeriods.push(newRentalPeriod)

    // Update variant availability (variant becomes unavailable when rented)
    variant.isAvailable = false

    // Update product availability if all variants are unavailable
    product.isAvailable = product.variants.some((v) => v.isAvailable && v.stock > 0)

    // Revalidate pages
    revalidatePath("/products")
    revalidatePath(`/products/${input.productId}`)
    revalidatePath("/admin/availability")

    return { success: true, rentalPeriod: newRentalPeriod }
  } catch (error) {
    console.error("Error creating rental period:", error)
    return { success: false, error: "Failed to create rental period" }
  }
}

/**
 * ADMIN: Update rental period status
 * In Phase 2: Will update database
 */
export async function updateRentalPeriodStatus(
  rentalPeriodId: string,
  status: "active" | "completed" | "cancelled"
) {
  try {
    let updated = false

    for (const product of mockProducts) {
      const rentalPeriod = product.rentalPeriods.find((p) => p.id === rentalPeriodId)

      if (rentalPeriod) {
        rentalPeriod.status = status

        // Update variant availability if rental is completed or cancelled
        if (status === "completed" || status === "cancelled") {
          const variant = product.variants.find((v) => v.id === rentalPeriod.variantId)
          if (variant && variant.stock > 0) {
            // Check if there are any other active rentals for this variant
            const hasActiveRentals = product.rentalPeriods.some(
              (p) => p.variantId === variant.id && p.status === "active" && p.id !== rentalPeriodId
            )
            variant.isAvailable = !hasActiveRentals
          }
        }

        // Update product availability based on variant availability
        product.isAvailable = product.variants.some((v) => v.isAvailable && v.stock > 0)

        updated = true
        break
      }
    }

    if (!updated) {
      return { success: false, error: "Rental period not found" }
    }

    // In Phase 2: Update in database
    // await db.update(rentalPeriods).set({ status }).where(eq(rentalPeriods.id, rentalPeriodId))

    // Revalidate pages
    revalidatePath("/products")
    revalidatePath("/admin/availability")

    return { success: true }
  } catch (error) {
    console.error("Error updating rental period:", error)
    return { success: false, error: "Failed to update rental period" }
  }
}

/**
 * ADMIN: Delete rental period
 * In Phase 2: Will delete from database
 */
export async function deleteRentalPeriod(rentalPeriodId: string) {
  try {
    let deleted = false

    for (const product of mockProducts) {
      const index = product.rentalPeriods.findIndex((p) => p.id === rentalPeriodId)

      if (index !== -1) {
        const rentalPeriod = product.rentalPeriods[index]
        product.rentalPeriods.splice(index, 1)

        // Update variant availability
        const variant = product.variants.find((v) => v.id === rentalPeriod.variantId)
        if (variant && variant.stock > 0) {
          // Check if there are any other active rentals for this variant
          const hasActiveRentals = product.rentalPeriods.some(
            (p) => p.variantId === variant.id && p.status === "active"
          )
          variant.isAvailable = !hasActiveRentals
        }

        // Update product availability based on variant availability
        product.isAvailable = product.variants.some((v) => v.isAvailable && v.stock > 0)

        deleted = true
        break
      }
    }

    if (!deleted) {
      return { success: false, error: "Rental period not found" }
    }

    // In Phase 2: Delete from database
    // await db.delete(rentalPeriods).where(eq(rentalPeriods.id, rentalPeriodId))

    // Revalidate pages
    revalidatePath("/products")
    revalidatePath("/admin/availability")

    return { success: true }
  } catch (error) {
    console.error("Error deleting rental period:", error)
    return { success: false, error: "Failed to delete rental period" }
  }
}

/**
 * ADMIN: Get all rental periods across all products
 * Used by: Admin availability calendar
 */
export async function getAllRentalPeriods() {
  const allPeriods: Array<RentalPeriod & { productId: string; productName: string }> = []

  mockProducts.forEach((product) => {
    product.rentalPeriods.forEach((period) => {
      allPeriods.push({
        ...period,
        productId: product.id,
        productName: product.name,
      })
    })
  })

  return allPeriods.sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime())
}
