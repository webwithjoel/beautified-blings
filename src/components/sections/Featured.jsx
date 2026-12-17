import { featuredProducts } from '../../data/products.js'
import { copy } from '../../data/copy.js'
import ProductCard from '../product/ProductCard.jsx'

export default function Featured({ onCustomize, onAdd }) {
  return (
    <section id="featured" className="mx-auto max-w-7xl px-5 py-16">
      <div className="text-center">
        <h2 className="font-display text-3xl text-gold sm:text-4xl">{copy.featuredTitle}</h2>
        <p className="mt-3 text-sm text-ash">{copy.featuredSub}</p>
      </div>
      <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
        {featuredProducts.map((product) => <ProductCard key={product.id} product={product} onCustomize={onCustomize} onAdd={onAdd} />)}
      </div>
    </section>
  )
}
