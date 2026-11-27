import React from 'react'
import { cookies } from 'next/headers'

//internal imports
import Coupon from '@components/coupon/Coupon'
import PageHeader from '@components/header/PageHeader'
import { getStoreCustomizationSetting } from '@services/SettingServices'

export const metadata = {
  title: 'Offers',
  description: 'Discover the latest offers and discounts available in our store.',
  keywords: ['offers', 'discounts', 'promotions', 'sales'],
  // You can also add more advanced metadata here
  openGraph: {
    title: 'Offers',
    description: 'Discover the latest offers and discounts available in our store.',
    url: 'https://kachabazar-store-nine.vercel.app/offers',
    images: [
      {
        url: 'https://kachabazar-store-nine.vercel.app/og-image.jpg',
        width: 800,
        height: 600,
        alt: 'Offers Page',
      },
    ],
  },
}

const Offers = async () => {
  const { storeCustomizationSetting } = await getStoreCustomizationSetting()
  const cookieStore = await cookies()
  const lang = cookieStore.get('_lang')?.value ?? 'th'
  return (
    <div>
      <PageHeader
        headerBg={storeCustomizationSetting?.offers?.header_bg}
        title={storeCustomizationSetting?.offers?.title}
      />

      <div className="mx-auto max-w-screen-2xl px-4 py-10 lg:py-20 sm:px-10">
        <div className="max-w-4xl">
          <Coupon lang={lang} />
        </div>
      </div>
    </div>
  )
}

export default Offers
