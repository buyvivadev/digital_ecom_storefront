'use client'

import Link from 'next/link'
import { Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { Check, Mail } from 'lucide-react'

import { useSetting } from '@context/SettingContext'

// Shown right after a QR payment lands. No receipt here: the invoice (PDF) and, for digital
// products, the download links are sent to the customer's e-mail.
const text = {
  th: {
    eyebrow: 'ชำระเงินสำเร็จ',
    title: 'ขอบคุณสำหรับการสั่งซื้อ',
    order: 'เลขที่คำสั่งซื้อ',
    mailTitle: 'ตรวจสอบอีเมลของคุณ',
    mailBody:
      'ใบเสร็จรับเงิน (แนบไฟล์ PDF) และลิงก์ดาวน์โหลดสำหรับสินค้าดิจิทัลถูกส่งไปที่อีเมลแล้ว',
    mailHint: 'ถ้าไม่เห็นอีเมลภายในไม่กี่นาที ลองดูในกล่องสแปมหรือจดหมายขยะ',
    orders: 'ดูรายการสั่งซื้อ',
    shop: 'เลือกซื้อสินค้าต่อ',
  },
  en: {
    eyebrow: 'Payment successful',
    title: 'Thank you for your order',
    order: 'Order No',
    mailTitle: 'Check your email',
    mailBody:
      'Your receipt (PDF attached) and the download links for digital products have been sent to your email.',
    mailHint: "If you don't see it within a few minutes, check your spam folder.",
    orders: 'View my orders',
    shop: 'Continue shopping',
  },
}

const Content = () => {
  const params = useSearchParams()
  const invoice = params.get('invoice')
  const { lang } = useSetting()
  const { data: session } = useSession()
  const t = text[lang] || text.th
  const email = session?.user?.email

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-10 lg:py-24">
      <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#8BBB92]/50 bg-[#8BBB92]/15 text-[#8BBB92]">
        <Check className="h-7 w-7" aria-hidden="true" />
      </span>

      <p className="mt-8 text-sm font-medium text-[#8BBB92]">{t.eyebrow}</p>
      <h1 className="mt-2 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
        {t.title}
      </h1>

      {invoice && (
        <p className="mt-4 text-base text-gray-300">
          {t.order} <span className="font-semibold tabular-nums text-white">#{invoice}</span>
        </p>
      )}

      <div className="mt-10 flex gap-4 border-y border-white/10 py-7">
        <Mail className="mt-1 h-5 w-5 shrink-0 text-gray-400" aria-hidden="true" />
        <div className="min-w-0">
          <p className="text-base font-semibold text-white">{t.mailTitle}</p>
          {email && <p className="mt-1 break-all text-sm text-[#8BBB92]">{email}</p>}
          <p className="mt-3 text-sm leading-7 text-gray-300">{t.mailBody}</p>
          <p className="mt-1 text-sm leading-7 text-gray-400">{t.mailHint}</p>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/user/my-orders"
          className="inline-flex h-12 items-center justify-center rounded-xl bg-[#2A835F] px-6 text-sm font-medium text-white transition-[background-color,transform] duration-200 hover:bg-[#12544F] active:translate-y-px"
        >
          {t.orders}
        </Link>
        <Link
          href="/"
          className="inline-flex h-12 items-center justify-center rounded-xl border border-white/15 px-6 text-sm font-medium text-gray-200 transition-[border-color,color,transform] duration-200 hover:border-[#8BBB92]/60 hover:text-white active:translate-y-px"
        >
          {t.shop}
        </Link>
      </div>
    </div>
  )
}

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={null}>
      <Content />
    </Suspense>
  )
}
