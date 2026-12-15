"use client"

import Link from "next/link"
import { Heart } from "lucide-react"
import ProductCard from "./ProductCard"
import { useWishlist } from "./WishlistProvider"

export default function WishlistPageContent() {
  const { products, ready } = useWishlist()

  return (
    <main className="mx-auto min-h-[50vh] max-w-7xl px-5 py-10">
      <h1 className="mb-2 text-3xl font-bold text-slate-900">My Wishlist</h1>
      <p className="mb-8 text-slate-500">Your saved products are all in one place.</p>

      {!ready ? (
        <div aria-label="Loading wishlist" className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {Array.from({ length: 5 }, (_, index) => <div key={index} className="h-[360px] animate-pulse rounded-xl bg-slate-100" />)}
        </div>
      ) : products.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {products.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      ) : (
        <div className="flex flex-col items-center rounded-2xl border border-dashed border-slate-300 px-6 py-16 text-center">
          <Heart className="mb-4 size-10 text-slate-300" />
          <h2 className="text-xl font-semibold text-slate-800">Your wishlist is empty</h2>
          <p className="mt-2 text-slate-500">Tap a heart on any product to save it here.</p>
          <Link href="/" className="mt-6 rounded-full bg-emerald-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-emerald-700">Browse products</Link>
        </div>
      )}
    </main>
  )
}
