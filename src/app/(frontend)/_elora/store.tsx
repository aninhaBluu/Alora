'use client'

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { products } from './data'

type Store = {
  favorites: string[]
  cart: Record<string, number>
  routine: string[]
  toast: string
  toggleFavorite: (id: string) => void
  addCart: (id: string, qty?: number) => void
  updateCart: (id: string, qty: number) => void
  addRoutine: (id: string) => void
  removeRoutine: (id: string) => void
  routineToCart: () => void
}

const StoreContext = createContext<Store | null>(null)

function saved<T>(key: string, fallback: T): T {
  try {
    return JSON.parse(localStorage.getItem(key) || '') as T
  } catch {
    return fallback
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>(() => saved('elora-favorites', []))
  const [cart, setCart] = useState<Record<string, number>>(() => saved('elora-cart', {}))
  const [routine, setRoutine] = useState<string[]>([])
  const [toast, setToast] = useState('')

  useEffect(() => localStorage.setItem('elora-favorites', JSON.stringify(favorites)), [favorites])
  useEffect(() => localStorage.setItem('elora-cart', JSON.stringify(cart)), [cart])
  useEffect(() => {
    if (!toast) return
    const id = window.setTimeout(() => setToast(''), 2400)
    return () => window.clearTimeout(id)
  }, [toast])

  const flash = (message: string) => setToast(message)
  const value = useMemo<Store>(
    () => ({
      favorites,
      cart,
      routine,
      toast,
      toggleFavorite(id) {
        setFavorites((items) =>
          items.includes(id) ? items.filter((item) => item !== id) : [...items, id],
        )
        flash(favorites.includes(id) ? 'Removido dos favoritos' : 'Salvo nos favoritos')
      },
      addCart(id, qty = 1) {
        setCart((items) => ({ ...items, [id]: (items[id] || 0) + qty }))
        flash('Produto adicionado ao carrinho')
      },
      updateCart(id, qty) {
        setCart((items) => {
          const next = { ...items }
          if (qty <= 0) delete next[id]
          else next[id] = qty
          return next
        })
      },
      addRoutine(id) {
        setRoutine((items) => (items.includes(id) ? items : [...items, id]))
        flash('Produto adicionado à rotina')
      },
      removeRoutine(id) {
        setRoutine((items) => items.filter((item) => item !== id))
      },
      routineToCart() {
        setCart((items) => {
          const next = { ...items }
          routine.forEach((id) => {
            next[id] = (next[id] || 0) + 1
          })
          return next
        })
        flash(
          `${routine.length} ${
            routine.length === 1 ? 'item adicionado' : 'itens adicionados'
          } ao carrinho`,
        )
      },
    }),
    [cart, favorites, routine, toast],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export const useStore = () => {
  const value = useContext(StoreContext)
  if (!value) throw new Error('useStore precisa de StoreProvider')
  return value
}

export const cartProducts = (cart: Record<string, number>) =>
  Object.entries(cart).flatMap(([id, qty]) => {
    const product = products.find((item) => item.id === id)
    return product ? [{ product, qty }] : []
  })
