import { useEffect, useRef, useState } from 'react'
import { Search, X, MessageCircle } from 'lucide-react'
import { products } from '../../data/products.js'
import { optionGroups } from '../../data/options.js'
import { categories } from '../../data/categories.js'
import { unitOriginal, unitSale } from '../../utils/pricing.js'
import PriceTag from '../product/PriceTag.jsx'
import TesterBadge from '../product/TesterBadge.jsx'

export default function SearchOverlay({ open, onClose, onCustomize }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 0)
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [open, onClose])

  if (!open) return null
  const normalized = query.trim().toLowerCase()
  const matches = normalized ? products.filter((product) => {
    const category = categories.find((item) => item.id === product.category)?.title || ''
    const options = product.groups?.flatMap((groupId) =>
      optionGroups[groupId]?.choices.map((choice) => choice.label) || [],
    ).join(' ') || ''
    return `${product.name} ${category} ${options}`.toLowerCase().includes(normalized)
  }) : []

  return (
    <div className="fixed inset-0 z-[70] overflow-y-auto bg-ebony" role="dialog" aria-modal="true" aria-label="Search products">
      <div className="mx-auto max-w-3xl px-4 py-4">
        <div className="flex h-12 items-center gap-3 rounded-2xl border border-cocoa bg-onyx px-3">
          <Search size={20} className="text-gold" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search products, categories or styles"
            className="h-full min-w-0 flex-1 bg-transparent text-sm text-cream outline-none"
            aria-label="Search products"
          />
          <button type="button" onClick={onClose} className="grid h-9 w-9 place-items-center text-gold" aria-label="Close search">
            <X size={20} />
          </button>
        </div>
        {normalized && (
          <div className="mt-5 grid gap-3">
            {matches.map((product) => (
              <article key={product.id} className="flex gap-3 rounded-2xl border border-cocoa bg-onyx p-3">
                <img src={`/images/${product.image}`} alt="" className="h-20 w-20 rounded-xl object-cover" />
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-sm text-gold-soft">{product.name}</h3>
                  {product.tester && <div className="mt-1"><TesterBadge /></div>}
                  <div className="mt-2"><PriceTag original={unitOriginal(product)} sale={unitSale(product)} compact /></div>
                  <button type="button" onClick={() => { onCustomize(product); onClose() }} className="mt-2 text-xs font-bold text-gold">
                    {product.groups.length ? 'Customize' : 'Add to Cart'}
                  </button>
                </div>
              </article>
            ))}
            {!matches.length && (
              <div className="py-16 text-center">
                <p className="text-sm text-ash">No matches found.</p>
                <a href="https://wa.me/2348060128000?text=Hello%20Beautified%20Blings%2C%20I%20cannot%20find%20a%20piece." target="_blank" rel="noreferrer" className="gold-gradient mt-5 inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-ebony">
                  <MessageCircle size={18} /> Can't find it? Ask us on WhatsApp
                </a>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
