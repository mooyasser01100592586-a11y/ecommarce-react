import ProductCard from "@/src/components/mycomponents/ProductCard"
import { searchProducts } from "@/src/api/product.api"
import type { GetAllProductsResponse } from "@/src/types/product.type"
import Breadcrumbs from "@/src/components/mycomponents/Breadcrumbs"

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>
}) {
  const params = await searchParams
  const keyword = (Array.isArray(params.q) ? params.q[0] : params.q)?.trim() ?? ""

  if (!keyword) {
    return (
      <main className="mx-auto max-w-6xl px-5 py-12">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Search" }]} />
        <h1 className="text-2xl font-semibold">Search products</h1>
        <p className="mt-2 text-muted-foreground">Enter a product, category, or brand in the search bar.</p>
      </main>
    )
  }

  let result: GetAllProductsResponse | null = null
  try {
    result = await searchProducts(keyword)
  } catch {
    result = null
  }

  if (!result) {
    return (
      <main className="mx-auto max-w-6xl px-5 py-12">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Search Results" }]} />
        <h1 className="text-2xl font-semibold">Search results</h1>
        <p role="alert" className="mt-3 text-destructive">Search is temporarily unavailable. Please try again.</p>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-7xl px-5 py-10">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Search Results" }]} />
      <h1 className="mb-2 text-2xl font-semibold">Search results</h1>
      <p className="mb-7 text-muted-foreground">{result.results} results for “{keyword}”</p>
      {result.data.length ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {result.data.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      ) : (
        <p className="rounded-lg border border-slate-200 p-8 text-center text-muted-foreground">No products found. Try another search.</p>
      )}
    </main>
  )
}
