'use client'

import { usePathname } from 'next/navigation'
import { Suspense } from 'react'
import { Layout } from './components'
import {
  Account,
  Brands,
  Cart,
  Categories,
  CategoryPage,
  Checkout,
  Community,
  Discover,
  Favorites,
  Home,
  NotFound,
  ProductPage,
  Routine,
  Shop,
} from './pages'

export function AppView() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#f5f1eb]" />}>
      <AppViewInner />
    </Suspense>
  )
}

function AppViewInner() {
  const pathname = usePathname()
  let page

  if (pathname === '/') page = <Home />
  else if (pathname === '/loja') page = <Shop />
  else if (pathname === '/categorias') page = <Categories />
  else if (pathname.startsWith('/categoria/')) page = <CategoryPage />
  else if (pathname.startsWith('/produto/')) page = <ProductPage />
  else if (pathname === '/descubra') page = <Discover />
  else if (pathname === '/rotina') page = <Routine />
  else if (pathname === '/marcas') page = <Brands />
  else if (pathname === '/comunidade') page = <Community />
  else if (pathname === '/favoritos') page = <Favorites />
  else if (pathname === '/carrinho') page = <Cart />
  else if (pathname === '/conta') page = <Account />
  else if (pathname === '/checkout') return <Checkout />
  else page = <NotFound />

  return <Layout>{page}</Layout>
}
