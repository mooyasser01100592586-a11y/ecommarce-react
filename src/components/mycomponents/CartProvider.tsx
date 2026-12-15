"use client"

import { createContext, useCallback, useContext, useMemo, useSyncExternalStore } from "react"
import type { Product } from "@/src/types/product.type"

export const CART_STORAGE_KEY = "freshcart-cart"
export interface CartItem { product: Product; quantity: number }

interface CartContextValue {
  items: CartItem[]
  ready: boolean
  itemCount: number
  subtotal: number
  addItem: (product: Product, quantity?: number) => void
  setQuantity: (productId: string, quantity: number) => void
  removeItem: (productId: string) => void
  clearCart: () => void
}

const CartContext = createContext<CartContextValue | null>(null)
const emptyItems: CartItem[] = []
let cachedItems: CartItem[] | null = null
const listeners = new Set<() => void>()
const getServerItems = () => emptyItems
const getClientReady = () => typeof window !== "undefined"
const getServerReady = () => false

function isProduct(value: unknown): value is Product {
  if (!value || typeof value !== "object") return false
  const product = value as Partial<Product>
  return typeof product.id === "string" && typeof product.title === "string" && typeof product.price === "number"
}

function getItemsSnapshot() {
  if (typeof window === "undefined") return emptyItems
  if (cachedItems !== null) return cachedItems

  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) ?? "[]")
    cachedItems = Array.isArray(parsed)
      ? parsed.filter((item): item is CartItem => Boolean(item && typeof item === "object" && isProduct(item.product) && Number.isFinite(item.quantity) && item.quantity > 0))
      : emptyItems
  } catch {
    cachedItems = emptyItems
  }
  return cachedItems
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  const handleStorage = (event: StorageEvent) => {
    if (event.key && event.key !== CART_STORAGE_KEY) return
    cachedItems = null
    listener()
  }
  window.addEventListener("storage", handleStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener("storage", handleStorage)
  }
}

function saveItems(items: CartItem[]) {
  cachedItems = items
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
  } catch {
    // Keep cart changes available in this tab if storage is unavailable.
  }
  listeners.forEach((listener) => listener())
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(subscribe, getItemsSnapshot, getServerItems)
  const ready = useSyncExternalStore(subscribe, getClientReady, getServerReady)

  const addItem = useCallback((product: Product, quantity = 1) => {
    const current = getItemsSnapshot()
    const existing = current.find((item) => item.product.id === product.id)
    const next = existing
      ? current.map((item) => item.product.id === product.id
        ? { ...item, product, quantity: Math.min(product.quantity, item.quantity + quantity) }
        : item)
      : [...current, { product, quantity: Math.min(product.quantity, quantity) }]
    saveItems(next)
  }, [])

  const setQuantity = useCallback((productId: string, quantity: number) => {
    const next = getItemsSnapshot().map((item) => item.product.id === productId
      ? { ...item, quantity: Math.max(1, Math.min(item.product.quantity, quantity)) }
      : item)
    saveItems(next)
  }, [])

  const removeItem = useCallback((productId: string) => {
    saveItems(getItemsSnapshot().filter((item) => item.product.id !== productId))
  }, [])

  const clearCart = useCallback(() => saveItems([]), [])
  const itemCount = items.reduce((total, item) => total + item.quantity, 0)
  const subtotal = items.reduce((total, item) => total + (item.product.priceAfterDiscount ?? item.product.price) * item.quantity, 0)
  const value = useMemo(() => ({ items, ready, itemCount, subtotal, addItem, setQuantity, removeItem, clearCart }), [items, ready, itemCount, subtotal, addItem, setQuantity, removeItem, clearCart])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error("useCart must be used inside CartProvider")
  return context
}
