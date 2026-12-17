import { MessageCircle, ShoppingBag } from 'lucide-react'
import { copy } from '../../data/copy.js'

export default function FinalCta() {
  return (
    <section className="border-y border-gold-deep/30 px-5 py-16 text-center">
      <h2 className="font-display text-3xl text-gold sm:text-4xl">{copy.finalTitle}</h2>
      <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-ash">{copy.finalSub}</p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <a href="https://wa.me/2348060128000?text=Hello%20Beautified%20Blings!" target="_blank" rel="noreferrer" className="gold-gradient inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-ebony">
          <MessageCircle size={18} /> Chat on WhatsApp
        </a>
        <a href="#categories" className="inline-flex items-center gap-2 rounded-xl border border-gold px-5 py-3 text-sm font-bold text-gold">
          <ShoppingBag size={18} /> Shop Now
        </a>
      </div>
    </section>
  )
}
