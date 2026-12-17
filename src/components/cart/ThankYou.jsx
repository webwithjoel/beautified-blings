import { ExternalLink } from 'lucide-react'

export default function ThankYou({ link, onDone }) {
  return (
    <div className="fixed inset-0 z-[80] grid place-items-center bg-ebony/95 px-5" role="dialog" aria-modal="true" aria-label="Thank you">
      <div className="max-w-sm text-center">
        <p className="font-display text-2xl text-gold">Thank you for your order.</p>
        <p className="mt-3 text-sm leading-7 text-ash">Opening WhatsApp now to send your order.</p>
        <a href={link} target="_blank" rel="noreferrer" onClick={onDone} className="gold-gradient mt-7 inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-ebony">
          <ExternalLink size={18} /> Open WhatsApp now
        </a>
      </div>
    </div>
  )
}
