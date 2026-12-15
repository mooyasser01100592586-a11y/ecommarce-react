"use client"

import Link from "next/link"
import { ShoppingCart } from "lucide-react"
import { useCart } from "./CartProvider"

export default function CartNavLink() {
  const { itemCount, ready } = useCart()

  return (
    <Link href="/cart" aria-label={`Shopping cart${ready ? `, ${itemCount} items` : ""}`} className="relative hidden text-slate-500 transition-colors hover:text-emerald-600 sm:block">
      <ShoppingCart className="size-7 fill-current" />
      {ready && itemCount > 0 && <span className="absolute -top-2 -right-2 flex min-w-5 items-center justify-center rounded-full bg-emerald-600 px-1 text-xs font-bold leading-5 text-white">{itemCount > 99 ? "99+" : itemCount}</span>}
    </Link>
  )
}
