"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { createProduct, updateProduct } from "@/app/actions/admin"
import type { Product, ProductType, InnerType, ProductVariant } from "@/types/product"
import { Loader2, Plus, X, Trash2, Edit } from "lucide-react"
import { cn } from "@/lib/utils"

const productFormSchema = z.object({
  name: z.string().min(1, "Product name is required"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  brand: z.string().min(1, "Brand is required"),
  price: z.string().regex(/^\d+$/, "Price must be a number"),
  originalPrice: z.string().optional(),
  type: z.string(),
  inner: z.string(),
})

type FormData = z.infer<typeof productFormSchema>

interface ProductFormProps {
  product?: Product
  mode: "create" | "edit"
}

const PRODUCT_TYPES: ProductType[] = [
  "Bumil Friendly",
  "Busui Friendly",
  "Cheongsam",
  "Clutch",
  "Kebaya",
  "One Set",
]

const INNER_TYPES: InnerType[] = ["Accessories", "Hijab", "Non-Hijab"]

const SIZES = ["S", "M", "L", "XL", "One Size"]

export default function ProductForm({ product, mode }: ProductFormProps) {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Variants
  const [variants, setVariants] = useState<ProductVariant[]>(
    product?.variants || []
  )
  const [showVariantForm, setShowVariantForm] = useState(false)
  const [editingVariantIndex, setEditingVariantIndex] = useState<number | null>(null)
  const [variantSize, setVariantSize] = useState<string>("S")
  const [variantColor, setVariantColor] = useState<string>("")
  const [variantColorHex, setVariantColorHex] = useState<string>("#000000")
  const [variantStock, setVariantStock] = useState<string>("0")

  // Images (URLs)
  const [images, setImages] = useState<string[]>(product?.images || [])
  const [imageUrl, setImageUrl] = useState("")

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(productFormSchema),
    defaultValues: {
      name: product?.name || "",
      description: product?.description || "",
      brand: product?.brand || "",
      price: product?.price.toString() || "",
      originalPrice: product?.originalPrice?.toString() || "",
      type: product?.type || "",
      inner: product?.inner || "",
    },
  })

  const selectedType = watch("type")
  const selectedInner = watch("inner")

  const handleAddVariant = () => {
    if (!variantColor.trim()) {
      toast.error("Please enter color name")
      return
    }
    if (parseInt(variantStock) < 0) {
      toast.error("Stock cannot be negative")
      return
    }

    const newVariant: ProductVariant = {
      id: `v${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      size: variantSize,
      color: variantColor.trim(),
      colorHex: variantColorHex,
      stock: parseInt(variantStock),
      isAvailable: parseInt(variantStock) > 0,
    }

    if (editingVariantIndex !== null) {
      // Update existing variant
      const updatedVariants = [...variants]
      updatedVariants[editingVariantIndex] = { ...newVariant, id: variants[editingVariantIndex].id }
      setVariants(updatedVariants)
      setEditingVariantIndex(null)
      toast.success("Variant updated")
    } else {
      // Add new variant
      setVariants([...variants, newVariant])
      toast.success("Variant added")
    }

    // Reset form
    setVariantSize("S")
    setVariantColor("")
    setVariantColorHex("#000000")
    setVariantStock("0")
    setShowVariantForm(false)
  }

  const handleEditVariant = (index: number) => {
    const variant = variants[index]
    setVariantSize(variant.size)
    setVariantColor(variant.color)
    setVariantColorHex(variant.colorHex)
    setVariantStock(variant.stock.toString())
    setEditingVariantIndex(index)
    setShowVariantForm(true)
  }

  const handleDeleteVariant = (index: number) => {
    setVariants(variants.filter((_, i) => i !== index))
    toast.success("Variant deleted")
  }

  const handleCancelVariantEdit = () => {
    setVariantSize("S")
    setVariantColor("")
    setVariantColorHex("#000000")
    setVariantStock("0")
    setEditingVariantIndex(null)
    setShowVariantForm(false)
  }

  const handleAddImage = () => {
    if (!imageUrl) {
      toast.error("Please enter image URL")
      return
    }
    setImages([...images, imageUrl])
    setImageUrl("")
  }

  const handleRemoveImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index))
  }

  const onSubmit = async (data: FormData) => {
    // Validation
    if (variants.length === 0) {
      toast.error("Please add at least one variant (size + color + stock)")
      return
    }
    if (images.length === 0) {
      toast.error("Please add at least one image")
      return
    }

    setIsSubmitting(true)

    try {
      const totalStock = variants.reduce((sum, v) => sum + v.stock, 0)

      const payload = {
        name: data.name,
        description: data.description,
        brand: data.brand,
        price: parseInt(data.price),
        originalPrice: data.originalPrice ? parseInt(data.originalPrice) : undefined,
        type: data.type as ProductType,
        inner: data.inner as InnerType,
        variants,
        images,
        totalStock,
        isAvailable: totalStock > 0,
      }

      let result
      if (mode === "create") {
        result = await createProduct(payload)
      } else {
        result = await updateProduct({ id: product!.id, ...payload })
      }

      if (result.success) {
        toast.success(
          mode === "create"
            ? "Product created successfully!"
            : "Product updated successfully!"
        )
        router.push("/admin/products")
        router.refresh()
      } else {
        toast.error(result.error || "Something went wrong")
      }
    } catch (error) {
      toast.error("Failed to save product")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Basic Info */}
      <Card>
        <CardHeader>
          <CardTitle>Basic Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="name">Product Name *</Label>
            <Input id="name" {...register("name")} />
            {errors.name && (
              <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="description">Description *</Label>
            <textarea
              id="description"
              {...register("description")}
              className="min-h-[100px] w-full rounded-md border border-neutral-300 p-2"
            />
            {errors.description && (
              <p className="mt-1 text-sm text-red-600">
                {errors.description.message}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="brand">Brand *</Label>
            <Input id="brand" {...register("brand")} />
            {errors.brand && (
              <p className="mt-1 text-sm text-red-600">{errors.brand.message}</p>
            )}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <Label htmlFor="type">Type *</Label>
              <Select value={selectedType} onValueChange={(v) => setValue("type", v)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  {PRODUCT_TYPES.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="inner">Inner Type *</Label>
              <Select
                value={selectedInner}
                onValueChange={(v) => setValue("inner", v)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select inner type" />
                </SelectTrigger>
                <SelectContent>
                  {INNER_TYPES.map((inner) => (
                    <SelectItem key={inner} value={inner}>
                      {inner}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Pricing */}
      <Card>
        <CardHeader>
          <CardTitle>Pricing</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <Label htmlFor="price">Rental Price (Rp) *</Label>
              <Input id="price" type="number" {...register("price")} />
              {errors.price && (
                <p className="mt-1 text-sm text-red-600">{errors.price.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="originalPrice">Original Price (Rp)</Label>
              <Input
                id="originalPrice"
                type="number"
                {...register("originalPrice")}
              />
              <p className="mt-1 text-xs text-neutral-600">
                Optional - for showing discounts
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Variants */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Product Variants *</CardTitle>
            <p className="mt-1 text-sm text-neutral-600">
              Each size + color combination with individual stock
            </p>
          </div>
          <Button
            type="button"
            onClick={() => setShowVariantForm(!showVariantForm)}
            variant="outline"
            size="sm"
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Variant
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Variant Form */}
          {showVariantForm && (
            <div className="rounded-lg border-2 p-4" style={{ borderColor: 'var(--brand-peachy-light)', backgroundColor: '#FAF5F3' }}>
              <h4 className="mb-3 font-semibold">
                {editingVariantIndex !== null ? "Edit Variant" : "Add New Variant"}
              </h4>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <Label>Size *</Label>
                  <Select value={variantSize} onValueChange={setVariantSize}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {SIZES.map((size) => (
                        <SelectItem key={size} value={size}>
                          {size}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Color Name *</Label>
                  <Input
                    value={variantColor}
                    onChange={(e) => setVariantColor(e.target.value)}
                    placeholder="e.g., Emerald Green"
                  />
                </div>

                <div>
                  <Label>Color</Label>
                  <Input
                    type="color"
                    value={variantColorHex}
                    onChange={(e) => setVariantColorHex(e.target.value)}
                  />
                </div>

                <div>
                  <Label>Stock *</Label>
                  <Input
                    type="number"
                    value={variantStock}
                    onChange={(e) => setVariantStock(e.target.value)}
                    min="0"
                  />
                </div>
              </div>

              <div className="mt-4 flex gap-2">
                <Button
                  type="button"
                  onClick={handleAddVariant}
                  size="sm"
                  style={{ backgroundColor: 'var(--brand-peachy)', color: 'white' }}
                >
                  {editingVariantIndex !== null ? "Update Variant" : "Add Variant"}
                </Button>
                <Button
                  type="button"
                  onClick={handleCancelVariantEdit}
                  variant="outline"
                  size="sm"
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}

          {/* Variants List */}
          {variants.length > 0 ? (
            <div className="space-y-2">
              <div className="rounded-lg border">
                <div className="grid grid-cols-5 gap-2 bg-neutral-50 p-3 text-sm font-medium">
                  <div>Size</div>
                  <div>Color</div>
                  <div>Color Preview</div>
                  <div>Stock</div>
                  <div className="text-right">Actions</div>
                </div>
                {variants.map((variant, index) => (
                  <div
                    key={variant.id}
                    className="grid grid-cols-5 gap-2 border-t p-3 text-sm"
                  >
                    <div className="font-medium">{variant.size}</div>
                    <div>{variant.color}</div>
                    <div>
                      <div
                        className="h-6 w-6 rounded-full border-2"
                        style={{ backgroundColor: variant.colorHex }}
                      />
                    </div>
                    <div>
                      <span className={cn(
                        "font-medium",
                        variant.stock === 0 ? "text-red-600" : "text-green-600"
                      )}>
                        {variant.stock}
                      </span>
                    </div>
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => handleEditVariant(index)}
                        className="text-blue-600 hover:text-blue-700"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteVariant(index)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-sm text-neutral-600">
                Total Stock: <span className="font-semibold">{variants.reduce((sum, v) => sum + v.stock, 0)}</span>
              </p>
            </div>
          ) : (
            <p className="text-center text-sm text-neutral-600 py-8">
              No variants added yet. Click &quot;Add Variant&quot; to create size + color combinations.
            </p>
          )}
        </CardContent>
      </Card>

      {/* Images */}
      <Card>
        <CardHeader>
          <CardTitle>Images *</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder="Image URL (e.g., /image-hijab-2.jpeg)"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
            />
            <Button type="button" onClick={handleAddImage}>
              <Plus className="h-4 w-4" />
            </Button>
          </div>

          <div className="space-y-2">
            {images.map((image, index) => (
              <div
                key={index}
                className="flex items-center gap-2 rounded-md border border-neutral-300 bg-white px-3 py-2"
              >
                <span className="flex-1 text-sm">{image}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveImage(index)}
                  className="text-red-600 hover:text-red-700"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Submit */}
      <div className="flex justify-end gap-4">
        <Button
          type="button"
          variant="outline"
          onClick={() => router.back()}
          disabled={isSubmitting}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={isSubmitting}
          style={{ backgroundColor: 'var(--brand-peachy)', color: 'white' }}
          className="hover:opacity-90"
        >
          {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {mode === "create" ? "Create Product" : "Update Product"}
        </Button>
      </div>
    </form>
  )
}
