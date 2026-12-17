import { Menu, Search, ShoppingBag } from 'lucide-react'

export default function Header({ onMenu, onSearch, onCart, itemCount = 0 }) {
  return (
    <header className="sticky top-0 z-40 border-b border-gold-deep/40 bg-ebony/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <button type="button" onClick={onMenu} className="grid h-10 w-10 place-items-center text-gold" aria-label="Open menu">
          <Menu size={24} />
        </button>
        <a href="#" className="flex items-center gap-2" aria-label="Beautified Blings home">
          <img src="/images/logo-mark.png" alt="" className="h-9 w-auto" />
          <span className="hidden font-display text-xs font-bold tracking-[0.12em] text-gold min-[360px]:inline sm:text-sm">
            BEAUTIFIED BLINGS
          </span>
        </a>
        <div className="flex items-center">
          <button type="button" onClick={onSearch} className="grid h-10 w-10 place-items-center text-gold" aria-label="Search">
            <Search size={21} />
          </button>
          <button type="button" onClick={onCart} className="relative grid h-10 w-10 place-items-center text-gold" aria-label="Open cart">
            <ShoppingBag size={21} />
            <span className="absolute right-0 top-0 grid h-5 min-w-5 place-items-center rounded-full bg-velvet px-1 text-[10px] font-bold text-cream">{itemCount}</span>
          </button>
        </div>
      </div>
    </header>
  )
}
