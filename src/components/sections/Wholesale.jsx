import { MessageCircle } from 'lucide-react'
import { copy } from '../../data/copy.js'

export default function Wholesale() {
  const text = encodeURIComponent("Hello Beautified Blings! I'm interested in your wholesale and dropship deal. Please send me the details.")
  return (
    <section id="wholesale" className="px-5 py-16">
      <div className="mx-auto max-w-5xl rounded-3xl border border-gold-deep/40 bg-onyx px-5 py-10 text-center shadow-[0_0_40px_rgba(242,201,76,0.05)] sm:px-10">
        <h2 className="font-display text-3xl text-gold">{copy.wholesaleTitle}</h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-ash">{copy.wholesaleBody}</p>
        <a href={`https://wa.me/2348060128000?text=${text}`} target="_blank" rel="noreferrer" className="gold-gradient mt-7 inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-ebony">
          <MessageCircle size={18} /> {copy.wholesaleButton}
        </a>
      </div>
    </section>
  )
}
