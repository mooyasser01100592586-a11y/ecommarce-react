"use client"

import Image from "next/image"
import Link from "next/link"
import { Minus, Plus, ShoppingBag, ShoppingCart, Trash2, UserRound } from "lucide-react"
import { useCart } from "./CartProvider"

export default function CartPageContent() {
  const { items, ready, itemCount, subtotal, setQuantity, removeItem } = useCart()
  const heading = <div className="mb-8">
    <h1 className="flex items-center gap-3 text-3xl font-bold text-slate-900 sm:text-4xl"><span className="flex size-12 items-center justify-center rounded-xl bg-emerald-600 text-white"><ShoppingCart className="size-7 fill-current" /></span>Shopping Cart</h1>
    <p className="mt-3 text-slate-500">You have <strong className="text-emerald-600">{itemCount} {itemCount === 1 ? "item" : "items"}</strong> in your cart</p>
  </div>

  if (!ready) return <>{heading}<div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_430px]"><div className="h-80 animate-pulse rounded-2xl bg-slate-100" /><div className="h-96 animate-pulse rounded-2xl bg-slate-100" /></div></>

  if (!items.length) return <>{heading}
    <section className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
      <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600"><ShoppingBag className="size-8" /></span>
      <h2 className="mt-5 text-2xl font-bold text-slate-900">Your cart is empty</h2>
      <p className="mt-2 text-slate-500">Browse our products and add something you love.</p>
      <Link href="/products" className="mt-6 inline-flex h-12 items-center justify-center rounded-xl bg-emerald-600 px-6 font-semibold text-white transition-colors hover:bg-emerald-700">Continue Shopping</Link>
    </section>
  )</>

  return (
    <>
    {heading}
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(360px,0.48fr)] xl:gap-8">
      <section aria-label="Cart items" className="space-y-4">
        {items.map(({ product, quantity }) => {
          const price = product.priceAfterDiscount && product.priceAfterDiscount < product.price ? product.priceAfterDiscount : product.price
          return (
            <article key={product.id} className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-[144px_minmax(0,1fr)_auto] sm:items-center sm:p-5">
              <Link href={`/${product.id}`} className="relative flex aspect-square items-center justify-center overflow-hidden rounded-xl border border-slate-100 bg-slate-50 sm:size-36">
                <Image src={product.imageCover} alt={product.title} fill sizes="144px" className="object-contain p-3" />
              </Link>
              <div className="min-w-0 self-stretch">
                <Link href={`/${product.id}`} className="text-lg font-semibold text-slate-900 hover:text-emerald-700">{product.title}</Link>
                <p className="mt-2 inline-flex rounded-full bg-emerald-50 px-3 py-1 text-sm text-emerald-700">{product.category.name}</p>
                <p className="mt-3 font-bold text-emerald-600">{price.toLocaleString()} EGP</p>
                <div className="mt-4 inline-flex h-10 items-center gap-1 rounded-lg border border-slate-200 p-1">
                  <button type="button" aria-label={`Decrease ${product.title} quantity`} disabled={quantity <= 1} onClick={() => setQuantity(product.id, quantity - 1)} className="flex size-8 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 disabled:text-slate-300"><Minus className="size-4" /></button>
                  <span className="min-w-8 text-center font-semibold text-slate-900">{quantity}</span>
                  <button type="button" aria-label={`Increase ${product.title} quantity`} disabled={quantity >= product.quantity} onClick={() => setQuantity(product.id, quantity + 1)} className="flex size-8 items-center justify-center rounded-md bg-emerald-600 text-white hover:bg-emerald-700 disabled:bg-slate-300"><Plus className="size-4" /></button>
                </div>
              </div>
              <div className="flex items-end justify-between gap-3 sm:h-full sm:flex-col sm:items-end">
                <span className="text-right text-sm text-slate-500 sm:mt-auto">Total <strong className="block text-xl text-slate-900">{(price * quantity).toLocaleString()} <span className="text-sm font-normal text-slate-500">EGP</span></strong></span>
                <button type="button" onClick={() => removeItem(product.id)} aria-label={`Remove ${product.title} from cart`} className="flex size-11 items-center justify-center rounded-xl border border-red-200 bg-red-50 text-red-500 transition-colors hover:bg-red-100"><Trash2 className="size-5" /></button>
              </div>
            </article>
          )
        })}
      </section>

      <aside className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:sticky lg:top-36">
        <h2 className="bg-slate-900 px-5 py-5 text-xl font-bold text-white">Order Summary</h2>
        <div className="p-5">
          <div className="flex items-center justify-between gap-4 text-slate-600"><span>Subtotal ({itemCount} {itemCount === 1 ? "item" : "items"})</span><strong className="text-slate-700">{subtotal.toLocaleString()} EGP</strong></div>
          <div className="mt-5 flex items-center justify-between gap-4 border-b border-slate-200 pb-5 text-slate-600"><span>Shipping</span><span className="text-right font-medium text-emerald-600">Calculated at checkout</span></div>
          <div className="flex items-center justify-between gap-4 py-5 text-lg font-bold text-slate-700"><span>Estimated Total</span><span className="text-emerald-600">{subtotal.toLocaleString()} EGP</span></div>
          <Link href="/login?callbackUrl=%2Fcart" className="flex h-14 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 font-semibold text-white transition-colors hover:bg-emerald-700"><UserRound className="size-5 fill-current" />Login to Checkout</Link>
          <p className="mt-3 text-center text-sm text-slate-400">Don&apos;t have an account? <Link href="/register" className="font-medium text-emerald-600 hover:text-emerald-700">Sign up</Link></p>
          <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-500">
            <li>✓ Your cart items will be saved</li><li>✓ Track your orders easily</li><li>✓ Access exclusive member deals</li>
          </ul>
        </div>
      </aside>
    </div>
    </>
  )
}
