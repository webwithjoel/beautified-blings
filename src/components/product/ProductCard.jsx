import { useState } from 'react'
import QuantityCounter from './QuantityCounter.jsx'
import PriceTag from './PriceTag.jsx'
import TesterBadge from './TesterBadge.jsx'
import { salePrice, unitOriginal } from '../../utils/pricing.js'
import { categories } from '../../data/categories.js'

export default function ProductCard({ product, onCustomize, onAdd }) {
  const [qty, setQty] = useState(1)
  const category = categories.find((item) => item.id === product.category)
  const original = unitOriginal(product) * qty
  const sale = salePrice(original)

  return (
    <article className="overflow-hidden rounded-2xl border border-cocoa bg-onyx shadow-[0_0_24px_rgba(242,201,76,0.04)]">
      <div className="relative aspect-[4/5] overflow-hidden bg-cocoa">
        <img src={`/images/${product.image}`} alt={product.name} className="h-full w-full object-cover" />
        {product.tester && <div className="absolute left-2 top-2"><TesterBadge /></div>}
      </div>
      <div className="p-3 sm:p-4">
        <p className="text-[10px] uppercase tracking-[0.16em] text-ash">{category?.title}</p>
        <h3 className="mt-1 min-h-12 font-display text-sm leading-snug text-gold-soft sm:text-base">{product.name}</h3>
        <p className="mt-2 line-clamp-2 text-xs leading-5 text-ash">{product.description}</p>
        <div className="mt-3"><PriceTag original={original} sale={sale} compact /></div>
        <div className="mt-3 flex items-center justify-between gap-2">
          <QuantityCounter value={qty} onChange={setQty} label={`Quantity for ${product.name}`} />
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button type="button" className="rounded-xl gold-gradient px-2 py-3 text-xs font-bold text-ebony" onClick={() => onAdd ? onAdd(product, qty) : onCustomize?.(product)}>
            Add to Cart
          </button>
          <button type="button" className="rounded-xl border border-gold-deep px-2 py-3 text-xs font-bold text-gold" onClick={() => onCustomize?.(product)}>
            Customize
          </button>
        </div>
      </div>
    </article>
  )
}
