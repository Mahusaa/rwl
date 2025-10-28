"use client"

import { useState, useEffect } from "react"
import { format } from "date-fns"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import RentalForm from "@/components/admin/rental-form"
import { getAllRentalPeriods, updateRentalPeriodStatus } from "@/app/actions/admin"
import { getProducts } from "@/app/actions/products"
import { toast } from "sonner"
import { Plus, Calendar, CheckCircle2, XCircle } from "lucide-react"
import type { Product, RentalPeriod } from "@/types/product"

export default function AdminAvailabilityPage() {
  const [rentalPeriods, setRentalPeriods] = useState<
    Array<RentalPeriod & { productId: string; productName: string }>
  >([])
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)

  const loadData = async () => {
    setIsLoading(true)
    try {
      const [periods, prods] = await Promise.all([
        getAllRentalPeriods(),
        getProducts(),
      ])
      setRentalPeriods(periods)
      setProducts(prods)
    } catch (error) {
      toast.error("Failed to load rental periods")
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  const handleStatusChange = async (
    rentalId: string,
    status: "active" | "completed" | "cancelled"
  ) => {
    const result = await updateRentalPeriodStatus(rentalId, status)
    if (result.success) {
      toast.success("Status updated successfully!")
      loadData()
    } else {
      toast.error(result.error || "Failed to update status")
    }
  }

  const handleSuccess = () => {
    setDialogOpen(false)
    loadData()
  }

  const activeRentals = rentalPeriods.filter((r) => r.status === "active")
  const upcomingRentals = activeRentals.filter(
    (r) => new Date(r.startDate) > new Date()
  )
  const currentRentals = activeRentals.filter(
    (r) =>
      new Date(r.startDate) <= new Date() && new Date(r.endDate) >= new Date()
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900">
            Availability Management
          </h1>
          <p className="mt-2 text-neutral-600">
            Manage rental periods and product availability
          </p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Rental Period
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-3xl">
            <DialogHeader>
              <DialogTitle>Add New Rental Period</DialogTitle>
            </DialogHeader>
            <RentalForm products={products} onSuccess={handleSuccess} />
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Rentals</CardTitle>
            <Calendar className="h-4 w-4 text-neutral-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeRentals.length}</div>
            <p className="text-xs text-neutral-600">Active rental periods</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Current Rentals</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{currentRentals.length}</div>
            <p className="text-xs text-neutral-600">Happening now</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Upcoming Rentals</CardTitle>
            <Calendar className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{upcomingRentals.length}</div>
            <p className="text-xs text-neutral-600">Scheduled ahead</p>
          </CardContent>
        </Card>
      </div>

      {/* Rental Periods Table */}
      <div className="rounded-lg border bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Product</TableHead>
              <TableHead>Renter</TableHead>
              <TableHead>Start Date</TableHead>
              <TableHead>End Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rentalPeriods.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center text-neutral-600">
                  No rental periods found
                </TableCell>
              </TableRow>
            ) : (
              rentalPeriods.map((rental) => (
                <TableRow key={rental.id}>
                  <TableCell className="font-medium">
                    {rental.productName}
                  </TableCell>
                  <TableCell>{rental.renterName || "N/A"}</TableCell>
                  <TableCell>
                    {format(new Date(rental.startDate), "MMM dd, yyyy")}
                  </TableCell>
                  <TableCell>
                    {format(new Date(rental.endDate), "MMM dd, yyyy")}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        rental.status === "active"
                          ? "default"
                          : rental.status === "completed"
                            ? "secondary"
                            : "destructive"
                      }
                    >
                      {rental.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      {rental.status === "active" && (
                        <>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() =>
                              handleStatusChange(rental.id, "completed")
                            }
                          >
                            Complete
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-red-600"
                            onClick={() =>
                              handleStatusChange(rental.id, "cancelled")
                            }
                          >
                            Cancel
                          </Button>
                        </>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
