'use client'

import type { ReactNode } from 'react'
import { StoreProvider } from './store'

export function EloraProviders({ children }: { children: ReactNode }) {
  return <StoreProvider>{children}</StoreProvider>
}
