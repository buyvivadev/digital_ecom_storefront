import React from 'react'
import { getLineInfo } from '@lib/line'
import Image from 'next/image'
import { FiMail } from 'react-icons/fi'
import { SiLine } from 'react-icons/si'
import { cookies } from 'next/headers'

import Label from '@components/form/Label'
import { showingTranslateValue } from '@lib/translate'
import PageHeader from '@components/header/PageHeader'
import CMSkeletonTwo from '@components/preloader/CMSkeleton'
import { getStoreCustomizationSetting } from '@services/SettingServices'

export const metadata = {
  title: 'Contact Us',
  description: 'Get in touch with us! Find our contact information and fill out our contact form.',
}

const ContactUs = async () => {
  const { storeCustomizationSetting, error } = await getStoreCustomizationSetting()
  const contact_us = storeCustomizationSetting?.contact_us

  const cookieStore = await cookies()
  const lang = cookieStore.get('_lang')?.value ?? 'th'

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/setting/global`, {
    next: { revalidate: 10 },
  })
  const storeInfo = await res.json()

  const t = {
    email: lang === 'th' ? 'อีเมล' : 'Email Us',
    line: lang === 'th' ? 'Line OA' : 'Line OA',
    address: lang === 'th' ? 'ที่อยู่' : 'Location',
    namePlaceholder: lang === 'th' ? 'ชื่อของคุณ' : 'Enter Your Name',
    emailPlaceholder: lang === 'th' ? 'อีเมลของคุณ' : 'Enter Your Email',
    subjectPlaceholder: lang === 'th' ? 'หัวข้อ' : 'Enter Your Subject',
    messagePlaceholder: lang === 'th' ? 'ข้อความของคุณ' : 'Write your message here',
    messageLabel: lang === 'th' ? 'ข้อความ' : 'Message',
    sendButton: lang === 'th' ? 'ส่งข้อความ' : 'Send Message',
  }

  return (
    <div>
      <PageHeader headerBg={contact_us?.header_bg} title={contact_us?.title} />

      <div className="mx-auto max-w-screen-2xl px-4 py-12 sm:px-10 lg:py-20">
        <ul className="max-w-3xl divide-y divide-white/10 border-y border-white/10">
          {/* Email */}
          <li>
            <a
              href={`mailto:${storeInfo?.email}`}
              className="group flex items-center gap-5 py-8 transition-colors"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/10 text-xl text-[#8BBB92] transition-colors group-hover:border-[#8BBB92]/60">
                <FiMail />
              </span>
              <span className="min-w-0">
                <span className="block text-sm text-gray-400">{t.email}</span>
                <span className="mt-1 block truncate text-lg font-medium text-white transition-colors group-hover:text-[#8BBB92] sm:text-xl">
                  {storeInfo?.email}
                </span>
              </span>
            </a>
          </li>

          {/* LINE */}
          <li>
            <a
              href={getLineInfo(storeInfo?.line_id).url}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-5 py-8 transition-colors"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/10 text-xl text-[#06C755] transition-colors group-hover:border-[#06C755]/60">
                <SiLine />
              </span>
              <span className="min-w-0">
                <span className="block text-sm text-gray-400">{t.line}</span>
                <span className="mt-1 block truncate text-lg font-medium text-white transition-colors group-hover:text-[#8BBB92] sm:text-xl">
                  {getLineInfo(storeInfo?.line_id).id}
                </span>
              </span>
            </a>
          </li>
        </ul>
      </div>
    </div>
  )
}

export default ContactUs
