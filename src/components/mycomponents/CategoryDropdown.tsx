"use client"

import { useRef, useState, type FocusEvent, type PointerEvent } from "react"
import Link from "next/link"
import { ChevronDown } from "lucide-react"

const categoryLinks = [
  { label: "All Categories", href: "/categories" },
  { label: "Electronics", query: "Electronics" },
  { label: "Men's Fashion", query: "Men's Fashion" },
  { label: "Women's Fashion", query: "Women's Fashion" },
  { label: "Beauty & Health", query: "Beauty & Health" },
]

export default function CategoryDropdown({ mobile = false }: { mobile?: boolean }) {
  const [open, setOpen] = useState(false)
  const hoveringWithMouse = useRef(false)

  function handlePointerEnter(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "mouse") {
      hoveringWithMouse.current = true
      setOpen(true)
    }
  }

  function handlePointerLeave(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "mouse") {
      hoveringWithMouse.current = false
      setOpen(false)
    }
  }

  function handleBlur(event: FocusEvent<HTMLDivElement>) {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false)
  }

  return (
    <div
      className={`relative ${mobile ? "w-full" : ""}`}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onBlur={handleBlur}
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false)
      }}
    >
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => {
          if (hoveringWithMouse.current) {
            setOpen(true)
          } else {
            setOpen((current) => !current)
          }
        }}
        className={`flex items-center gap-1 hover:text-emerald-700 ${mobile ? "w-full justify-between py-2 font-medium" : ""}`}
      >
        Categories
        <ChevronDown className={`size-4 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div role="menu" className={`absolute top-full z-[70] rounded-xl border border-slate-200 bg-white p-2 text-sm text-slate-700 shadow-lg ${mobile ? "left-0 w-full" : "left-0 min-w-56"}`}>
          {categoryLinks.map(({ label, href, query }) => (
            <Link
              key={label}
              role="menuitem"
              href={href ?? `/search?q=${encodeURIComponent(query ?? "")}`}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2.5 transition-colors hover:bg-emerald-50 hover:text-emerald-700"
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
