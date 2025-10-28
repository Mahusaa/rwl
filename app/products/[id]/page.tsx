import { notFound } from "next/navigation"
import ProductDetailClient from "./product-detail-client"
import { getProductById, getProducts } from "@/app/actions/products"

interface ProductPageProps {
  params: Promise<{ id: string }>
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params
  const product = await getProductById(id)

  if (!product) {
    notFound()
  }

  // Get related products (same type or brand)
  const allProducts = await getProducts({
    types: [product.type],
  })
  const relatedProducts = allProducts
    .filter((p) => p.id !== product.id)
    .slice(0, 4)

  return <ProductDetailClient product={product} relatedProducts={relatedProducts} />
}
