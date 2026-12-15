"use client"

import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight, Headset, RotateCcw, ShieldCheck, Truck } from "lucide-react"

const slides = [
  {
    title: "Fresh Products Delivered\nto Your Door",
    subtitle: "Get 20% off your first order",
    primary: "Shop Now",
    secondary: "View Deals",
    href: "#featured-products",
    secondaryHref: "#featured-products",
  },
  {
    title: "Premium Quality\nGuaranteed",
    subtitle: "Fresh from farm to your table",
    primary: "Shop Now",
    secondary: "Learn More",
    href: "#featured-products",
    secondaryHref: "/categories",
  },
  {
    title: "Fast & Free Delivery",
    subtitle: "Same day delivery available",
    primary: "Order Now",
    secondary: "Delivery Info",
    href: "#featured-products",
    secondaryHref: "#store-benefits",
  },
]

const marketImage =
  "https://images.unsplash.com/photo-1586167699219-82479e3291bc?auto=format&fit=crop&w=2200&q=85"

const benefits = [
  { title: "Free Shipping", detail: "On orders over 500 EGP", Icon: Truck, color: "text-blue-500", tint: "bg-blue-50" },
  { title: "Secure Payment", detail: "100% secure transactions", Icon: ShieldCheck, color: "text-emerald-500", tint: "bg-emerald-50" },
  { title: "Easy Returns", detail: "14-day return policy", Icon: RotateCcw, color: "text-orange-500", tint: "bg-orange-50" },
  { title: "24/7 Support", detail: "Dedicated support team", Icon: Headset, color: "text-purple-500", tint: "bg-purple-50" },
]

export default function HomeHeroSlider() {
  const [activeSlide, setActiveSlide] = useState(0)
  const pointerStart = useRef<{ x: number; y: number } | null>(null)
  const swiped = useRef(false)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length)
    }, 6000)
    return () => window.clearInterval(timer)
  }, [])

  const slide = slides[activeSlide]
  const showPrevious = () => setActiveSlide((current) => (current - 1 + slides.length) % slides.length)
  const showNext = () => setActiveSlide((current) => (current + 1) % slides.length)

  function handlePointerDown(event: PointerEvent<HTMLElement>) {
    if (event.pointerType === "mouse" && event.button !== 0) return
    pointerStart.current = { x: event.clientX, y: event.clientY }
  }

  function handlePointerUp(event: PointerEvent<HTMLElement>) {
    const start = pointerStart.current
    pointerStart.current = null
    if (!start) return

    const deltaX = event.clientX - start.x
    const deltaY = event.clientY - start.y
    if (Math.abs(deltaX) < 50 || Math.abs(deltaX) < Math.abs(deltaY) * 1.2) return

    swiped.current = true
    if (deltaX < 0) showNext()
    else showPrevious()
    window.setTimeout(() => { swiped.current = false }, 0)
  }

  function handleClickCapture(event: MouseEvent<HTMLElement>) {
    if (!swiped.current) return
    event.preventDefault()
    event.stopPropagation()
  }

  return (
    <>
      <section
        aria-label="FreshCart highlights"
        aria-roledescription="carousel"
        className="relative flex min-h-[420px] touch-pan-y cursor-grab items-center overflow-hidden bg-emerald-700 bg-cover bg-center text-white active:cursor-grabbing md:min-h-[500px]"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => { pointerStart.current = null }}
        onClickCapture={handleClickCapture}
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(0, 190, 75, 0.94) 0%, rgba(0, 174, 71, 0.76) 42%, rgba(0, 135, 61, 0.58) 100%), url("${marketImage}")`,
        }}
      >
        <div className="mx-auto w-full max-w-[1800px] px-6 pb-20 pt-16 sm:px-10 md:px-16">
          <div key={activeSlide} className="max-w-xl animate-in fade-in duration-500">
            <h1 className="whitespace-pre-line text-4xl leading-tight font-bold tracking-tight md:text-5xl">{slide.title}</h1>
            <p className="mt-5 text-lg font-medium md:text-xl">{slide.subtitle}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={slide.href} className="rounded-lg bg-white px-7 py-3 font-semibold text-emerald-600 transition-colors hover:bg-emerald-50">
                {slide.primary}
              </Link>
              <Link href={slide.secondaryHref} className="rounded-lg border-2 border-white/70 bg-white/10 px-7 py-3 font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20">
                {slide.secondary}
              </Link>
            </div>
          </div>
        </div>

        <button type="button" onClick={showPrevious} aria-label="Previous slide" className="absolute top-1/2 left-5 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-emerald-600 shadow-md transition-transform hover:scale-105">
          <ArrowLeft className="size-6" />
        </button>
        <button type="button" onClick={showNext} aria-label="Next slide" className="absolute top-1/2 right-5 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-emerald-600 shadow-md transition-transform hover:scale-105">
          <ArrowRight className="size-6" />
        </button>

        <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2" aria-label="Choose slide">
          {slides.map((item, index) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setActiveSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={activeSlide === index ? "true" : undefined}
              className={`h-3 rounded-full transition-all ${activeSlide === index ? "w-10 bg-white" : "w-3 bg-white/55 hover:bg-white/80"}`}
            />
          ))}
        </div>
      </section>

      <section id="store-benefits" aria-label="Shopping benefits" className="bg-slate-50 px-5 py-8 md:px-8">
        <div className="mx-auto grid max-w-[1800px] grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {benefits.map(({ title, detail, Icon, color, tint }) => (
            <div key={title} className="flex min-h-[102px] items-center gap-4 rounded-2xl border border-slate-100 bg-white px-5 shadow-sm">
              <span className={`flex size-14 shrink-0 items-center justify-center rounded-full ${tint} ${color}`}>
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
    </>
  )
}
