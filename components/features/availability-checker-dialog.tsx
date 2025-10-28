"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { format, addDays } from "date-fns"
import { Calendar as CalendarIcon, CheckCircle2, AlertCircle, Package, MessageCircle, Truck } from "lucide-react"
import { checkAvailability } from "@/app/actions/products"
import type { Product, ProductVariant, AvailabilityResult } from "@/types/product"
import { toast } from "sonner"
import { cn } from "@/lib/utils"

interface AvailabilityCheckerDialogProps {
  product: Product
  selectedVariant: ProductVariant | null
}

export default function AvailabilityCheckerDialog({
  product,
  selectedVariant,
}: AvailabilityCheckerDialogProps) {
  const [open, setOpen] = useState(false)
  const [startDate, setStartDate] = useState<Date | undefined>()
  const [rentalDays, setRentalDays] = useState<string>("1")
  const [serviceSender, setServiceSender] = useState<string>("jne")
  const [result, setResult] = useState<AvailabilityResult | null>(null)
  const [isChecking, setIsChecking] = useState(false)

  const rentalDaysOptions = [
    { value: "1", label: "+1 Day", days: 1 },
    { value: "2", label: "+2 Days", days: 2 },
    { value: "3", label: "+3 Days", days: 3 },
    { value: "4", label: "+4 Days", days: 4 },
    { value: "5", label: "+5 Days", days: 5 },
    { value: "6", label: "+6 Days", days: 6 },
    { value: "7", label: "+7 Days", days: 7 },
  ]

  const serviceSenderOptions = [
    { value: "jne", label: "JNE", icon: Truck },
    { value: "jnt", label: "J&T Express", icon: Truck },
    { value: "sicepat", label: "SiCepat", icon: Truck },
    { value: "anteraja", label: "AnterAja", icon: Truck },
    { value: "gosend", label: "GoSend", icon: Truck },
    { value: "grab", label: "GrabExpress", icon: Truck },
  ]

  const handleCheck = async () => {
    if (!selectedVariant) {
      toast.error("Please select a size and color first")
      return
    }

    if (!startDate) {
      toast.error("Please select a start date")
      return
    }

    setIsChecking(true)
    setResult(null)

    try {
      const days = parseInt(rentalDays)
      const endDate = addDays(startDate, days)

      const availabilityResult = await checkAvailability({
        productId: product.id,
        variantId: selectedVariant.id,
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString(),
      })

      setResult(availabilityResult)

      if (availabilityResult.available) {
        toast.success("Great! This item is available for your dates!")
      }
    } catch (error) {
      toast.error("Failed to check availability. Please try again.")
    } finally {
      setIsChecking(false)
    }
  }

  const handleWhatsAppOrder = () => {
    if (!selectedVariant || !startDate) {
      toast.error("Please check availability first")
      return
    }

    const days = parseInt(rentalDays)
    const endDate = addDays(startDate, days)
    const selectedService = serviceSenderOptions.find(s => s.value === serviceSender)

    const message = `Hi! I want to rent:

*Product:* ${product.name}
*Size:* ${selectedVariant.size}
*Color:* ${selectedVariant.color}
*Price:* Rp ${product.price.toLocaleString("id-ID")}
*Rental Period:* ${format(startDate, "dd MMM yyyy")} - ${format(endDate, "dd MMM yyyy")} (${days} day${days > 1 ? 's' : ''})
*Service:* ${selectedService?.label || serviceSender}

Please confirm this order. Thank you!`

    const encodedMessage = encodeURIComponent(message)
    const whatsappNumber = "6281234567890" // Replace with actual business WhatsApp number
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`

    window.open(whatsappURL, "_blank")
  }

  const disabledDates = (date: Date) => {
    // Disable past dates
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    if (date < today) {
      return true
    }

    // If variant selected, disable dates that conflict with rental periods
    if (selectedVariant) {
      return product.rentalPeriods.some((period) => {
        if (period.variantId !== selectedVariant.id || period.status !== "active") {
          return false
        }

        const periodStart = new Date(period.startDate)
        const periodEnd = new Date(period.endDate)
        return date >= periodStart && date <= periodEnd
      })
    }

    return false
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          size="lg"
          className="w-full hover:opacity-90"
          style={{ backgroundColor: 'var(--brand-peachy)', color: 'white' }}
          disabled={!selectedVariant}
        >
          <CalendarIcon className="mr-2 h-5 w-5" />
          Check Availability
        </Button>
      </DialogTrigger>

      <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Check Availability & Rent</DialogTitle>
          <DialogDescription>
            Select your rental date and duration to check availability
          </DialogDescription>
        </DialogHeader>

        {/* Selected Variant Info */}
        {selectedVariant && (
          <div className="rounded-lg border p-4" style={{ borderColor: 'var(--brand-peachy-light)', backgroundColor: '#FAF5F3' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold" style={{ color: 'var(--brand-charcoal)' }}>
                  {product.name}
                </p>
                <p className="mt-1 text-sm text-neutral-700">
                  Size: {selectedVariant.size} • Color: {selectedVariant.color}
                </p>
              </div>
              <div
                className="h-12 w-12 rounded-full border-2"
                style={{ backgroundColor: selectedVariant.colorHex, borderColor: 'var(--brand-peachy)' }}
              />
            </div>
          </div>
        )}

        {/* Date and Duration Selection */}
        <div className="space-y-6">
          {/* Start Date */}
          <div>
            <Label className="mb-2 block text-base font-semibold">
              Select Start Date
            </Label>
            <div className="flex justify-center">
              <Calendar
                mode="single"
                selected={startDate}
                onSelect={setStartDate}
                disabled={disabledDates}
                className="rounded-md border"
              />
            </div>
          </div>

          {/* Rental Duration */}
          <div>
            <Label className="mb-3 block text-base font-semibold">
              Rental Duration
            </Label>
            <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
              {rentalDaysOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => setRentalDays(option.value)}
                  className={cn(
                    "rounded-lg border-2 py-3 text-sm font-medium transition-all",
                    rentalDays === option.value
                      ? "text-white"
                      : "border-neutral-300 bg-white text-neutral-900 hover:opacity-80"
                  )}
                  style={rentalDays === option.value ? { backgroundColor: 'var(--brand-peachy)', borderColor: 'var(--brand-peachy)' } : {}}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Selected Period Display */}
          {startDate && (
            <div className="rounded-lg p-4" style={{ backgroundColor: '#FAF5F3' }}>
              <p className="text-sm font-semibold" style={{ color: 'var(--brand-charcoal)' }}>
                Rental Period:
              </p>
              <p className="mt-1 text-lg font-bold" style={{ color: 'var(--brand-charcoal)' }}>
                {format(startDate, "dd MMM yyyy")} - {format(addDays(startDate, parseInt(rentalDays)), "dd MMM yyyy")}
              </p>
              <p className="mt-1 text-sm text-neutral-700">
                {rentalDays} day{parseInt(rentalDays) > 1 ? 's' : ''} rental
              </p>
            </div>
          )}

          {/* Service/Sender Selection */}
          <div>
            <Label className="mb-3 block text-base font-semibold">
              Choose Service/Sender
            </Label>
            <RadioGroup value={serviceSender} onValueChange={setServiceSender} className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {serviceSenderOptions.map((service) => {
                const Icon = service.icon
                return (
                  <label
                    key={service.value}
                    className={cn(
                      "flex cursor-pointer items-center gap-3 rounded-lg border-2 p-3 transition-all",
                      serviceSender === service.value
                        ? "bg-neutral-50"
                        : "border-neutral-300 bg-white hover:opacity-80"
                    )}
                    style={serviceSender === service.value ? { borderColor: 'var(--brand-peachy)' } : {}}
                  >
                    <RadioGroupItem value={service.value} className="sr-only" />
                    <Icon className="h-5 w-5 flex-shrink-0 text-neutral-700" />
                    <span className="text-sm font-medium">{service.label}</span>
                  </label>
                )
              })}
            </RadioGroup>
          </div>

          {/* Check Button */}
          <Button
            onClick={handleCheck}
            disabled={!startDate || isChecking || !selectedVariant}
            className="w-full hover:opacity-90"
            style={{ backgroundColor: 'var(--brand-peachy)', color: 'white' }}
            size="lg"
          >
            {isChecking ? "Checking..." : "Check Availability"}
          </Button>
        </div>

        {/* Result */}
        {result && (
          <div className="space-y-4">
            <div
              className={`flex items-start gap-3 rounded-lg p-4 ${
                result.available
                  ? "border-2 border-green-200 bg-green-50"
                  : "border-2 border-red-200 bg-red-50"
              }`}
            >
              {result.available ? (
                <CheckCircle2 className="mt-0.5 h-6 w-6 flex-shrink-0 text-green-600" />
              ) : (
                <AlertCircle className="mt-0.5 h-6 w-6 flex-shrink-0 text-red-600" />
              )}
              <div className="flex-1">
                <p
                  className={`text-lg font-semibold ${
                    result.available ? "text-green-900" : "text-red-900"
                  }`}
                >
                  {result.available ? "Available!" : "Not Available"}
                </p>
                <p
                  className={`mt-1 ${
                    result.available ? "text-green-700" : "text-red-700"
                  }`}
                >
                  {result.message}
                </p>

                {/* Conflicting Periods */}
                {result.conflictingPeriods && result.conflictingPeriods.length > 0 && (
                  <div className="mt-3 space-y-2">
                    <p className="text-sm font-medium text-red-800">
                      Already rented:
                    </p>
                    {result.conflictingPeriods.map((period) => (
                      <div
                        key={period.id}
                        className="rounded bg-white p-2 text-sm"
                      >
                        {format(new Date(period.startDate), "MMM dd")} -{" "}
                        {format(new Date(period.endDate), "MMM dd, yyyy")}
                        {period.renterName && ` (${period.renterName})`}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* WhatsApp Order Button - Show only if available */}
            {result.available && (
              <Button
                onClick={handleWhatsAppOrder}
                className="w-full bg-green-600 hover:bg-green-700"
                size="lg"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Order via WhatsApp
              </Button>
            )}

            {/* Alternative Variants */}
            {!result.available &&
              result.availableVariants &&
              result.availableVariants.length > 0 && (
                <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
                  <div className="mb-3 flex items-center gap-2">
                    <Package className="h-5 w-5 text-blue-600" />
                    <p className="font-semibold text-blue-900">
                      Alternative Options Available
                    </p>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {result.availableVariants.map((variant) => (
                      <div
                        key={variant.id}
                        className="flex items-center gap-3 rounded-md border border-blue-200 bg-white p-3"
                      >
                        <div
                          className="h-8 w-8 flex-shrink-0 rounded-full border-2 border-blue-600"
                          style={{ backgroundColor: variant.colorHex }}
                        />
                        <div className="flex-1">
                          <p className="text-sm font-medium text-neutral-900">
                            {variant.size} - {variant.color}
                          </p>
                          <p className="text-xs text-neutral-600">
                            {variant.stock} in stock
                          </p>
                        </div>
                        <Badge variant="secondary">Available</Badge>
                      </div>
                    ))}
                  </div>
                </div>
              )}
          </div>
        )}

        {/* Current Rentals Info */}
        {selectedVariant &&
          product.rentalPeriods.filter(
            (p) => p.variantId === selectedVariant.id && p.status === "active"
          ).length > 0 && (
            <div className="rounded-lg border border-neutral-200 bg-neutral-50 p-4">
              <p className="mb-2 text-sm font-semibold text-neutral-900">
                Current Rental Periods:
              </p>
              <div className="space-y-2">
                {product.rentalPeriods
                  .filter(
                    (p) =>
                      p.variantId === selectedVariant.id && p.status === "active"
                  )
                  .map((period) => (
                    <div
                      key={period.id}
                      className="rounded bg-white p-2 text-sm text-neutral-700"
                    >
                      {format(new Date(period.startDate), "MMM dd")} -{" "}
                      {format(new Date(period.endDate), "MMM dd, yyyy")}
                    </div>
                  ))}
              </div>
            </div>
          )}
      </DialogContent>
    </Dialog>
  )
}
