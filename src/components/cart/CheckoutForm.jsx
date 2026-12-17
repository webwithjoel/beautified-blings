import { useState } from 'react'
import { readStorage, writeStorage } from '../../utils/storage.js'

export default function CheckoutForm({ onSubmit }) {
  const [values, setValues] = useState(() => readStorage('beautified-blings-checkout', {
    name: '', phone: '', country: '', city: '', address: '', note: '',
  }))
  const [errors, setErrors] = useState({})

  const change = (field, value) => {
    const next = { ...values, [field]: value }
    setValues(next)
    writeStorage('beautified-blings-checkout', next)
  }

  const submit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    for (const field of ['name', 'phone', 'country', 'city', 'address']) {
      if (!values[field].trim()) nextErrors[field] = 'Required'
    }
    setErrors(nextErrors)
    if (!Object.keys(nextErrors).length) onSubmit(values)
  }

  const fields = [
    ['name', 'Name', 'text'],
    ['phone', 'Phone', 'tel'],
    ['country', 'Country', 'text'],
    ['city', 'City', 'text'],
  ]

  return (
    <form onSubmit={submit} noValidate className="mt-5 grid gap-3">
      {fields.map(([field, label, type]) => (
        <label key={field} className="text-xs font-bold text-cream">
          {label}
          {field === 'phone' && <span className="ml-2 font-normal text-ash">(include country code)</span>}
          <input
            type={type}
            value={values[field]}
            onChange={(event) => change(field, event.target.value)}
            aria-invalid={Boolean(errors[field])}
            className="mt-2 h-11 w-full rounded-xl border border-cocoa bg-ebony px-3 text-sm font-normal text-cream"
          />
          {errors[field] && <span className="mt-1 block text-velvet">{errors[field]}</span>}
        </label>
      ))}
      <label className="text-xs font-bold text-cream">
        Full delivery address
        <textarea
          rows="3"
          value={values.address}
          onChange={(event) => change('address', event.target.value)}
          aria-invalid={Boolean(errors.address)}
          className="mt-2 w-full resize-none rounded-xl border border-cocoa bg-ebony px-3 py-3 text-sm font-normal text-cream"
        />
        {errors.address && <span className="mt-1 block text-velvet">{errors.address}</span>}
      </label>
      <label className="text-xs font-bold text-cream">
        Order note <span className="font-normal text-ash">(optional)</span>
        <textarea
          rows="2"
          value={values.note}
          onChange={(event) => change('note', event.target.value)}
          className="mt-2 w-full resize-none rounded-xl border border-cocoa bg-ebony px-3 py-3 text-sm font-normal text-cream"
        />
      </label>
      <button type="submit" className="gold-gradient mt-2 rounded-xl px-5 py-4 text-sm font-bold text-ebony">
        Send Order on WhatsApp
      </button>
    </form>
  )
}
