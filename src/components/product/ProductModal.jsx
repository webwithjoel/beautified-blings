import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { optionGroups } from '../../data/options.js'
import { missingRequired, lineOriginal, lineSale } from '../../utils/pricing.js'
import QuantityCounter from './QuantityCounter.jsx'
import TesterBadge from './TesterBadge.jsx'
import OptionGroup from './OptionGroup.jsx'
import PriceTag from './PriceTag.jsx'

export default function ProductModal({ product, onClose, onAdd }) {
  const [selections, setSelections] = useState(() => product?.groups?.includes('band') ? { band: 'none' } : {})
  const [qty, setQty] = useState(1)
  const [note, setNote] = useState('')
  const [error, setError] = useState('')
  const closeRef = useRef(null)

  useEffect(() => {
    if (!product) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key !== 'Tab') return
      const dialog = document.querySelector('[data-product-modal]')
      const controls = dialog?.querySelectorAll('button:not([disabled]), input, textarea')
      if (!controls?.length) return
      const first = controls[0]
      const last = controls[controls.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKey)
    }
  }, [product, onClose])

  if (!product) return null

  let image = product.image
  for (const groupId of product.groups || []) {
    const group = optionGroups[groupId]
    const choice = group?.choices.find((item) => item.id === selections[groupId])
    if (choice?.image) image = choice.image
  }

  const original = lineOriginal(product, selections, qty)
  const sale = lineSale(product, selections, qty)

  const changeSelection = (groupId, choiceId) => {
    setSelections((current) => {
      const next = { ...current, [groupId]: choiceId }
      if (groupId === 'band' && choiceId !== 'add') delete next.bandsize
      return next
    })
    setError('')
  }

  const handleAdd = () => {
    const missing = missingRequired(product, selections)
    if (missing) {
      setError('Please choose the required options before adding to cart.')
      return
    }
    onAdd?.({ product, selections, qty, note })
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-ebony/85 backdrop-blur-sm sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label={`Customize ${product.name}`}>
      <div data-product-modal className="relative max-h-[92vh] w-full overflow-y-auto rounded-t-3xl border border-cocoa bg-onyx sm:max-w-3xl sm:rounded-3xl">
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-cocoa bg-onyx px-4 py-3">
          <h2 className="pr-4 font-display text-base text-gold-soft sm:text-lg">{product.name}</h2>
          <button ref={closeRef} type="button" onClick={onClose} className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-cocoa text-gold" aria-label="Close product modal">
            <X size={20} />
          </button>
        </div>
        <div className="grid md:grid-cols-[240px_1fr]">
          <div className="border-b border-cocoa p-4 md:border-b-0 md:border-r">
            <img src={`/images/${image}`} alt={product.name} className="aspect-square w-full rounded-2xl object-cover" />
            {product.tester && <div className="mt-3"><TesterBadge /></div>}
            <p className="mt-3 text-xs leading-5 text-ash">{product.description}</p>
          </div>
          <div className="px-4 pb-28 pt-1 sm:px-5">
            {product.groups?.filter((id) => id !== 'bandsize' || selections.band === 'add').map((groupId) => (
              <OptionGroup
                key={groupId}
                group={optionGroups[groupId]}
                value={selections[groupId]}
                onChange={(choiceId) => changeSelection(groupId, choiceId)}
                product={product}
              />
            ))}
            {selections.band === 'add' && (
              <OptionGroup
                group={optionGroups.bandsize}
                value={selections.bandsize}
                onChange={(choiceId) => changeSelection('bandsize', choiceId)}
                product={product}
              />
            )}
            <label className="mt-5 block">
              <span className="font-display text-sm text-gold-soft">Note</span>
              <textarea
                value={note}
                onChange={(event) => setNote(event.target.value)}
                rows="3"
                placeholder="Anything we should know? Preferred size, finish, gift message..."
                className="mt-3 w-full resize-none rounded-xl border border-cocoa bg-ebony px-3 py-3 text-sm text-cream placeholder:text-ash/70"
              />
            </label>
            <div className="mt-5">
              <p className="mb-2 font-display text-sm text-gold-soft">Quantity</p>
              <QuantityCounter value={qty} onChange={setQty} label="Product quantity" />
            </div>
            {error && <p className="mt-4 text-sm text-gold-soft">{error}</p>}
          </div>
        </div>
        <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-gold-deep/40 bg-ebony px-4 py-3 sm:absolute">
          <div className="mx-auto flex max-w-3xl items-center justify-between gap-3">
            <PriceTag original={original} sale={sale} />
            <button type="button" onClick={handleAdd} className="shrink-0 rounded-xl gold-gradient px-5 py-3 text-sm font-bold text-ebony">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
