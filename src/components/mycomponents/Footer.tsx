import Link from "next/link"
import {
  CreditCard,
  Headset,
  Mail,
  MapPin,
  RotateCcw,
  ShieldCheck,
  Truck,
} from "lucide-react"

const benefits = [
  { title: "Free Shipping", detail: "On orders over 500 EGP", Icon: Truck },
  { title: "Easy Returns", detail: "14-day return policy", Icon: RotateCcw },
  { title: "Secure Payment", detail: "100% secure checkout", Icon: ShieldCheck },
  { title: "24/7 Support", detail: "Contact us anytime", Icon: Headset },
]

const footerLinkClass = "block text-slate-400 transition-colors hover:text-white"
const socialLinks = [
  { name: "Facebook", href: "https://www.facebook.com" },
  { name: "X", href: "https://x.com" },
  { name: "Instagram", href: "https://www.instagram.com" },
  { name: "YouTube", href: "https://www.youtube.com" },
]

export default function Footer() {
  return (
    <footer className="mt-auto">
      <section aria-label="Shopping benefits" className="border-y border-emerald-100 bg-emerald-50 px-5 py-6 md:px-8">
        <div className="mx-auto grid max-w-[1800px] grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {benefits.map(({ title, detail, Icon }) => (
            <div key={title} className="flex items-center gap-4">
              <span className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
                <Icon className="size-6" strokeWidth={2.5} />
              </span>
              <span>
                <span className="block font-semibold text-slate-900">{title}</span>
                <span className="mt-0.5 block text-sm text-slate-500">{detail}</span>
              </span>
            </div>
          ))}
        </div>
      </section>

      <div className="bg-slate-900 px-5 py-12 text-white md:px-8 md:py-14">
        <div className="mx-auto grid max-w-[1800px] gap-10 sm:grid-cols-2 xl:grid-cols-[2fr_1fr_1fr_1fr_0.9fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-2xl font-bold tracking-tight text-slate-800">
              <Truck className="size-8 text-emerald-600" strokeWidth={1.8} />
              FreshCart
            </Link>
            <p className="mt-7 max-w-xl leading-7 text-slate-400">
              FreshCart is your one-stop destination for quality products. From fashion to electronics, we bring you the best brands at competitive prices with a seamless shopping experience.
            </p>
            <div className="mt-6 space-y-3 text-slate-400">
              <a className="flex items-center gap-3 hover:text-white" href="tel:+18001234567"><Truck className="size-4 text-emerald-500" />+1 (800) 123-4567</a>
              <a className="flex items-center gap-3 hover:text-white" href="mailto:support@freshcart.com"><Mail className="size-4 text-emerald-500" />support@freshcart.com</a>
              <span className="flex items-center gap-3"><MapPin className="size-4 text-emerald-500" />123 Commerce Street, New York, NY 10001</span>
            </div>
            <div className="mt-7 flex gap-3" aria-label="Social media">
              {socialLinks.map(({ name, href }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${name}`}
                  className="flex size-12 items-center justify-center rounded-full bg-slate-800 text-slate-400 transition-colors duration-200 hover:bg-emerald-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
                >
                  <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden="true">
                    {name === "Facebook" && <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.2V10H7.7v3h2.7v8h3.1Z" />}
                    {name === "X" && <path d="M18.9 2h3.1l-6.8 7.8L23.2 22h-6.3L12 14.8 5.7 22H2.5l7.3-8.4L2 2h6.5l4.5 6.7L18.9 2Zm-1.1 17.9h1.7L7.5 4H5.7l12.1 15.9Z" />}
                    {name === "Instagram" && (
                      <>
                        <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
                        <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
                        <circle cx="17.5" cy="6.5" r="1.2" />
                      </>
                    )}
                    {name === "YouTube" && (
                      <>
                        <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 23.5 12a31 31 0 0 0-.5-4.8Z" />
                        <path d="m9.7 15.4 5.8-3.4-5.8-3.4v6.8Z" className="fill-slate-900" />
                      </>
                    )}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Shop links">
            <h2 className="mb-6 text-lg font-semibold">Shop</h2>
            <ul className="space-y-4 text-sm">
              <li><Link className={footerLinkClass} href="/products">All Products</Link></li>
              <li><Link className={footerLinkClass} href="/categories">Categories</Link></li>
              <li><Link className={footerLinkClass} href="/brands">Brands</Link></li>
              <li><Link className={footerLinkClass} href="/search?q=Electronics">Electronics</Link></li>
              <li><Link className={footerLinkClass} href="/search?q=Men%27s%20Fashion">Men&apos;s Fashion</Link></li>
              <li><Link className={footerLinkClass} href="/search?q=Women%27s%20Fashion">Women&apos;s Fashion</Link></li>
            </ul>
          </nav>

          <nav aria-label="Account links">
            <h2 className="mb-6 text-lg font-semibold">Account</h2>
            <ul className="space-y-4 text-sm">
              <li><Link className={footerLinkClass} href="/login">My Account</Link></li>
              <li><span className={footerLinkClass}>Order History</span></li>
              <li><Link className={footerLinkClass} href="/wishlist">Wishlist</Link></li>
              <li><span className={footerLinkClass}>Shopping Cart</span></li>
              <li><Link className={footerLinkClass} href="/login">Sign In</Link></li>
              <li><Link className={footerLinkClass} href="/register">Create Account</Link></li>
            </ul>
          </nav>

          <nav aria-label="Support links">
            <h2 className="mb-6 text-lg font-semibold">Support</h2>
            <ul className="space-y-4 text-sm">
              <li><a className={footerLinkClass} href="mailto:support@freshcart.com">Contact Us</a></li>
              <li><a className={footerLinkClass} href="mailto:support@freshcart.com?subject=Help">Help Center</a></li>
              <li><a className={footerLinkClass} href="mailto:support@freshcart.com?subject=Shipping%20Info">Shipping Info</a></li>
              <li><a className={footerLinkClass} href="mailto:support@freshcart.com?subject=Returns%20and%20Refunds">Returns &amp; Refunds</a></li>
              <li><span className={footerLinkClass}>Track Order</span></li>
            </ul>
          </nav>

          <nav aria-label="Legal links">
            <h2 className="mb-6 text-lg font-semibold">Legal</h2>
            <ul className="space-y-4 text-sm">
              <li><span className={footerLinkClass}>Privacy Policy</span></li>
              <li><span className={footerLinkClass}>Terms of Service</span></li>
              <li><span className={footerLinkClass}>Cookie Policy</span></li>
            </ul>
          </nav>
        </div>
      </div>

      <div className="border-t border-slate-800 bg-slate-900 px-5 py-5 text-sm text-slate-500 md:px-8">
        <div className="mx-auto flex max-w-[1800px] flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 FreshCart. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5" aria-label="Accepted payment methods">
            {["Visa", "Mastercard", "PayPal"].map((method) => (
              <span key={method} className="inline-flex items-center gap-2"><CreditCard className="size-4" />{method}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
