'use client'

import React from 'react'
import { FiCreditCard, FiDownload, FiMail } from 'react-icons/fi'
import { useSetting } from '@context/SettingContext'

const FeatureCard = () => {
  const { lang } = useSetting()

  // Fixed wording for a digital-product shop (no longer read from the store customization in the DB)
  const text = {
    th: ['รับไฟล์ทางอีเมลทันทีหลังชำระเงิน', 'ดาวน์โหลดผ่านลิงก์ปลอดภัย ไม่ต้องรอจัดส่ง', 'ชำระง่ายๆ ด้วยการสแกน QR PromptPay'],
    en: ['Get your files by email right after payment', 'Secure download link, no shipping wait', 'Pay easily by scanning a PromptPay QR'],
  }[lang] || []
  const t = (i, fallback) => text[i] || fallback

  const featurePromo = [
    { id: 1, title: t(0, 'รับไฟล์ทางอีเมลทันทีหลังชำระเงิน'), icon: FiMail },
    { id: 2, title: t(1, 'ดาวน์โหลดผ่านลิงก์ปลอดภัย ไม่ต้องรอจัดส่ง'), icon: FiDownload },
    { id: 3, title: t(2, 'ชำระง่ายๆ ด้วยการสแกน QR PromptPay'), icon: FiCreditCard },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mx-auto">
      {featurePromo.map((promo) => (
        <div
          key={promo.id}
          className="glass glass-hover rounded-2xl px-5 py-4 flex items-center justify-center gap-4"
        >
          <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-[#8BBB92]/15 ring-1 ring-[#8BBB92]/40">
            <promo.icon className="h-4 w-4 text-[#8BBB92]" aria-hidden="true" />
          </span>
          <span
            className="block text-sm font-medium leading-6 text-gray-100"
            suppressHydrationWarning
          >
            {promo.title}
          </span>
        </div>
      ))}
    </div>
  )
}

export default FeatureCard
