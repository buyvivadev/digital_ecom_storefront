'use client'

import { useEffect, useRef } from 'react'
import { signOut } from 'next-auth/react'
import { useRouter } from 'next/navigation'

import { useSetting } from '@context/SettingContext'
import { notifyError } from '@utils/toast'

// The API said the access token is no longer valid ("Session expired" / 401) while a server page
// was loading its data. Sign out and send the visitor to the home page right away
// (the cart lives in localStorage and stays untouched).
const MESSAGE = {
  th: 'เซสชันหมดอายุ กรุณาเข้าสู่ระบบอีกครั้ง',
  en: 'Your session has expired. Please log in again.',
}

const SessionExpiredRedirect = () => {
  const router = useRouter()
  const { lang } = useSetting()
  const done = useRef(false)

  useEffect(() => {
    if (done.current) return
    done.current = true
    ;(async () => {
      try {
        await signOut({ redirect: false })
      } catch (e) {}
      notifyError(MESSAGE[lang] || MESSAGE.th)
      router.replace('/')
      router.refresh()
    })()
  }, [lang, router])

  return null
}

export default SessionExpiredRedirect
