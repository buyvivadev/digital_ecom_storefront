import React from 'react'
import Image from 'next/image'
import { cookies } from 'next/headers'

//internal import
import PageHeader from '@components/header/PageHeader'
import FaqContent from '@components/faq/FaqContent'
import { getStoreCustomizationSetting } from '@services/SettingServices'

export const metadata = {
  title: 'FAQ',
  description: 'Get in touch with us! Find our contact information and fill out our contact form.',
  keywords: ['contact', 'email', 'phone', 'location'],
  // You can also add more advanced metadata here
  openGraph: {
    title: 'FAQ',
    description:
      'Get in touch with us! Find our contact information and fill out our contact form.',
    url: 'https://kachabazar-store-nine.vercel.app/faq',
    images: [
      {
        url: 'https://kachabazar-store-nine.vercel.app/og-image.jpg',
        width: 800,
        height: 600,
        alt: 'FAQ Page',
      },
    ],
  },
}

const Faq = async () => {
  const { storeCustomizationSetting, error } = await getStoreCustomizationSetting()

  const cookiesStore = await cookies()
  const lang = cookiesStore.get('_lang')?.value ?? 'th'
  const showingTranslateValue = (data) => {
    const updatedData =
      data !== undefined && Object?.keys(data).includes(lang) ? data[lang] : data?.en
    return updatedData
  }

  const faqs = [
    {
      question: showingTranslateValue(storeCustomizationSetting?.faq?.faq_one),
      answer: showingTranslateValue(storeCustomizationSetting?.faq?.description_one),
    },
    {
      question: showingTranslateValue(storeCustomizationSetting?.faq?.faq_two),
      answer: showingTranslateValue(storeCustomizationSetting?.faq?.description_two),
    },
    {
      question: showingTranslateValue(storeCustomizationSetting?.faq?.faq_three),
      answer: showingTranslateValue(storeCustomizationSetting?.faq?.description_three),
    },
    {
      question: showingTranslateValue(storeCustomizationSetting?.faq?.faq_four),
      answer: showingTranslateValue(storeCustomizationSetting?.faq?.description_four),
    },
    {
      question: showingTranslateValue(storeCustomizationSetting?.faq?.faq_five),
      answer: showingTranslateValue(storeCustomizationSetting?.faq?.description_five),
    },
    {
      question: showingTranslateValue(storeCustomizationSetting?.faq?.faq_six),
      answer: showingTranslateValue(storeCustomizationSetting?.faq?.description_six),
    },
    {
      question: showingTranslateValue(storeCustomizationSetting?.faq?.faq_seven),
      answer: showingTranslateValue(storeCustomizationSetting?.faq?.description_seven),
    },
    {
      question: showingTranslateValue(storeCustomizationSetting?.faq?.faq_eight),
      answer: showingTranslateValue(storeCustomizationSetting?.faq?.description_eight),
    },
  ]

  return (
    <div className="">
      <PageHeader
        headerBg={storeCustomizationSetting?.faq?.header_bg}
        title={storeCustomizationSetting?.faq?.title}
      />

      <div className="mx-auto max-w-screen-2xl px-4 py-12 sm:px-10 lg:py-16">
        <dl className="max-w-3xl divide-y divide-white/10 border-y border-white/10">
          {faqs.map((faq, index) => (
            <FaqContent key={index + 1} faq={faq} />
          ))}
        </dl>
      </div>
    </div>
  )
}

export default Faq
