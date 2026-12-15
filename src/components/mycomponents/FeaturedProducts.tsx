import React from "react"
import ProductCard from "./ProductCard"
import { GetAllProducts } from "@/src/api/product.api"

export default async function FeaturedProducts() {
  const Response = await GetAllProducts()
  return (
    <div className="container mx-auto px-5 py-5">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:grid-cols-5">
        {Response.data.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}
