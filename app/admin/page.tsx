import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { getProducts } from "@/app/actions/products"
import { Package, Calendar, TrendingUp, DollarSign } from "lucide-react"

export default async function AdminDashboard() {
  const products = await getProducts()

  // Calculate stats
  const totalProducts = products.length
  const availableProducts = products.filter((p) => p.isAvailable).length
  const totalRentals = products.reduce(
    (sum, p) => sum + p.rentalPeriods.filter((r) => r.status === "active").length,
    0
  )
  const averagePrice = Math.round(
    products.reduce((sum, p) => sum + p.price, 0) / products.length
  )

  // Recent products
  const recentProducts = products
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5)

  // Active rentals
  const activeRentals = products
    .flatMap((p) =>
      p.rentalPeriods
        .filter((r) => r.status === "active")
        .map((r) => ({ ...r, productName: p.name }))
    )
    .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime())
    .slice(0, 5)

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-neutral-900">Dashboard</h1>
        <p className="mt-2 text-neutral-600">
          Overview of your rental business
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Products</CardTitle>
            <Package className="h-4 w-4 text-neutral-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalProducts}</div>
            <p className="text-xs text-neutral-600">
              {availableProducts} available
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Active Rentals</CardTitle>
            <Calendar className="h-4 w-4 text-neutral-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalRentals}</div>
            <p className="text-xs text-neutral-600">Currently rented out</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Average Price</CardTitle>
            <DollarSign className="h-4 w-4 text-neutral-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              Rp {averagePrice.toLocaleString("id-ID")}
            </div>
            <p className="text-xs text-neutral-600">Per rental</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Value</CardTitle>
            <TrendingUp className="h-4 w-4 text-neutral-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              Rp{" "}
              {products
                .reduce((sum, p) => sum + p.price * p.totalStock, 0)
                .toLocaleString("id-ID")}
            </div>
            <p className="text-xs text-neutral-600">Inventory value</p>
          </CardContent>
        </Card>
      </div>

      {/* Two Columns */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Products */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Products</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between border-b pb-3 last:border-0 last:pb-0"
                >
                  <div>
                    <p className="font-medium">{product.name}</p>
                    <p className="text-sm text-neutral-600">{product.brand}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">
                      Rp {product.price.toLocaleString("id-ID")}
                    </p>
                    <p
                      className={`text-sm ${
                        product.isAvailable ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {product.isAvailable ? "Available" : "Rented"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Active Rentals */}
        <Card>
          <CardHeader>
            <CardTitle>Active Rentals</CardTitle>
          </CardHeader>
          <CardContent>
            {activeRentals.length > 0 ? (
              <div className="space-y-4">
                {activeRentals.map((rental) => (
                  <div
                    key={rental.id}
                    className="flex items-center justify-between border-b pb-3 last:border-0 last:pb-0"
                  >
                    <div>
                      <p className="font-medium">{rental.productName}</p>
                      <p className="text-sm text-neutral-600">
                        {rental.renterName || "Unknown"}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">
                        {new Date(rental.startDate).toLocaleDateString("id-ID")}
                      </p>
                      <p className="text-xs text-neutral-600">
                        to {new Date(rental.endDate).toLocaleDateString("id-ID")}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-neutral-600">No active rentals</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
