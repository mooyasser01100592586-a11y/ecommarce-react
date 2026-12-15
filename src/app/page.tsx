import React from 'react'
import { Suspense } from 'react'
import HomeHeroSlider from '../components/mycomponents/HomeHeroSlider'
import HomeCategoryPromos from '../components/mycomponents/HomeCategoryPromos'
import FeaturedProducts from '../components/mycomponents/FeaturedProducts'

function FeaturedProductsFallback() {
  return (
    <div aria-label="Loading featured products" className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:grid-cols-5">
      {Array.from({ length: 5 }, (_, index) => (
        <div key={index} className="h-[360px] animate-pulse rounded-xl border border-slate-100 bg-slate-100" />
      ))}
    </div>
  )
}

export default function HomePage() {
  return (
    <>
      <HomeHeroSlider />
      <HomeCategoryPromos />
      <section id="featured-products" className="mx-auto max-w-[1800px] scroll-mt-36 px-5 py-8">
        <h2 className="mb-5 text-2xl font-bold text-slate-900">Featured Products</h2>
        <Suspense fallback={<FeaturedProductsFallback />}>
          <FeaturedProducts />
        </Suspense>
      </section>
    </>
  )
}

