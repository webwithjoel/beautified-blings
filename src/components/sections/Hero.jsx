import { MessageCircle, ShoppingBag } from 'lucide-react'
import { copy } from '../../data/copy.js'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[80vh] overflow-hidden bg-cover bg-center"
      style={{ backgroundImage: "linear-gradient(to bottom, rgba(15,6,6,.55), rgba(15,6,6,.82), rgba(15,6,6,.96)), url('/images/hero-ring.jpg')" }}
    >
      <div className="mx-auto flex min-h-[80vh] max-w-7xl items-end px-5 pb-16 pt-20 sm:items-center sm:pb-10">
        <div className="max-w-xl">
          <span className="absolute right-5 top-8 h-3 w-3 rotate-45 bg-gold-soft shadow-[0_0_18px_#FFE9A8]" aria-hidden="true" />
          <span className="absolute right-28 top-36 h-2 w-2 rotate-45 bg-gold shadow-[0_0_14px_#F2C94C]" aria-hidden="true" />
          <p className="mb-4 inline-block rounded-full border border-gold-deep/60 bg-ebony/80 px-4 py-2 text-xs font-bold text-gold">30% OFF EVERYTHING · Ends December 21</p>
          <h1 className="font-display text-4xl leading-[1.05] text-gold-soft sm:text-6xl">{copy.heroHeadline}</h1>
          <p className="mt-4 font-script text-2xl italic text-gold">{copy.heroTagline}</p>
          <p className="mt-5 max-w-lg text-sm leading-7 text-cream/85 sm:text-base">{copy.heroSub}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#categories" className="gold-gradient inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-ebony">
              <ShoppingBag size={18} /> Shop Now
            </a>
            <a href="https://wa.me/2348060128000?text=Hello%20Beautified%20Blings!" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-gold px-5 py-3 text-sm font-bold text-gold">
              <MessageCircle size={18} /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
