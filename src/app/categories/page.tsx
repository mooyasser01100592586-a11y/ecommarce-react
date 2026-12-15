import Link from "next/link"
import { ArrowRight, Tags } from "lucide-react"
import { GetAllCategories } from "@/src/api/product.api"
import Breadcrumbs from "@/src/components/mycomponents/Breadcrumbs"
import type { Category } from "@/src/types/product.type"

export default async function CategoriesPage() {
  let categories: Category[] = []
  try {
    const response = await GetAllCategories()
    categories = response.data
  } catch {
    categories = []
  }

  return (
    <>
      <section className="bg-gradient-to-r from-emerald-600 to-green-400 px-5 py-10 text-white md:py-14">
        <div className="mx-auto max-w-[1800px]">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "All Categories" }]} variant="light" />
          <div className="flex items-center gap-5">
            <span className="flex size-20 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/15">
              <Tags className="size-10" />
            </span>
            <div>
              <h1 className="text-4xl font-bold md:text-5xl">All Categories</h1>
              <p className="mt-2 text-lg text-white/90">Shop products by your favorite categories</p>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto min-h-[50vh] max-w-[1420px] px-5 py-10">
      <div className="mb-7 flex items-center justify-between gap-4">
        <h2 className="border-l-4 border-emerald-600 pl-3 text-2xl font-bold text-slate-900">Shop By <span className="text-emerald-600">Category</span></h2>
        <Link href="/products" className="flex shrink-0 items-center gap-2 text-sm font-medium text-emerald-600 hover:text-emerald-700">All Products <ArrowRight className="size-4" /></Link>
      </div>

      {categories.length > 0 ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {categories.map((category) => (
            <Link
              key={category._id}
              href={`/search?q=${encodeURIComponent(category.name)}`}
              className="group flex min-h-44 flex-col items-center justify-center gap-3 rounded-xl border border-slate-100 bg-white p-5 text-center shadow-sm transition-all hover:-translate-y-1 hover:border-emerald-500 hover:shadow-md"
            >
              <span
                role="img"
                aria-label={category.name}
                className="size-24 rounded-full bg-slate-50 bg-contain bg-center bg-no-repeat transition-transform group-hover:scale-105"
                style={{ backgroundImage: `url("${category.image}")` }}
              />
              <span className="font-medium text-slate-800 group-hover:text-emerald-700">{category.name}</span>
            </Link>
          ))}
        </div>
      ) : (
        <p className="rounded-xl border border-slate-100 bg-white p-8 text-center text-slate-500">Categories are temporarily unavailable. Please try again later.</p>
      )}
      </main>
    </>
  )
}
