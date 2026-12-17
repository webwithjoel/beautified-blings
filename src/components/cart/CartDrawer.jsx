import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { useCart } from '../../context/CartContext.jsx'
import { cartTotals } from '../../utils/pricing.js'
import { formatNaira } from '../../utils/format.js'
import { copy } from '../../data/copy.js'
import { buildOrderMessage, whatsappLink } from '../../utils/whatsapp.js'
import CartLine from './CartLine.jsx'
import CheckoutForm from './CheckoutForm.jsx'
import ThankYou from './ThankYou.jsx'

export default function CartDrawer({ open, onClose }) {
  const { lines, updateQty, removeLine } = useCart()
  const [thankYouLink, setThankYouLink] = useState('')
  const closeRef = useRef(null)
  const totals = cartTotals(lines)

  useEffect(() => {
    if (!open) return
    closeRef.current?.focus()
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [open, onClose])

  useEffect(() => {
    if (!thankYouLink) return
    const timer = window.setTimeout(() => window.open(thankYouLink, '_blank', 'noopener,noreferrer'), 2500)
    return () => window.clearTimeout(timer)
  }, [thankYouLink])

  if (!open) return null

  const submitCheckout = (checkout) => {
    const message = buildOrderMessage(lines, checkout)
    setThankYouLink(whatsappLink(message))
  }

  return (
    <>
      <div className="fixed inset-0 z-50 bg-ebony/80 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="Shopping cart">
        <aside className="ml-auto h-full w-full overflow-y-auto border-l border-cocoa bg-onyx sm:w-[440px]">
          <div className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-gold-deep/40 bg-onyx px-4">
            <h2 className="font-display text-lg text-gold">Your Cart</h2>
            <button ref={closeRef} type="button" onClick={onClose} className="grid h-10 w-10 place-items-center rounded-full border border-cocoa text-gold" aria-label="Close cart">
              <X size={20} />
            </button>
          </div>
          <div className="p-4">
            {!lines.length ? (
              <div className="py-16 text-center text-sm leading-7 text-ash">{copy.emptyCart}</div>
            ) : (
              <>
                <div className="grid gap-3">
                  {lines.map((line) => <CartLine key={line.id} line={line} onQty={updateQty} onRemove={removeLine} />)}
                </div>
                <div className="mt-5 rounded-2xl border border-cocoa bg-ebony p-4">
                  <div className="flex justify-between text-sm text-ash"><span>Original total</span><span className="line-through">{formatNaira(totals.original)}</span></div>
                  <div className="mt-2 flex justify-between text-sm text-cream"><span>You save (30%)</span><strong className="text-gold">{formatNaira(totals.saved)}</strong></div>
                  <div className="mt-4 flex items-end justify-between border-t border-cocoa pt-4"><span className="font-display text-gold-soft">Total</span><strong className="text-xl text-gold">{formatNaira(totals.sale)}</strong></div>
                </div>
                <p className="mt-4 text-xs text-ash">Worldwide delivery. Delivery details are filled in below.</p>
                <CheckoutForm onSubmit={submitCheckout} />
              </>
            )}
          </div>
        </aside>
      </div>
      {thankYouLink && <ThankYou link={thankYouLink} onDone={() => setThankYouLink('')} />}
    </>
  )
}
