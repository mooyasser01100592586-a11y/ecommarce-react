import Link from "next/link"
import { GetAllBrands, GetAllProducts } from "@/src/api/product.api"
import Breadcrumbs from "@/src/components/mycomponents/Breadcrumbs"
import ProductCard from "@/src/components/mycomponents/ProductCard"

export default async function BrandProductsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const [brandsResponse, productsResponse] = await Promise.all([GetAllBrands(), GetAllProducts()])
  const brand = brandsResponse.data.find((item) => item._id === id)

  if (!brand) {
    return (
      <main className="mx-auto min-h-[50vh] max-w-7xl px-5 py-10">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Brands", href: "/brands" }, { label: "Brand not found" }]} />
        <h1 className="text-2xl font-bold text-slate-900">Brand not found</h1>
        <Link href="/brands" className="mt-4 inline-block text-emerald-700 underline">Back to all brands</Link>
      </main>
    )
  }

  const products = productsResponse.data.filter((product) => product.brand?._id === brand._id)

  return (
    <main className="mx-auto min-h-[50vh] max-w-[1800px] px-5 py-10">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Brands", href: "/brands" }, { label: brand.name }]} />
      <header className="mb-8 flex flex-wrap items-center gap-5">
        <span role="img" aria-label={`${brand.name} logo`} className="size-24 rounded-xl bg-slate-50 bg-contain bg-center bg-no-repeat" style={{ backgroundImage: `url("${brand.image}")` }} />
        <div>
          <h1 className="text-3xl font-bold text-slate-900">{brand.name}</h1>
          <p className="mt-1 text-slate-500">Products from {brand.name}</p>
        </div>
      </header>

      {products.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {products.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      ) : (
        <p className="rounded-xl border border-slate-100 p-8 text-center text-slate-500">No products from this brand are available right now.</p>
      )}
    </main>
  )
}
