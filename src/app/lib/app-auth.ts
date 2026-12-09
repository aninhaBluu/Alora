import 'server-only'

import config from '@payload-config'
import { cookies } from 'next/headers'
import { getPayload } from 'payload'

export async function getCurrentAppUser() {
  const token = (await cookies()).get('app-session')?.value
  if (!token) return null

  const payload = await getPayload({ config })
  const authHeaders = new Headers({ Authorization: `JWT ${token}` })
  const { user } = await payload.auth({ headers: authHeaders })
  return user?.collection === 'users' ? user : null
}

export async function setAppSession(token: string, exp?: number) {
  const store = await cookies()
  store.set('app-session', token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    expires: exp ? new Date(exp * 1000) : undefined,
  })
}

export async function clearAppSession() {
  const store = await cookies()
  store.delete('app-session')
}
