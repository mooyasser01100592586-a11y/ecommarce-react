"use client"

import { createContext, useCallback, useContext, useMemo, useSyncExternalStore } from "react"
import type { Product } from "@/src/types/product.type"

const STORAGE_KEY = "freshcart-wishlist"
const emptyProducts: Product[] = []
let cachedProducts: Product[] | null = null
const listeners = new Set<() => void>()
const getServerProducts = () => emptyProducts
const getClientReady = () => typeof window !== "undefined"
const getServerReady = () => false

interface WishlistContextValue {
  products: Product[]
  ready: boolean
  isFavorite: (productId: string) => boolean
  toggleFavorite: (product: Product) => void
}

const WishlistContext = createContext<WishlistContextValue | null>(null)

function isProduct(value: unknown): value is Product {
  if (!value || typeof value !== "object") return false
  const product = value as Partial<Product>
  return typeof product.id === "string" && typeof product.title === "string" && typeof product.price === "number"
}

function getProductsSnapshot() {
  if (typeof window === "undefined") return emptyProducts
  if (cachedProducts !== null) return cachedProducts

  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    const parsed: unknown = stored ? JSON.parse(stored) : []
    cachedProducts = Array.isArray(parsed) ? parsed.filter(isProduct) : emptyProducts
  } catch {
    cachedProducts = emptyProducts
  }
  return cachedProducts
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  function handleStorage(event: StorageEvent) {
    if (event.key && event.key !== STORAGE_KEY) return
    cachedProducts = null
    listener()
  }
  window.addEventListener("storage", handleStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener("storage", handleStorage)
  }
}

function notifyWishlistChanged() {
  for (const listener of listeners) listener()
}

function saveWishlist(products: Product[]) {
  cachedProducts = products
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products))
  } catch {
    // Keep the wishlist available for the current session if storage is unavailable.
  }
  notifyWishlistChanged()
}

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const products = useSyncExternalStore(subscribe, getProductsSnapshot, getServerProducts)
  const ready = useSyncExternalStore(subscribe, getClientReady, getServerReady)

  const toggleFavorite = useCallback((product: Product) => {
    const current = getProductsSnapshot()
    const next = current.some((item) => item.id === product.id)
      ? current.filter((item) => item.id !== product.id)
      : [...current, product]
    saveWishlist(next)
  }, [])

  const isFavorite = useCallback(
    (productId: string) => products.some((product) => product.id === productId),
    [products]
  )
  const value = useMemo(
    () => ({ products, ready, isFavorite, toggleFavorite }),
    [products, ready, isFavorite, toggleFavorite]
  )

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
}

export function useWishlist() {
  const context = useContext(WishlistContext)
  if (!context) throw new Error("useWishlist must be used inside WishlistProvider")
  return context
}
