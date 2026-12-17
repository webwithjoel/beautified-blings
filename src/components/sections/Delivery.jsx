import { MapPin, Globe2 } from 'lucide-react'
import { copy } from '../../data/copy.js'

export default function Delivery() {
  return (
    <section id="delivery" className="bg-onyx px-5 py-16">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center font-display text-3xl text-gold">{copy.deliveryTitle}</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <article className="rounded-2xl border border-cocoa bg-ebony p-6">
            <MapPin className="text-gold" />
            <h3 className="mt-4 font-display text-lg text-gold-soft">{copy.localTitle}</h3>
            <p className="mt-3 text-sm leading-7 text-ash">Lagos, Ibadan and Abuja. {copy.localBody}</p>
          </article>
          <article className="rounded-2xl border border-cocoa bg-ebony p-6">
            <Globe2 className="text-gold" />
            <h3 className="mt-4 font-display text-lg text-gold-soft">{copy.internationalTitle}</h3>
            <p className="mt-3 text-sm leading-7 text-ash">{copy.internationalBody}</p>
          </article>
        </div>
      </div>
    </section>
  )
}
