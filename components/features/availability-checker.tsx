"use client"

import { useState } from "react"
import { Calendar } from "@/components/ui/calendar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertCircle, CheckCircle2, Calendar as CalendarIcon } from "lucide-react"
import { format } from "date-fns"
import { checkAvailability } from "@/app/actions/products"
import type { Product, AvailabilityResult } from "@/types/product"

interface AvailabilityCheckerProps {
  product: Product
}

export default function AvailabilityChecker({ product }: AvailabilityCheckerProps) {
  const [startDate, setStartDate] = useState<Date | undefined>()
  const [endDate, setEndDate] = useState<Date | undefined>()
  const [result, setResult] = useState<AvailabilityResult | null>(null)
  const [isChecking, setIsChecking] = useState(false)

  const handleCheck = async () => {
    if (!startDate || !endDate) {
      setResult({
        available: false,
        message: "Please select both start and end dates",
      })
      return
    }

    if (endDate < startDate) {
      setResult({
        available: false,
        message: "End date must be after start date",
      })
      return
    }

    setIsChecking(true)

    try {
      const availabilityResult = await checkAvailability({
        productId: product.id,
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString(),
      })

      setResult(availabilityResult)
    } catch (error) {
      setResult({
        available: false,
        message: "Failed to check availability. Please try again.",
      })
    } finally {
      setIsChecking(false)
    }
  }

  const disabledDates = (date: Date) => {
    // Disable past dates
    if (date < new Date()) {
      return true
    }

    // Disable dates that conflict with rental periods
    return product.rentalPeriods.some((period) => {
      if (period.status !== "active") return false

      const periodStart = new Date(period.startDate)
      const periodEnd = new Date(period.endDate)
      return date >= periodStart && date <= periodEnd
    })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CalendarIcon className="h-5 w-5" />
          Check Availability
        </CardTitle>
        <CardDescription>
          Select your rental dates to check if this item is available
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Date Pickers */}
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium">Start Date</label>
            <Calendar
              mode="single"
              selected={startDate}
              onSelect={setStartDate}
              disabled={disabledDates}
              className="rounded-md border"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium">End Date</label>
            <Calendar
              mode="single"
              selected={endDate}
              onSelect={setEndDate}
              disabled={disabledDates}
              className="rounded-md border"
            />
          </div>
        </div>

        {/* Selected Dates Display */}
        {startDate && endDate && (
          <div className="rounded-md bg-neutral-50 p-3 text-sm">
            <p>
              <span className="font-medium">Selected Period:</span>{" "}
              {format(startDate, "MMM dd, yyyy")} - {format(endDate, "MMM dd, yyyy")}
            </p>
          </div>
        )}

        {/* Check Button */}
        <Button
          onClick={handleCheck}
          disabled={!startDate || !endDate || isChecking}
          className="w-full"
        >
          {isChecking ? "Checking..." : "Check Availability"}
        </Button>

        {/* Result */}
        {result && (
          <div
            className={`flex items-start gap-3 rounded-md p-4 ${
              result.available
                ? "bg-green-50 text-green-900"
                : "bg-red-50 text-red-900"
            }`}
          >
            {result.available ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0" />
            ) : (
              <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0" />
            )}
            <div>
              <p className="font-medium">
                {result.available ? "Available!" : "Not Available"}
              </p>
              <p className="text-sm">{result.message}</p>
              {result.conflictingPeriods && result.conflictingPeriods.length > 0 && (
                <div className="mt-2 space-y-1">
                  <p className="text-sm font-medium">Conflicting rentals:</p>
                  {result.conflictingPeriods.map((period) => (
                    <p key={period.id} className="text-sm">
                      {format(new Date(period.startDate), "MMM dd")} -{" "}
                      {format(new Date(period.endDate), "MMM dd, yyyy")}
                      {period.renterName && ` (${period.renterName})`}
                    </p>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Rental Periods Info */}
        {product.rentalPeriods.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-sm font-medium">Currently Rented Periods:</h4>
            <div className="space-y-1">
              {product.rentalPeriods
                .filter((p) => p.status === "active")
                .map((period) => (
                  <div
                    key={period.id}
                    className="rounded-md bg-neutral-100 p-2 text-sm text-neutral-700"
                  >
                    {format(new Date(period.startDate), "MMM dd")} -{" "}
                    {format(new Date(period.endDate), "MMM dd, yyyy")}
                  </div>
                ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
