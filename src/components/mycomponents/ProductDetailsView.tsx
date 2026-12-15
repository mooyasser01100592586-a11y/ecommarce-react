"use client"

import Image from "next/image"
import Link from "next/link"
import { useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { ChevronLeft, ChevronRight, Heart, Minus, Plus, Share2, ShoppingCart, Star, Zap } from "lucide-react"
import type { Data } from "@/src/types/product.type"
import Breadcrumbs from "./Breadcrumbs"
import FavoriteButton from "./FavoriteButton"
import { useWishlist } from "./WishlistProvider"
import { useCart } from "./CartProvider"

export default function ProductDetailsView({ product }: { product: Data }) {
  const router = useRouter()
  const { addItem } = useCart()
  const { isFavorite, toggleFavorite } = useWishlist()
  const images = useMemo(() => Array.from(new Set([product.imageCover, ...(product.images ?? [])].filter(Boolean))), [product.imageCover, product.images])
  const [activeImage, setActiveImage] = useState(images[0] ?? product.imageCover)
  const [quantity, setQuantity] = useState(1)
  const [notice, setNotice] = useState("")
  const stock = Math.max(0, product.quantity)
  const unitPrice = product.priceAfterDiscount && product.priceAfterDiscount < product.price ? product.priceAfterDiscount : product.price
  const total = unitPrice * quantity
  const discount = product.priceAfterDiscount && product.priceAfterDiscount < product.price
    ? Math.round((1 - product.priceAfterDiscount / product.price) * 100)
    : 0

  function addToCart() {
    addItem(product, quantity)
    setNotice(`${quantity} ${quantity === 1 ? "item" : "items"} added to your cart.`)
  }

  function buyNow() {
    addItem(product, quantity)
    router.push("/cart")
  }

  async function shareProduct() {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setNotice("Product link copied.")
    } catch {
      setNotice("Copy this page link to share the product.")
    }
  }

  function moveImage(direction: -1 | 1) {
    const currentIndex = images.indexOf(activeImage)
    const nextIndex = (currentIndex + direction + images.length) % images.length
    setActiveImage(images[nextIndex])
  }

  return (
    <main className="mx-auto min-h-[60vh] max-w-[1700px] px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <Breadcrumbs items={[
        { label: "Home", href: "/" },
        { label: product.category.name, href: `/search?q=${encodeURIComponent(product.category.name)}` },
        { label: product.title },
      ]} />

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(320px,0.36fr)_minmax(0,1fr)] xl:gap-8">
        <section aria-label="Product photos" className="relative rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="relative mx-auto aspect-square max-h-[520px] overflow-hidden rounded-xl bg-slate-50">
            <Image src={activeImage} alt={product.title} fill priority sizes="(max-width: 1024px) 90vw, 36vw" className="object-contain p-3" />
            {discount > 0 && <span className="absolute top-4 left-4 rounded-full bg-red-600 px-3 py-1 text-sm font-bold text-white">-{discount}%</span>}
            <FavoriteButton product={product} />
            {images.length > 1 && <>
              <button type="button" onClick={() => moveImage(-1)} aria-label="Previous product image" className="absolute top-1/2 left-3 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-slate-700 shadow hover:text-emerald-700"><ChevronLeft className="size-5" /></button>
              <button type="button" onClick={() => moveImage(1)} aria-label="Next product image" className="absolute top-1/2 right-3 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-slate-700 shadow hover:text-emerald-700"><ChevronRight className="size-5" /></button>
            </>}
          </div>
          {images.length > 1 && <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
            {images.map((image, index) => <button type="button" key={`${image}-${index}`} onClick={() => setActiveImage(image)} aria-label={`View product image ${index + 1}`} aria-pressed={activeImage === image} className={`relative size-20 shrink-0 overflow-hidden rounded-lg bg-slate-50 sm:size-24 ${activeImage === image ? "ring-2 ring-emerald-600 ring-offset-2" : "border border-slate-200"}`}>
              <Image src={image} alt={`${product.title} view ${index + 1}`} fill sizes="96px" className="object-contain p-1" />
            </button>)}
          </div>}
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 lg:p-8">
          <div className="mb-4 flex flex-wrap gap-2">
            <Link href={`/search?q=${encodeURIComponent(product.category.name)}`} className="rounded-full bg-emerald-50 px-3 py-1.5 text-sm font-medium text-emerald-700 hover:bg-emerald-100">{product.category.name}</Link>
            <Link href={`/brands/${product.brand._id}`} className="rounded-full bg-slate-100 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-200">{product.brand.name}</Link>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{product.title}</h1>
          <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-slate-600">
            <span className="flex items-center gap-0.5 text-amber-400" aria-label={`${product.ratingsAverage} out of 5 stars`}>
              {Array.from({ length: 5 }, (_, index) => <Star key={index} className={`size-5 ${index < Math.round(product.ratingsAverage) ? "fill-current" : ""}`} />)}
            </span>
            <span className="font-medium text-slate-700">{product.ratingsAverage}</span>
            <span>({product.ratingsQuantity} reviews)</span>
          </div>

          <div className="mt-5 flex flex-wrap items-baseline gap-3">
            <p className="text-3xl font-bold text-slate-900">{unitPrice.toLocaleString()} EGP</p>
            {discount > 0 && <><del className="text-lg text-slate-400">{product.price.toLocaleString()} EGP</del><span className="rounded-md bg-red-50 px-2 py-1 text-sm font-semibold text-red-600">Save {discount}%</span></>}
          </div>
          <div className={`mt-5 inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium ${stock > 0 ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"}`}>
            {stock > 0 ? <><span className="size-2 rounded-full bg-emerald-500" />In Stock</> : "Out of stock"}
          </div>

          <div className="my-7 border-t border-slate-200" />
          <p className="text-base leading-7 text-slate-600">{product.description}</p>
          {product.subcategory?.length > 0 && <p className="mt-3 text-sm text-slate-500">{product.subcategory.map((item) => item.name).join(" · ")}</p>}

          <div className="mt-7">
            <div className="mb-2 flex items-center justify-between text-sm font-medium text-slate-700"><label htmlFor="product-quantity">Quantity</label><span>{stock} available</span></div>
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex h-12 items-center overflow-hidden rounded-lg border border-slate-300">
                <button type="button" onClick={() => setQuantity((value) => Math.max(1, value - 1))} disabled={quantity <= 1} aria-label="Decrease quantity" className="flex h-full w-12 items-center justify-center text-slate-600 transition-colors hover:bg-slate-50 disabled:text-slate-300"><Minus className="size-4" /></button>
                <input id="product-quantity" type="number" min={1} max={stock} value={quantity} onChange={(event) => setQuantity(Math.min(stock || 1, Math.max(1, Number(event.target.value) || 1)))} className="h-full w-12 appearance-none text-center font-medium text-slate-900 outline-none" />
                <button type="button" onClick={() => setQuantity((value) => Math.min(stock, value + 1))} disabled={quantity >= stock} aria-label="Increase quantity" className="flex h-full w-12 items-center justify-center text-slate-600 transition-colors hover:bg-slate-50 disabled:text-slate-300"><Plus className="size-4" /></button>
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between gap-4 rounded-xl bg-slate-50 px-4 py-4 sm:px-5">
            <span className="font-medium text-slate-600">Total Price</span><strong className="text-xl font-bold text-emerald-600 sm:text-2xl">{total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} EGP</strong>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <button type="button" onClick={addToCart} disabled={stock === 0} className="flex h-14 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 font-semibold text-white shadow-lg shadow-emerald-600/15 transition-colors hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-300"><ShoppingCart className="size-5" />Add to Cart</button>
            <button type="button" onClick={buyNow} disabled={stock === 0} className="flex h-14 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 font-semibold text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300"><Zap className="size-5 fill-current" />Buy Now</button>
          </div>
          <div className="mt-3 flex gap-3">
            <button type="button" onClick={() => toggleFavorite(product)} aria-pressed={isFavorite(product.id)} className={`flex h-14 flex-1 items-center justify-center gap-2 rounded-xl border font-medium transition-colors hover:border-emerald-600 hover:text-emerald-700 ${isFavorite(product.id) ? "border-emerald-600 text-emerald-700" : "border-slate-300 text-slate-700"}`}><Heart className="size-5" fill={isFavorite(product.id) ? "currentColor" : "none"} />{isFavorite(product.id) ? "Added to Wishlist" : "Add to Wishlist"}</button>
            <button type="button" onClick={shareProduct} aria-label="Share product" className="flex size-14 shrink-0 items-center justify-center rounded-xl border border-slate-300 text-slate-700 transition-colors hover:border-emerald-600 hover:text-emerald-700"><Share2 className="size-5" /></button>
          </div>
          <p aria-live="polite" className="mt-3 min-h-5 text-sm text-emerald-700">{notice}</p>
        </section>
      </div>
    </main>
  )
}
