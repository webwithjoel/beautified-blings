import { ChevronRight } from 'lucide-react'
import PriceTag from './PriceTag.jsx'
import TesterBadge from './TesterBadge.jsx'
import { unitOriginal, unitSale, missingRequired } from '../../utils/pricing.js'

export default function ProductRow({ product, onCustomize, onAdd, compact = false }) {
  return (
    <article className="flex gap-3 rounded-2xl border border-cocoa bg-onyx p-3">
      <img src={`/images/${product.image}`} alt="" className="h-20 w-20 shrink-0 rounded-xl object-cover" />
      <div className="min-w-0 flex-1">
        <h3 className="font-display text-sm leading-snug text-gold-soft">{product.name}</h3>
        {!compact && <p className="mt-1 line-clamp-2 text-xs leading-5 text-ash">{product.description}</p>}
        {product.tester && <div className="mt-2"><TesterBadge /></div>}
        <div className="mt-2"><PriceTag original={unitOriginal(product)} sale={unitSale(product)} compact /></div>
        <button type="button" className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-gold" onClick={() => {
          if (missingRequired(product, {}) && onCustomize) onCustomize(product)
          else if (onAdd) onAdd(product, 1)
        }}>
          {missingRequired(product, {}) ? 'Customize' : 'Add to Cart'} <ChevronRight size={14} />
        </button>
      </div>
    </article>
  )
}
