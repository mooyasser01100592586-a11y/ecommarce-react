import Breadcrumbs from "@/src/components/mycomponents/Breadcrumbs"
import CartPageContent from "@/src/components/mycomponents/CartPageContent"

export default function CartPage() {
  return (
    <main className="min-h-[65vh] bg-slate-50/70">
      <div className="mx-auto max-w-[1700px] px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Shopping Cart" }]} />
        <CartPageContent />
      </div>
    </main>
  )
}
