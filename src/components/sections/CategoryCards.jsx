import { useState } from 'react'
import { ArrowRight, Search } from 'lucide-react'
import { categories } from '../../data/categories.js'
import { products } from '../../data/products.js'
import { copy } from '../../data/copy.js'
import { formatNaira } from '../../utils/format.js'
import { fromPrice } from '../../utils/pricing.js'
import CategoryPanel from '../product/CategoryPanel.jsx'

export default function CategoryCards({ onSearch, onCustomize, onAdd }) {
  const [selected, setSelected] = useState(null)

  const categoryMinimum = (category) => {
    const matches = products.filter((product) => product.category === category.id)
    return Math.min(...matches.map((product) => fromPrice(product)))
  }

  return (
    <section id="categories" className="mx-auto max-w-7xl px-5 py-16">
      <div className="text-center">
        <h2 className="font-display text-3xl text-gold sm:text-4xl">{copy.categoriesTitle}</h2>
        <p className="mt-3 text-sm text-ash">{copy.categoriesSub}</p>
      </div>
      <button type="button" onClick={onSearch} className="mt-8 flex h-12 w-full items-center gap-3 rounded-2xl border border-cocoa bg-onyx px-4 text-left text-sm text-ash">
        <Search size={18} className="text-gold" />
        Search products and styles
      </button>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <button
            key={category.id}
            type="button"
            onClick={() => setSelected(category)}
            className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-cocoa text-left shadow-[0_0_22px_rgba(242,201,76,0.03)]"
          >
            <img src={`/images/${category.image}`} alt="" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
            <div className="absolute inset-0 bg-gradient-to-t from-ebony via-ebony/70 to-ebony/10" />
            <div className="absolute inset-x-0 bottom-0 p-5">
              <h3 className="font-display text-lg text-gold-soft">{category.title}</h3>
              <p className="mt-1 text-xs text-cream/80">{category.description}</p>
              <div className="mt-3 flex items-end justify-between">
                <p className="text-sm font-bold text-gold">From {formatNaira(categoryMinimum(category))}</p>
                <span className="grid h-10 w-10 place-items-center rounded-full border border-gold-deep bg-ebony/80 text-gold">
                  <ArrowRight size={18} />
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>
      <CategoryPanel
        category={selected}
        products={selected ? products.filter((product) => product.category === selected.id) : []}
        onClose={() => setSelected(null)}
        onCustomize={onCustomize}
        onAdd={onAdd}
      />
    </section>
  )
}
