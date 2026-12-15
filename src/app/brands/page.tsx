import Link from "next/link"
import { Tags } from "lucide-react"
import { GetAllBrands } from "@/src/api/product.api"
import Breadcrumbs from "@/src/components/mycomponents/Breadcrumbs"
import type { Brand } from "@/src/types/product.type"

export default async function BrandsPage() {
  let brands: Brand[] = []
  try {
    const response = await GetAllBrands()
    brands = response.data
  } catch {
    brands = []
  }

  return (
    <main className="min-h-[50vh]">
      <section className="bg-gradient-to-r from-violet-600 to-purple-400 px-5 py-10 text-white md:py-14">
        <div className="mx-auto max-w-[1800px]">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Brands" }]} variant="light" />
          <div className="flex items-center gap-5">
            <span className="flex size-20 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/15">
              <Tags className="size-10" />
            </span>
            <div>
              <h1 className="text-4xl font-bold md:text-5xl">Top Brands</h1>
              <p className="mt-2 text-lg text-white/90">Shop from your favorite brands</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1800px] px-5 py-10 md:py-12">
        {brands.length > 0 ? (
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
            {brands.map((brand) => (
              <Link key={brand._id} href={`/brands/${brand._id}`} className="group rounded-2xl border border-slate-100 bg-white p-4 text-center shadow-sm transition-all hover:-translate-y-1 hover:border-purple-300 hover:shadow-md">
                <span
                  role="img"
                  aria-label={`${brand.name} logo`}
                  className="flex aspect-square items-center justify-center rounded-2xl bg-slate-50 bg-contain bg-center bg-no-repeat transition-transform group-hover:scale-[1.02]"
                  style={{ backgroundImage: `url("${brand.image}")` }}
                />
                <span className="mt-3 block font-semibold text-slate-900 group-hover:text-purple-700">{brand.name}</span>
              </Link>
            ))}
          </div>
        ) : (
          <p className="rounded-xl border border-slate-100 p-8 text-center text-slate-500">Brands are temporarily unavailable. Please try again later.</p>
        )}
      </section>
    </main>
  )
}
