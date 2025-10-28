import { notFound } from "next/navigation"
import ProductForm from "@/components/admin/product-form"
import { getProductById } from "@/app/actions/products"

interface EditProductPageProps {
  params: Promise<{ id: string }>
}

export default async function EditProductPage({ params }: EditProductPageProps) {
  const { id } = await params
  const product = await getProductById(id)

  if (!product) {
    notFound()
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-neutral-900">Edit Product</h1>
        <p className="mt-2 text-neutral-600">Update product information</p>
      </div>

      <ProductForm product={product} mode="edit" />
    </div>
  )
}
