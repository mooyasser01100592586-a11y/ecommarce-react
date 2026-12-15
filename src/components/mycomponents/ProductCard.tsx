"use client"

import React from "react"
import Image from "next/image"
import { Card } from "../ui/card"
import { Plus, Star } from "lucide-react"
import { Product } from "@/src/types/product.type"
import Link from "next/link"
import FavoriteButton from "./FavoriteButton"
import { useCart } from "./CartProvider"

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart()
  const {
    title,
    imageCover,
    category: { name: CatName },
    price,
    ratingsAverage,
  } = product
  const discountSeed = Array.from(product.id).reduce(
    (hash, character) => Math.imul(hash ^ character.charCodeAt(0), 16777619),
    2166136261
  ) >>> 0
  const existingDiscount =
    typeof product.priceAfterDiscount === "number" && product.priceAfterDiscount < price
      ? product.priceAfterDiscount
      : undefined
  const discountPercent = existingDiscount
    ? Math.round(((price - existingDiscount) / price) * 100)
    : discountSeed % 100 < 35
      ? [10, 15, 20, 25, 30][(discountSeed >>> 8) % 5]
      : 0
  const discountedPrice = existingDiscount ?? (discountPercent ? price * (1 - discountPercent / 100) : undefined)

  return (
    <div className="flex w-full min-w-0">
      <Card className="relative w-full min-w-0 overflow-hidden border border-emerald-200 bg-white text-black transition-all duration-200 ease-out hover:z-10 hover:scale-[1.03] hover:border-emerald-600">
        {/* Product Image */}
        <div className="relative h-75 w-full">
          <Link href={`/${product.id}`} aria-label={`View ${title}`} className="absolute inset-0">
            <Image
              alt={title}
              src={imageCover}
              fill
              sizes="280px"
              className="object-contain"
            />
          </Link>
          <FavoriteButton product={product} />
          {discountPercent > 0 && (
            <span className="absolute top-3 left-3 z-10 rounded-full bg-red-600 px-2.5 py-1 text-xs font-bold text-white shadow-sm">
              -{discountPercent}%
            </span>
          )}
        </div>

        <Link href={`/${product.id}`}>
          <div className="px-4 pt-4">
            <p className="text-sm text-black">{CatName}</p>

            <h3 className="font-semibold">{title}</h3>

            {/* Rating */}
            <div className="flex items-center gap-1 pt-2">
              {Array.from({ length: Math.floor(ratingsAverage) }).map(
                (_, i) => (
                  <Star
                    className="h-4 w-4 fill-yellow-400 text-yellow-400"
                    key={i}
                  />
                )
              )}
            </div>
          </div>
        </Link>
        <div className="flex items-center justify-between px-4 pt-0 pb-4">
          <div className="flex flex-wrap items-baseline gap-x-2">
            {discountedPrice !== undefined ? (
              <>
                <span className="font-semibold text-red-600">${discountedPrice.toFixed(2)} EGP</span>
                <del className="text-sm text-gray-500">${price.toFixed(2)}</del>
              </>
            ) : (
              <span>${price.toFixed(2)} EGP</span>
            )}
          </div>
          <button type="button" aria-label={`Add ${title} to cart`} onClick={() => addItem(product)} disabled={product.quantity <= 0} className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-600 text-white transition-colors hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-300">
            <Plus />
          </button>
        </div>
      </Card>
    </div>
  )
}
