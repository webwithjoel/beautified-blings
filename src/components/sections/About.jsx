import { MessageCircle } from 'lucide-react'
import { copy } from '../../data/copy.js'

export default function About() {
  return (
    <section id="about" className="px-5 py-16">
      <div className="mx-auto grid max-w-5xl items-center gap-8 md:grid-cols-[280px_1fr]">
        <div className="rounded-3xl border border-gold-deep/70 p-2 shadow-[0_0_30px_rgba(242,201,76,0.08)]">
          <img src="/images/owner.jpg" alt="Princess, founder of Beautified Blings" className="aspect-[4/5] w-full rounded-2xl object-cover" />
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-deep">{copy.aboutTitle}</p>
          <h2 className="mt-2 font-display text-4xl text-gold">{copy.aboutName}</h2>
          <p className="mt-5 text-sm leading-7 text-ash">{copy.aboutBody}</p>
          <blockquote className="mt-6 border-l-2 border-gold pl-4 font-script text-2xl italic text-gold-soft">"{copy.aboutQuote}"</blockquote>
          <a href="https://wa.me/2348060128000?text=Hello%20Princess!" target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-2 rounded-xl border border-gold px-5 py-3 text-sm font-bold text-gold">
            <MessageCircle size={18} /> Chat with Princess
          </a>
        </div>
      </div>
    </section>
  )
}
