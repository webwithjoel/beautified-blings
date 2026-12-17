import { MessageCircle } from 'lucide-react'

export default function FloatingWhatsApp() {
  const href = 'https://wa.me/2348060128000?text=Hello%20Beautified%20Blings!'
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Beautified Blings on WhatsApp"
      className="fixed bottom-5 right-5 z-30 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg"
    >
      <MessageCircle size={28} fill="currentColor" />
    </a>
  )
}
