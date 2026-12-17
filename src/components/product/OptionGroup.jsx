import { formatNaira } from '../../utils/format.js'
import { salePrice } from '../../utils/pricing.js'

export default function OptionGroup({ group, value, onChange, product }) {
  return (
    <fieldset className="mt-5">
      <legend className="flex items-center gap-2 font-display text-sm text-gold-soft">
        {group.label}
        {group.required && <span className="text-[10px] font-sans text-ash">Required</span>}
      </legend>
      {group.id === 'ringsize' && (
        <p className="mt-1 text-xs text-ash">Available in all sizes.</p>
      )}
      <div className="mt-3 flex flex-wrap gap-2">
        {group.choices.map((choice) => {
          const selected = value === choice.id
          return (
            <button
              key={choice.id}
              type="button"
              onClick={() => onChange(choice.id)}
              aria-pressed={selected}
              className={`min-h-11 rounded-xl border px-3 py-2 text-left text-xs transition ${
                selected ? 'border-gold bg-gold/10 text-gold-soft' : 'border-cocoa bg-ebony text-cream'
              }`}
            >
              {choice.swatch && (
                <span className="mr-2 inline-block h-3 w-3 rounded-full border border-cream/40" style={{ backgroundColor: choice.swatch }} />
              )}
              <span>{choice.label}</span>
              {choice.price && group.kind === 'variant' && (
                <span className="mt-1 block">
                  <span className="mr-2 text-ash line-through">{formatNaira(choice.price)}</span>
                  <strong className="text-gold">{formatNaira(salePrice(choice.price))}</strong>
                </span>
              )}
              {choice.price && group.kind === 'addon' && choice.price > 0 && (
                <span className="mt-1 block text-gold">+{formatNaira(choice.price)} original</span>
              )}
            </button>
          )
        })}
      </div>
      {group.id === 'ringsize' && product?.id === 'gift-set' && (
        <p className="mt-2 text-xs text-ash">Tell us your ring size for the set.</p>
      )}
    </fieldset>
  )
}
