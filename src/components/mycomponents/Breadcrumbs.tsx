import Link from "next/link"
import { ChevronRight } from "lucide-react"

export interface BreadcrumbItem {
  label: string
  href?: string
}

export default function Breadcrumbs({ items, variant = "default" }: { items: BreadcrumbItem[]; variant?: "default" | "light" }) {
  const textColor = variant === "light" ? "text-white/80" : "text-slate-500"
  const currentColor = variant === "light" ? "font-medium text-white" : "font-medium text-slate-900"

  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className={`flex flex-wrap items-center gap-2 text-sm ${textColor}`}>
        {items.map((item, index) => {
          const current = index === items.length - 1
          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-2">
              {index > 0 && <ChevronRight className="size-4 shrink-0" aria-hidden="true" />}
              {item.href && !current ? (
                <Link href={item.href} className={`transition-colors ${variant === "light" ? "hover:text-white" : "hover:text-emerald-700"}`}>{item.label}</Link>
              ) : (
                <span aria-current={current ? "page" : undefined} className={current ? currentColor : undefined}>{item.label}</span>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
