'use client'

import { useEffect, useRef } from 'react'
import { signOut, useSession } from 'next-auth/react'
import { usePathname, useRouter } from 'next/navigation'

import { useSetting } from '@context/SettingContext'
import { notifyError } from '@utils/toast'

// When the API refresh token no longer works, NextAuth keeps the old cookie and only sets
// `session.error`. Without this guard the visitor still looks logged in until checkout fails.
// Here we sign them out right away and send them to the login page, then back to the page they
// were on. The cart lives in localStorage and is deliberately left alone.
const MESSAGE = {
  th: 'เซสชันหมดอายุ กรุณาเข้าสู่ระบบอีกครั้ง',
  en: 'Your session has expired. Please log in again.',
}

// Login pages (avoid a loop) and the payment pages: never pull someone away from a QR code they are
// paying, because that page is what empties the cart and opens the order once the payment lands.
const AUTH_PATHS = ['/auth', '/login', '/register', '/forget-password', '/qrcodepayment', '/payment-success', '/order']

const SessionGuard = () => {
  const { data: session } = useSession()
  const { lang } = useSetting()
  const pathname = usePathname()
  const router = useRouter()
  const handled = useRef(false)

  useEffect(() => {
    if (session?.error !== 'RefreshAccessTokenError' || handled.current) return
    if (AUTH_PATHS.some((p) => pathname?.startsWith(p))) return

    handled.current = true

    const run = async () => {
      // redirect:false keeps the SPA (and the toast) alive; we navigate ourselves
      await signOut({ redirect: false })
      notifyError(MESSAGE[lang] || MESSAGE.th)

      const back = `${window.location.origin}${window.location.pathname}${window.location.search}`
      router.push(`/auth/login?redirectUrl=${encodeURIComponent(back)}`)
      router.refresh() // re-read the (now empty) session so the cart switches back to the guest cart
    }

    run()
  }, [session, pathname, lang, router])

  return null
}

export default SessionGuard
