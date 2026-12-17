import { useEffect } from 'react'
import { Camera, MessageCircle, X } from 'lucide-react'

export default function MenuDrawer({ open, onClose }) {
  useEffect(() => {
    if (!open) return
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [open, onClose])

  if (!open) return null
  const links = [
    ['Shop by Category', '#categories'],
    ['How We Authenticate', '#authenticate'],
    ['Featured', '#featured'],
    ['Wholesale', '#wholesale'],
    ['About', '#about'],
    ['Delivery', '#delivery'],
  ]
  return (
    <div className="fixed inset-0 z-50 bg-ebony/80 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="Menu">
      <aside className="h-full w-[min(88vw,360px)] border-r border-gold-deep/40 bg-onyx p-5">
        <div className="flex items-center justify-between">
          <img src="/images/logo-full.png" alt="Beautified Blings" className="h-16 object-contain" />
          <button type="button" onClick={onClose} className="grid h-10 w-10 place-items-center rounded-full border border-cocoa text-gold" aria-label="Close menu">
            <X size={20} />
          </button>
        </div>
        <nav className="mt-7 grid">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={onClose} className="border-b border-cocoa py-4 font-display text-sm text-gold-soft">{label}</a>
          ))}
        </nav>
        <a href="https://wa.me/2348060128000?text=Hello%20Beautified%20Blings!" target="_blank" rel="noreferrer" className="gold-gradient mt-7 flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold text-ebony">
          <MessageCircle size={18} /> Chat on WhatsApp
        </a>
        <a href="https://instagram.com/beautifiedblingz" target="_blank" rel="noreferrer" className="mt-4 flex items-center justify-center gap-2 text-sm text-gold">
          <Camera size={18} /> @beautifiedblingz
        </a>
        <p className="mt-6 text-center text-xs text-ash">Worldwide delivery</p>
      </aside>
    </div>
  )
}
