import { GetAllProducts } from "@/src/api/product.api"
import ProductCard from "@/src/components/mycomponents/ProductCard"
import Breadcrumbs from "@/src/components/mycomponents/Breadcrumbs"
import { ShoppingBag } from "lucide-react"

export default async function ProductsPage() {
  const response = await GetAllProducts()

  return (
    <>
      <section className="bg-gradient-to-r from-emerald-600 to-green-400 px-5 py-10 text-white md:py-14">
        <div className="mx-auto max-w-[1800px]">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "All Products" }]} variant="light" />
          <div className="flex items-center gap-5">
            <span className="flex size-20 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/15">
              <ShoppingBag className="size-10" />
            </span>
            <div>
              <h1 className="text-4xl font-bold md:text-5xl">All Products</h1>
              <p className="mt-2 text-lg text-white/90">Browse products across all categories</p>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto min-h-[50vh] max-w-[1800px] px-5 py-10">
      {response.data.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {response.data.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      ) : (
        <p className="rounded-xl border border-slate-200 p-8 text-center text-slate-500">No products are available right now.</p>
      )}
      </main>
    </>
  )
}
