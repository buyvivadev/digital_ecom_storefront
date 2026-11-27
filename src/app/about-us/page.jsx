import React from 'react'
import { getShopName } from '@lib/shopName'
import { cookies } from 'next/headers'
import PageHeader from '@components/header/PageHeader'
import { getStoreCustomizationSetting } from '@services/SettingServices'

export const metadata = {
  title: 'About Us',
  description: 'Get in touch with us! Find our contact information and fill out our contact form.',
}

const AboutUs = async () => {
  const shop = await getShopName()
  const { storeCustomizationSetting } = await getStoreCustomizationSetting()
  const about_us = storeCustomizationSetting?.about_us

  const cookieStore = await cookies()
  const lang = cookieStore.get('_lang')?.value ?? 'th'

  const content = {
    en: {
      card1Title: 'About Us',
      card1Desc:
        `Welcome to ${shop}, an online store specializing in modern gadgets and IT equipment to elevate your technology experience.`,
      card2Title: 'Our Values',
      card2Desc:
        `At ${shop}, we believe that good technology should make life easier, more efficient, and inspire its users. That's why we carefully select our products.`,
      card3Title: 'Our Mission',
      card3Desc:
        'Our mission is to bring new technology and innovation at accessible prices, with reliable service and the best shopping experience.',
      card4Title: 'Our Promise',
      card4Desc:
        'We are not just an online store — we are a platform driven by technology, trust, and customer satisfaction.',
    },
    th: {
      card1Title: 'เกี่ยวกับเรา',
      card1Desc:
        `ยินดีต้อนรับสู่ ${shop} ร้านค้าออนไลน์ที่คัดสรรสินค้าแกดเจ็ตและอุปกรณ์ไอทีที่ทันสมัย เพื่อยกระดับประสบการณ์การใช้เทคโนโลยีของคุณ`,
      card2Title: 'คุณค่าของเรา',
      card2Desc:
        `ที่ ${shop} เราเชื่อว่าเทคโนโลยีที่ดีควรช่วยให้ชีวิตง่ายขึ้น มีประสิทธิภาพมากขึ้น และสร้างแรงบันดาลใจให้กับผู้ใช้งาน`,
      card3Title: 'พันธกิจของเรา',
      card3Desc:
        'พันธกิจของเราคือการนำเสนอเทคโนโลยีและนวัตกรรมใหม่ ๆ ในราคาที่เข้าถึงได้ พร้อมบริการที่น่าเชื่อถือและประสบการณ์การซื้อสินค้าที่ดีที่สุด',
      card4Title: 'คำมั่นสัญญาของเรา',
      card4Desc:
        'เราไม่ใช่แค่ร้านค้าออนไลน์ แต่คือแพลตฟอร์มที่ขับเคลื่อนด้วยเทคโนโลยี ความไว้วางใจ และความพึงพอใจของลูกค้า',
    },
  }[lang] || {
    card1Title: 'About Us',
    card1Desc: `Welcome to ${shop}.`,
    card2Title: 'Our Values',
    card2Desc: '',
    card3Title: 'Our Mission',
    card3Desc: '',
    card4Title: 'Our Promise',
    card4Desc: '',
  }

  const cards = [
    {
      title: content.card1Title,
      desc: content.card1Desc,
      iconBg: 'bg-emerald-100',
      iconColor: 'text-emerald-700',
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M13 16h-1v-4h-1m1-4h.01M12 2a10 10 0 100 20A10 10 0 0012 2z"
          />
        </svg>
      ),
    },
    {
      title: content.card2Title,
      desc: content.card2Desc,
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-700',
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
          />
        </svg>
      ),
    },
    {
      title: content.card3Title,
      desc: content.card3Desc,
      iconBg: 'bg-amber-100',
      iconColor: 'text-amber-700',
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m1.636-6.364l.707.707M12 21v-1M7.05 18.95l.707-.707M16.95 18.95l-.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z"
          />
        </svg>
      ),
    },
    {
      title: content.card4Title,
      desc: content.card4Desc,
      iconBg: 'bg-pink-100',
      iconColor: 'text-pink-700',
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
          />
        </svg>
      ),
    },
  ]

  return (
    <div>
      <PageHeader headerBg={about_us?.header_bg} title={about_us?.title} />

      <div className="mx-auto max-w-screen-2xl px-4 py-12 sm:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
          {/* lead statement */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="text-2xl font-semibold leading-snug tracking-tight text-white lg:text-3xl">
              {cards[0]?.title}
            </h2>
            <p className="mt-5 max-w-md text-base leading-8 text-gray-300">{cards[0]?.desc}</p>
          </div>

          {/* the rest as a numbered list, separated by lines (no cards) */}
          <ol className="divide-y divide-white/10 border-y border-white/10">
            {cards.slice(1).map((card, i) => (
              <li key={i} className="grid grid-cols-[3rem_1fr] gap-4 py-8 sm:grid-cols-[4rem_1fr]">
                <span className="pt-0.5 text-sm font-medium tabular-nums text-[#8BBB92]">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-white">{card.title}</h3>
                  <p className="mt-2 max-w-xl text-sm leading-7 text-gray-400">{card.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  )
}

export default AboutUs
