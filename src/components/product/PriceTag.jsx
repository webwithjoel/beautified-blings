import { formatNaira } from '../../utils/format.js'

export default function PriceTag({ original, sale, compact = false }) {
  return (
    <div className={`flex flex-wrap items-center gap-2 ${compact ? 'text-sm' : ''}`}>
      <span className="text-ash line-through decoration-gold-deep">{formatNaira(original)}</span>
      <strong className="font-bold text-gold">{formatNaira(sale)}</strong>
      <span className="rounded-full bg-velvet px-2 py-1 text-[10px] font-bold text-cream">-30%</span>
    </div>
  )
}
