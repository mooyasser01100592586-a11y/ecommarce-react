import Link from "next/link"
import {
  Gift,
  Headset,
  Mail,
  Phone,
  Search,
  ShoppingCart,
  Truck,
  UserRound,
  UserRoundPlus,
} from "lucide-react"
import { auth, signOut } from "@/src/auth"
import CategoryDropdown from "@/src/components/mycomponents/CategoryDropdown"
import WishlistNavLink from "@/src/components/mycomponents/WishlistNavLink"
import CartNavLink from "@/src/components/mycomponents/CartNavLink"

export default async function Navbar() {
  const session = await auth()

  return (
    <>
    <header className="fixed inset-x-0 top-0 z-50 w-full bg-white text-slate-700 shadow-sm">
      <div className="hidden border-b border-slate-200 sm:block">
        <div className="flex min-h-12 items-center justify-between gap-6 px-5 text-sm">
          <div className="flex items-center gap-8">
            <span className="flex items-center gap-2"><Truck className="size-4 text-emerald-600" />Free Shipping on Orders 500 EGP</span>
            <span className="flex items-center gap-2"><Gift className="size-4 text-emerald-600" />New Arrivals Daily</span>
          </div>
          <div className="flex items-center gap-5">
            <a className="hidden items-center gap-2 xl:flex" href="tel:+18001234567"><Phone className="size-4" />+1 (800) 123-4567</a>
            <a className="hidden items-center gap-2 lg:flex" href="mailto:support@freshcart.com"><Mail className="size-4" />support@freshcart.com</a>
            <span className="h-6 border-l border-slate-200" />
            {session?.user ? (
              <>
                <span>{session.user.name}</span>
                <form action={async () => { "use server"; await signOut({ redirectTo: "/login" }) }}>
                  <button type="submit" className="hover:text-emerald-700">Sign Out</button>
                </form>
              </>
            ) : (
              <>
                <Link className="flex items-center gap-2 hover:text-emerald-700" href="/login"><UserRound className="size-4" />Sign In</Link>
                <Link className="flex items-center gap-2 hover:text-emerald-700" href="/register"><UserRoundPlus className="size-4" />Sign Up</Link>
              </>
            )}
          </div>
        </div>
      </div>

      <nav aria-label="Main navigation" className="flex min-h-[84px] items-center gap-5 px-5 py-3 lg:gap-8">
        <Link href="/" className="flex shrink-0 items-center gap-2 text-3xl font-bold tracking-tight text-slate-800" aria-label="FreshCart home">
          <ShoppingCart className="size-9 text-emerald-600" strokeWidth={1.8} />
          <span>FreshCart</span>
        </Link>

        <form action="/search" method="get" role="search" className="hidden min-w-40 max-w-[720px] flex-1 items-center overflow-hidden rounded-full border border-slate-200 bg-slate-50 md:flex">
          <input
            type="search"
            name="q"
            required
            aria-label="Search products and brands"
            placeholder="Search for products, brands and more..."
            className="min-w-0 flex-1 bg-transparent px-6 py-3 text-sm text-slate-800 outline-none placeholder:text-slate-400"
          />
          <button type="submit" aria-label="Search" className="m-1 flex size-11 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white transition-colors hover:bg-emerald-700">
            <Search className="size-5" />
          </button>
        </form>

        <div className="ml-auto hidden items-center gap-7 text-base text-slate-800 lg:flex">
          <Link className="hover:text-emerald-700" href="/">Home</Link>
          <Link className="hover:text-emerald-700" href="/products">Shop</Link>
          <CategoryDropdown />
          <Link className="hover:text-emerald-700" href="/brands">Brands</Link>
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-4 lg:ml-0 lg:gap-5">
          <a href="mailto:support@freshcart.com" className="hidden items-center gap-3 border-r border-slate-200 pr-5 text-sm leading-tight sm:flex">
            <span className="flex size-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600"><Headset className="size-6" /></span>
            <span><span className="block text-slate-500">Support</span><span className="font-semibold text-slate-800">24/7 Help</span></span>
          </a>
          <WishlistNavLink />
          <CartNavLink />
          <Link href={session?.user ? "/" : "/login"} className="flex h-12 items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700">
            <UserRound className="size-4" />{session?.user ? "My Account" : "Sign In"}
          </Link>
        </div>
      </nav>
      <form action="/search" method="get" role="search" className="flex items-center overflow-hidden border-t border-slate-100 bg-slate-50 px-4 py-2 md:hidden">
        <input
          type="search"
          name="q"
          required
          aria-label="Search products and brands"
          placeholder="Search products and brands..."
          className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm text-slate-800 outline-none placeholder:text-slate-400"
        />
        <button type="submit" aria-label="Search" className="flex size-10 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white hover:bg-emerald-700">
          <Search className="size-5" />
        </button>
      </form>
      <div className="border-t border-slate-100 px-4 lg:hidden">
        <CategoryDropdown mobile />
      </div>
    </header>
    <div aria-hidden="true" className="h-[189px] sm:h-[237px] md:h-[180px] lg:h-[132px]" />
    </>
  )
}
