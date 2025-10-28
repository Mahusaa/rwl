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
      sizes: input.sizes.map((name) => ({ name, available: true })),
      colors: input.colors,
      type: input.type,
      inner: input.inner,
      isAvailable: true,
      stock: input.stock,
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
    const updatedProduct: Product = {
      ...existingProduct,
      ...input,
      sizes: input.sizes
        ? input.sizes.map((name) => ({ name, available: true }))
        : existingProduct.sizes,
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

    // Check for conflicts
    const requestStart = new Date(input.startDate)
    const requestEnd = new Date(input.endDate)

    const hasConflict = product.rentalPeriods.some((period) => {
      const periodStart = new Date(period.startDate)
      const periodEnd = new Date(period.endDate)

      return (
        period.status === "active" &&
        ((requestStart >= periodStart && requestStart <= periodEnd) ||
          (requestEnd >= periodStart && requestEnd <= periodEnd) ||
          (requestStart <= periodStart && requestEnd >= periodEnd))
      )
    })

    if (hasConflict) {
      return { success: false, error: "This date range conflicts with existing rental" }
    }

    // Create rental period
    const newRentalPeriod: RentalPeriod = {
      id: `r${Date.now()}`,
      startDate: input.startDate,
      endDate: input.endDate,
      renterId: input.renterId,
      renterName: input.renterName,
      status: "active",
    }

    // In Phase 2: Insert into database
    // await db.insert(rentalPeriods).values(newRentalPeriod)
    product.rentalPeriods.push(newRentalPeriod)

    // Update product availability if all stock is rented
    if (product.rentalPeriods.filter((p) => p.status === "active").length >= product.stock) {
      product.isAvailable = false
    }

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

        // Update product availability
        const activeRentals = product.rentalPeriods.filter((p) => p.status === "active").length
        product.isAvailable = activeRentals < product.stock && product.stock > 0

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
        product.rentalPeriods.splice(index, 1)

        // Update product availability
        const activeRentals = product.rentalPeriods.filter((p) => p.status === "active").length
        product.isAvailable = activeRentals < product.stock && product.stock > 0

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
