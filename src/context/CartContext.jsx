/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from 'react'
import { readStorage, writeStorage } from '../utils/storage.js'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [lines, setLines] = useState(() => readStorage('beautified-blings-cart', []))

  useEffect(() => {
    writeStorage('beautified-blings-cart', lines)
  }, [lines])

  const addLine = (line) => {
    setLines((current) => {
      const matchIndex = current.findIndex((item) =>
        item.product.id === line.product.id &&
        JSON.stringify(item.selections) === JSON.stringify(line.selections) &&
        item.note === line.note,
      )
      if (matchIndex >= 0) {
        return current.map((item, index) => index === matchIndex ? { ...item, qty: Math.min(99, item.qty + line.qty) } : item)
      }
      return [...current, { ...line, id: `${line.product.id}-${Date.now()}-${Math.random()}` }]
    })
  }

  const updateQty = (id, qty) => setLines((current) => current.map((line) => line.id === id ? { ...line, qty: Math.min(99, Math.max(1, qty)) } : line))
  const removeLine = (id) => setLines((current) => current.filter((line) => line.id !== id))
  const clearCart = () => setLines([])
  const itemCount = lines.reduce((sum, line) => sum + line.qty, 0)

  return (
    <CartContext.Provider value={{ lines, addLine, updateQty, removeLine, clearCart, itemCount }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  return useContext(CartContext)
}
