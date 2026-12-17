import { useEffect } from 'react'
import { X } from 'lucide-react'
import ProductRow from './ProductRow.jsx'

export default function CategoryPanel({ category, products, onClose, onCustomize, onAdd }) {
  useEffect(() => {
    if (!category) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKey)
    }
  }, [category, onClose])

  if (!category) return null
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ebony/80 p-0 backdrop-blur-sm sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label={category.title}>
      <div className="max-h-[85vh] w-full overflow-y-auto rounded-t-3xl border border-cocoa bg-ebony p-4 sm:max-w-2xl sm:rounded-3xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-cocoa bg-ebony pb-3">
          <div>
            <p className="text-[10px] uppercase tracking-[0.16em] text-ash">Shop by Category</p>
            <h2 className="mt-1 font-display text-xl text-gold">{category.title}</h2>
          </div>
          <button type="button" onClick={onClose} className="grid h-10 w-10 place-items-center rounded-full border border-cocoa text-gold" aria-label="Close category panel">
            <X size={20} />
          </button>
        </div>
        <div className="mt-4 grid gap-3">
          {products.map((product) => <ProductRow key={product.id} product={product} compact onCustomize={onCustomize} onAdd={onAdd} />)}
        </div>
      </div>
    </div>
  )
}
