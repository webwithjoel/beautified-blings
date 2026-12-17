import { Minus, Plus } from 'lucide-react'

export default function QuantityCounter({ value = 1, onChange, label = 'Quantity' }) {
  const setValue = (next) => onChange?.(Math.min(99, Math.max(1, next)))

  return (
    <div className="flex items-center rounded-xl border border-cocoa">
      <button type="button" className="grid h-10 w-10 place-items-center text-gold" onClick={() => setValue(value - 1)} aria-label={`Decrease ${label}`}>
        <Minus size={16} />
      </button>
      <input
        className="h-10 w-12 border-x border-cocoa bg-transparent text-center text-sm text-cream"
        type="number"
        min="1"
        max="99"
        value={value}
        onChange={(event) => setValue(Number(event.target.value))}
        aria-label={label}
      />
      <button type="button" className="grid h-10 w-10 place-items-center text-gold" onClick={() => setValue(value + 1)} aria-label={`Increase ${label}`}>
        <Plus size={16} />
      </button>
    </div>
  )
}
