"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { format } from "date-fns"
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
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { createRentalPeriod } from "@/app/actions/admin"
import type { Product, ProductVariant } from "@/types/product"
import { Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

const rentalFormSchema = z.object({
  productId: z.string().min(1, "Please select a product"),
  variantId: z.string().min(1, "Please select a variant"),
  startDate: z.date({ message: "Start date is required" }),
  endDate: z.date({ message: "End date is required" }),
  renterName: z.string().optional(),
})

type FormData = z.infer<typeof rentalFormSchema>

interface RentalFormProps {
  products: Product[]
  onSuccess?: () => void
}

export default function RentalForm({ products, onSuccess }: RentalFormProps) {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [startDate, setStartDate] = useState<Date>()
  const [endDate, setEndDate] = useState<Date>()
  const [selectedProductId, setSelectedProductId] = useState<string>("")
  const [selectedVariantId, setSelectedVariantId] = useState<string>("")

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(rentalFormSchema),
  })

  const selectedProduct = products.find((p) => p.id === selectedProductId)
  const selectedVariant = selectedProduct?.variants.find((v) => v.id === selectedVariantId)

  const onSubmit = async (data: FormData) => {
    if (!startDate || !endDate) {
      toast.error("Please select both start and end dates")
      return
    }

    if (endDate < startDate) {
      toast.error("End date must be after start date")
      return
    }

    if (!selectedVariantId) {
      toast.error("Please select a variant")
      return
    }

    setIsSubmitting(true)

    try {
      const result = await createRentalPeriod({
        productId: data.productId,
        variantId: selectedVariantId,
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString(),
        renterName: data.renterName,
      })

      if (result.success) {
        toast.success("Rental period created successfully!")
        router.refresh()
        // Reset form
        setSelectedProductId("")
        setSelectedVariantId("")
        setStartDate(undefined)
        setEndDate(undefined)
        if (onSuccess) onSuccess()
      } else {
        toast.error(result.error || "Failed to create rental period")
      }
    } catch (error) {
      toast.error("Failed to create rental period")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Add Rental Period</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Product Selection */}
          <div>
            <Label htmlFor="productId">Product *</Label>
            <Select
              value={selectedProductId}
              onValueChange={(value) => {
                setSelectedProductId(value)
                setSelectedVariantId("") // Reset variant when product changes
                setValue("productId", value)
              }}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select a product" />
              </SelectTrigger>
              <SelectContent>
                {products.map((product) => (
                  <SelectItem key={product.id} value={product.id}>
                    {product.name} - {product.brand}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.productId && (
              <p className="mt-1 text-sm text-red-600">
                {errors.productId.message}
              </p>
            )}
          </div>

          {/* Variant Selection */}
          {selectedProduct && (
            <div>
              <Label htmlFor="variantId">Variant (Size + Color) *</Label>
              <p className="mb-2 text-xs text-neutral-600">
                Select specific size and color combination
              </p>
              <div className="space-y-2">
                {selectedProduct.variants.length > 0 ? (
                  selectedProduct.variants.map((variant) => (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => {
                        setSelectedVariantId(variant.id)
                        setValue("variantId", variant.id)
                      }}
                      className={cn(
                        "flex w-full items-center justify-between rounded-lg border-2 p-3 text-left transition-all",
                        selectedVariantId === variant.id
                          ? "border-neutral-900 bg-neutral-50"
                          : "border-neutral-300 bg-white hover:border-neutral-400"
                      )}
                      style={selectedVariantId === variant.id ? { borderColor: 'var(--brand-peachy)', backgroundColor: '#FAF5F3' } : {}}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="h-8 w-8 flex-shrink-0 rounded-full border-2"
                          style={{
                            backgroundColor: variant.colorHex,
                            borderColor: selectedVariantId === variant.id ? 'var(--brand-peachy)' : '#d4d4d4'
                          }}
                        />
                        <div>
                          <p className="font-medium">
                            {variant.size} - {variant.color}
                          </p>
                          <p className={cn(
                            "text-xs",
                            variant.stock > 0 ? "text-green-600" : "text-red-600"
                          )}>
                            Stock: {variant.stock} {variant.stock === 0 && "(Out of stock)"}
                          </p>
                        </div>
                      </div>
                      {variant.stock === 0 && (
                        <span className="text-xs text-red-600 font-medium">
                          Unavailable
                        </span>
                      )}
                    </button>
                  ))
                ) : (
                  <p className="text-sm text-neutral-600 py-4 text-center">
                    No variants available for this product
                  </p>
                )}
              </div>
              {errors.variantId && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.variantId.message}
                </p>
              )}
            </div>
          )}

          {/* Selected Variant Info */}
          {selectedVariant && selectedProduct && (
            <div className="rounded-lg border p-3" style={{ borderColor: 'var(--brand-peachy-light)', backgroundColor: '#FAF5F3' }}>
              <p className="text-sm font-semibold" style={{ color: 'var(--brand-charcoal)' }}>
                Selected Variant:
              </p>
              <p className="mt-1 text-sm text-neutral-700">
                Size: {selectedVariant.size} • Color: {selectedVariant.color} • Stock: {selectedVariant.stock}
              </p>
              {selectedProduct.rentalPeriods.filter((r) => r.variantId === selectedVariant.id && r.status === "active").length > 0 && (
                <p className="mt-1 text-xs text-amber-600">
                  ⚠️ This variant has {selectedProduct.rentalPeriods.filter((r) => r.variantId === selectedVariant.id && r.status === "active").length} active rental(s)
                </p>
              )}
            </div>
          )}

          {/* Date Selection */}
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <Label>Start Date *</Label>
              <Calendar
                mode="single"
                selected={startDate}
                onSelect={(date) => {
                  setStartDate(date)
                  if (date) setValue("startDate", date)
                }}
                className="rounded-md border"
                disabled={(date) => date < new Date()}
              />
              {errors.startDate && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.startDate.message}
                </p>
              )}
            </div>

            <div>
              <Label>End Date *</Label>
              <Calendar
                mode="single"
                selected={endDate}
                onSelect={(date) => {
                  setEndDate(date)
                  if (date) setValue("endDate", date)
                }}
                className="rounded-md border"
                disabled={(date) => date < new Date()}
              />
              {errors.endDate && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.endDate.message}
                </p>
              )}
            </div>
          </div>

          {startDate && endDate && (
            <div className="rounded-md bg-neutral-50 p-3 text-sm">
              <p>
                <span className="font-medium">Selected Period:</span>{" "}
                {format(startDate, "MMM dd, yyyy")} -{" "}
                {format(endDate, "MMM dd, yyyy")}
              </p>
            </div>
          )}

          {/* Renter Info */}
          <div>
            <Label htmlFor="renterName">Renter Name (Optional)</Label>
            <Input id="renterName" {...register("renterName")} placeholder="Enter renter's name" />
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end gap-4">
        <Button
          type="submit"
          disabled={isSubmitting}
          style={{ backgroundColor: 'var(--brand-peachy)', color: 'white' }}
          className="hover:opacity-90"
        >
          {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Create Rental Period
        </Button>
      </div>
    </form>
  )
}
