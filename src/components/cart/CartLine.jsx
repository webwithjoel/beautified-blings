import { Trash2 } from 'lucide-react'
import QuantityCounter from '../product/QuantityCounter.jsx'
import TesterBadge from '../product/TesterBadge.jsx'
import PriceTag from '../product/PriceTag.jsx'
import { lineOriginal, lineSale } from '../../utils/pricing.js'
import { selectedOptionsText } from '../../utils/whatsapp.js'
import { optionGroups } from '../../data/options.js'

export default function CartLine({ line, onQty, onRemove }) {
  let image = line.product.image
  for (const groupId of line.product.groups || []) {
    const choice = optionGroups[groupId]?.choices.find((item) => item.id === line.selections[groupId])
    if (choice?.image) image = choice.image
  }
  return (
    <article className="rounded-2xl border border-cocoa bg-ebony p-3">
      <div className="flex gap-3">
        <img src={`/images/${image}`} alt="" className="h-20 w-20 rounded-xl object-cover" />
        <div className="min-w-0 flex-1">
          <h3 className="font-display text-sm leading-snug text-gold-soft">{line.product.name}</h3>
          {selectedOptionsText(line.selections) && <p className="mt-1 text-[11px] leading-4 text-ash">{selectedOptionsText(line.selections)}</p>}
          {line.note && <p className="mt-1 line-clamp-1 text-[11px] text-cream/70">Note: {line.note}</p>}
          {line.product.tester && <div className="mt-2"><TesterBadge /></div>}
        </div>
        <button type="button" onClick={() => onRemove(line.id)} className="grid h-9 w-9 shrink-0 place-items-center text-ash" aria-label={`Remove ${line.product.name}`}>
          <Trash2 size={17} />
        </button>
      </div>
      <div className="mt-3 flex items-end justify-between gap-2">
        <QuantityCounter value={line.qty} onChange={(qty) => onQty(line.id, qty)} label={`Quantity for ${line.product.name}`} />
        <PriceTag original={lineOriginal(line.product, line.selections, line.qty)} sale={lineSale(line.product, line.selections, line.qty)} compact />
      </div>
    </article>
  )
}
