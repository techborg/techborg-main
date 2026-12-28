import React from 'react'
import ProductCard from './ProductCard'

export default function ProductGrid({ products }) {
  return (
    <section className="wrap block" id="products">
      <p className="label">Platform directory</p>
      <h2>Products and Platforms</h2>
      <div className="grid four">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}
