"use client"

import Link from "next/link"
import { Heart } from "lucide-react"
import { useWishlist } from "./WishlistProvider"

export default function WishlistNavLink() {
  const { products } = useWishlist()

  return (
    <Link
      href="/wishlist"
      aria-label={`Wishlist${products.length ? `, ${products.length} saved products` : ""}`}
      className="relative hidden text-slate-500 transition-colors hover:text-red-600 sm:block"
    >
      <Heart className="size-7" />
      {products.length > 0 && (
        <span className="absolute -top-2 -right-2 flex size-5 items-center justify-center rounded-full bg-red-600 text-[10px] font-bold text-white">
          {products.length}
        </span>
      )}
    </Link>
  )
}
