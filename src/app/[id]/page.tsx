import { Suspense } from "react"
import { notFound } from "next/navigation"
import { getProductDetails } from "@/src/api/product.api"
import ProductDetailsView from "@/src/components/mycomponents/ProductDetailsView"

async function ProductDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  let product

  try {
    const response = await getProductDetails(id)
    product = response.data
  } catch {
    notFound()
  }

  return <ProductDetailsView product={product} />
}

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<main className="mx-auto min-h-[55vh] max-w-[1700px] px-5 py-10"><div className="h-[560px] animate-pulse rounded-3xl bg-slate-100" /></main>}>
      <ProductDetails params={params} />
    </Suspense>
  )
}
