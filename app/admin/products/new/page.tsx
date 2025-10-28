import ProductForm from "@/components/admin/product-form"

export default function NewProductPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-neutral-900">Add New Product</h1>
        <p className="mt-2 text-neutral-600">
          Create a new product for your rental catalog
        </p>
      </div>

      <ProductForm mode="create" />
    </div>
  )
}
