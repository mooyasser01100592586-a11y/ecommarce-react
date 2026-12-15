"use client"

import { Heart } from "lucide-react"
import type { Product } from "@/src/types/product.type"
import { useWishlist } from "./WishlistProvider"

export default function FavoriteButton({ product }: { product: Product }) {
  const { isFavorite, toggleFavorite } = useWishlist()
  const favorite = isFavorite(product.id)

  return (
    <button
      type="button"
      aria-label={favorite ? `Remove ${product.title} from wishlist` : `Add ${product.title} to wishlist`}
      aria-pressed={favorite}
      onClick={() => toggleFavorite(product)}
      className={`absolute top-3 right-3 z-20 flex size-10 items-center justify-center rounded-full bg-white/95 shadow-sm transition-colors hover:bg-white ${favorite ? "text-red-600" : "text-slate-500"}`}
    >
      <Heart className="size-5" fill={favorite ? "currentColor" : "none"} />
    </button>
  )
}
