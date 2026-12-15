import WishlistPageContent from "@/src/components/mycomponents/WishlistPageContent"
import Breadcrumbs from "@/src/components/mycomponents/Breadcrumbs"

export default function WishlistPage() {
  return (
    <>
      <div className="mx-auto max-w-7xl px-5 pt-10">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Wishlist" }]} />
      </div>
      <WishlistPageContent />
    </>
  )
}
