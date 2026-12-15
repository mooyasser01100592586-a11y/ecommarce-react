import Link from "next/link"
import { ArrowRight, Flame, Sparkles } from "lucide-react"
import { GetAllCategories } from "@/src/api/product.api"
import type { Category } from "@/src/types/product.type"

export default async function HomeCategoryPromos() {
  let categories: Category[] = []
  try {
    const response = await GetAllCategories()
    categories = response.data
  } catch {
    categories = []
  }

  return (
    <div className="mx-auto max-w-[1420px] px-5 py-10 md:py-12">
      <section aria-labelledby="shop-by-category">
        <div className="mb-7 flex items-center justify-between gap-4">
          <h2 id="shop-by-category" className="border-l-4 border-emerald-600 pl-3 text-2xl font-bold text-slate-900">
            Shop By <span className="text-emerald-600">Category</span>
          </h2>
          <Link href="/categories" className="flex shrink-0 items-center gap-2 text-sm font-medium text-emerald-600 hover:text-emerald-700">
            View All Categories <ArrowRight className="size-4" />
          </Link>
        </div>

        {categories.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {categories.map((category) => (
              <Link key={category._id} href={`/search?q=${encodeURIComponent(category.name)}`} className="group flex min-h-36 flex-col items-center justify-center gap-3 rounded-xl border border-slate-100 bg-white p-4 text-center shadow-sm transition-all hover:-translate-y-1 hover:border-emerald-200 hover:shadow-md">
                <span
                  role="img"
                  aria-label={category.name}
                  className="size-[76px] rounded-full bg-slate-50 bg-contain bg-center bg-no-repeat transition-transform group-hover:scale-105"
                  style={{ backgroundImage: `url("${category.image}")` }}
                />
                <span className="text-sm font-medium text-slate-800">{category.name}</span>
              </Link>
            ))}
          </div>
        ) : (
          <p className="rounded-xl border border-slate-100 bg-white p-6 text-center text-sm text-slate-500">Categories are temporarily unavailable.</p>
        )}
      </section>

      <section aria-label="Special offers" className="mt-12 grid gap-5 lg:grid-cols-2">
        <article className="relative isolate min-h-[250px] overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-700 p-7 text-white sm:p-8">
          <span aria-hidden="true" className="absolute -top-14 -right-12 -z-10 size-48 rounded-full bg-white/10" />
          <span aria-hidden="true" className="absolute -bottom-20 -left-12 -z-10 size-44 rounded-full bg-white/10" />
          <p className="inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold"><Flame className="size-4" />Deal of the Day</p>
          <h3 className="mt-4 text-2xl font-bold">Fresh Organic Fruits</h3>
          <p className="mt-1 text-sm text-white/90">Get up to 40% off on selected organic fruits</p>
          <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <strong className="text-3xl">40% OFF</strong>
            <span className="text-sm">Use code: <b>ORGANIC40</b></span>
          </div>
          <Link href="/search?q=fruit" className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-emerald-700 transition-colors hover:bg-emerald-50">
            Shop Now <ArrowRight className="size-4" />
          </Link>
        </article>

        <article className="relative isolate min-h-[250px] overflow-hidden rounded-2xl bg-gradient-to-br from-orange-400 to-rose-500 p-7 text-white sm:p-8">
          <span aria-hidden="true" className="absolute -top-14 -right-12 -z-10 size-48 rounded-full bg-white/10" />
          <span aria-hidden="true" className="absolute -bottom-20 -left-12 -z-10 size-44 rounded-full bg-white/10" />
          <p className="inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold"><Sparkles className="size-4" />New Arrivals</p>
          <h3 className="mt-4 text-2xl font-bold">Exotic Vegetables</h3>
          <p className="mt-1 text-sm text-white/90">Discover our latest collection of premium vegetables</p>
          <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <strong className="text-3xl">25% OFF</strong>
            <span className="text-sm">Use code: <b>FRESH25</b></span>
          </div>
          <Link href="/search?q=vegetable" className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-orange-600 transition-colors hover:bg-orange-50">
            Explore Now <ArrowRight className="size-4" />
          </Link>
        </article>
      </section>
    </div>
  )
}
