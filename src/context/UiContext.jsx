/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from 'react'

const UiContext = createContext(null)

export function UiProvider({ children }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const modalOrDrawerOpen = menuOpen || searchOpen || cartOpen

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    if (modalOrDrawerOpen) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = previousOverflow
    return () => { document.body.style.overflow = previousOverflow }
  }, [modalOrDrawerOpen])

  return (
    <UiContext.Provider value={{
      menuOpen, setMenuOpen,
      searchOpen, setSearchOpen,
      cartOpen, setCartOpen,
      modalOrDrawerOpen,
    }}>
      {children}
    </UiContext.Provider>
  )
}

export function useUi() {
  return useContext(UiContext)
}
