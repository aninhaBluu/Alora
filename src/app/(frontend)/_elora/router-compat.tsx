'use client'

import NextLink from 'next/link'
import {
  useParams as useNextParams,
  usePathname,
  useRouter,
  useSearchParams as useNextSearchParams,
} from 'next/navigation'
import type { ComponentProps, ReactNode } from 'react'

export function Link({
  to,
  children,
  ...props
}: Omit<ComponentProps<typeof NextLink>, 'href'> & { to: string; children: ReactNode }) {
  return (
    <NextLink href={to} {...props}>
      {children}
    </NextLink>
  )
}

export function NavLink({
  to,
  children,
  end,
  ...props
}: Omit<ComponentProps<typeof NextLink>, 'href'> & {
  to: string
  children: ReactNode
  end?: boolean
}) {
  const pathname = usePathname()
  const active = end ? pathname === to : pathname.startsWith(to)
  return (
    <NextLink href={to} className={active ? 'active' : undefined} {...props}>
      {children}
    </NextLink>
  )
}

export function useNavigate() {
  const router = useRouter()
  return (to: string) => router.push(to)
}

export function useParams() {
  const raw = useNextParams()
  const segments = Array.isArray(raw.slug) ? raw.slug : []
  if (segments[0] === 'categoria') return { slug: segments[1] }
  if (segments[0] === 'produto') return { id: segments[1] }
  return raw as Record<string, string>
}

export function useSearchParams() {
  return [useNextSearchParams()] as const
}
