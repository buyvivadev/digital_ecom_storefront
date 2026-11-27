import React from 'react'
import { cookies } from 'next/headers'

// Plain, left-aligned page title with a short accent rule and a hairline underneath.
const PageHeader = async ({ title }) => {
  const cookiesStore = await cookies()
  const lang = cookiesStore.get('_lang')?.value
  const showingTranslateValue = (data) => {
    const updatedData =
      data !== undefined && Object?.keys(data).includes(lang) ? data[lang] : data?.en
    return updatedData
  }

  return (
    <div className="w-full border-b border-white/10">
      <div className="mx-auto w-full max-w-screen-2xl px-4 pb-8 pt-10 sm:px-10 lg:pb-10 lg:pt-14">
        <span className="mb-4 block h-0.5 w-10 bg-[#8BBB92]" aria-hidden="true" />
        <h1 className="text-3xl font-semibold leading-tight tracking-tight text-white lg:text-4xl">
          {showingTranslateValue(title)}
        </h1>
      </div>
    </div>
  )
}

export default PageHeader
