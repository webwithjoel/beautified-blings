import { useState } from 'react'
import AnnouncementBar from './components/layout/AnnouncementBar.jsx'
import Header from './components/layout/Header.jsx'
import MenuDrawer from './components/layout/MenuDrawer.jsx'
import Footer from './components/layout/Footer.jsx'
import FloatingWhatsApp from './components/layout/FloatingWhatsApp.jsx'
import Hero from './components/sections/Hero.jsx'
import StatStrip from './components/sections/StatStrip.jsx'
import CategoryCards from './components/sections/CategoryCards.jsx'
import Authenticate from './components/sections/Authenticate.jsx'
import Featured from './components/sections/Featured.jsx'
import Wholesale from './components/sections/Wholesale.jsx'
import About from './components/sections/About.jsx'
import Delivery from './components/sections/Delivery.jsx'
import FinalCta from './components/sections/FinalCta.jsx'
import ProductModal from './components/product/ProductModal.jsx'
import CartDrawer from './components/cart/CartDrawer.jsx'
import SearchOverlay from './components/layout/SearchOverlay.jsx'
import { useCart } from './context/CartContext.jsx'
import { useUi } from './context/UiContext.jsx'
import { missingRequired } from './utils/pricing.js'

export default function App() {
  const [modalProduct, setModalProduct] = useState(null)
  const { addLine, itemCount } = useCart()
  const {
    menuOpen, setMenuOpen,
    searchOpen, setSearchOpen,
    cartOpen, setCartOpen,
    modalOrDrawerOpen,
  } = useUi()

  const openCustomize = (product) => setModalProduct(product)
  const addToCart = (line) => {
    addLine(line)
    setModalProduct(null)
  }
  const cardAdd = (product, qty = 1) => {
    if (missingRequired(product, {})) openCustomize(product)
    else addLine({ product, selections: {}, qty, note: '' })
  }
  return (
    <div className="min-h-screen bg-ebony text-cream">
      <AnnouncementBar />
      <Header onMenu={() => setMenuOpen(true)} onSearch={() => setSearchOpen(true)} onCart={() => setCartOpen(true)} itemCount={itemCount} />
      <MenuDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />
      <main>
        <Hero />
        <StatStrip />
        <CategoryCards onCustomize={openCustomize} onAdd={cardAdd} />
        <Authenticate />
        <Featured onCustomize={openCustomize} onAdd={cardAdd} />
        <Wholesale />
        <About />
        <Delivery />
        <FinalCta />
      </main>
      <Footer />
      {!modalOrDrawerOpen && !modalProduct && <FloatingWhatsApp />}
      <SearchOverlay key={searchOpen ? 'search-open' : 'search-closed'} open={searchOpen} onClose={() => setSearchOpen(false)} onCustomize={openCustomize} />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      <ProductModal key={modalProduct?.id || 'closed'} product={modalProduct} onClose={() => setModalProduct(null)} onAdd={addToCart} />
    </div>
  )
}
