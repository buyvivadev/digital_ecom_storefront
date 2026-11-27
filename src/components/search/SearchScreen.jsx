'use client'

import React, { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter, useSearchParams } from 'next/navigation'

//internal import
import useFilter from '@hooks/useFilter'
import useUtilsFunction from '@hooks/useUtilsFunction'
import ProductCard from '@components/product/ProductCard'
import { Button } from '@components/ui/button'
import { useSetting } from '@context/SettingContext'
import { translations } from '@utils/translations'

// Hand-drawn empty state: a magnifier with nothing under it, among a few stars
const NoResultArt = () => (
  <svg viewBox="0 0 200 150" className="h-32 w-44" fill="none" aria-hidden="true">
    <circle cx="86" cy="68" r="34" stroke="#e9ebf3" strokeWidth="1.6" opacity="0.9" />
    <path d="M111 93l30 30" stroke="#8BBB92" strokeWidth="3" strokeLinecap="round" />
    <path d="M70 70h32" stroke="#e9ebf3" strokeWidth="1.4" strokeLinecap="round" opacity="0.4" strokeDasharray="2 5" />
    <circle cx="150" cy="28" r="1.6" fill="#e9ebf3" />
    <circle cx="40" cy="26" r="1.2" fill="#9aa1b2" />
    <circle cx="172" cy="78" r="1.2" fill="#9aa1b2" />
    <circle cx="24" cy="108" r="1.6" fill="#e9ebf3" />
    <path d="M128 40v12M122 46h12" stroke="#e9ebf3" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
  </svg>
)

const SearchScreen = ({ products, attributes, categories, currency }) => {
  const [visibleProduct, setVisibleProduct] = useState(18)
  const [mounted, setMounted] = useState(false)
  const [sort, setSort] = useState('All')
  const { lang } = useSetting()
  const t = translations[lang] || translations.en
  const router = useRouter()
  const searchParams = useSearchParams()
  const { showingTranslateValue } = useUtilsFunction()
  useEffect(() => setMounted(true), [])

  const { setSortedField, productData } = useFilter(products)
  if (!mounted) return null

  const activeId = searchParams.get('_id')
  const queryText = searchParams.get('query')
  const subCategories = categories?.[0]?.children || []
  const activeCategory = subCategories.find((c) => c?._id === activeId)

  const handleCategoryClick = (id, category) => {
    const category_name = showingTranslateValue(category)
      ?.toLowerCase()
      .replace(/[^A-Z0-9]+/gi, '-')

    router.push(`/search?category=${category_name}&_id=${id}`)
  }

  const handleSort = (value) => {
    setSort(value)
    setSortedField(value)
  }

  const title = queryText
    ? `“${queryText}”`
    : activeCategory
      ? showingTranslateValue(activeCategory?.name)
      : lang === 'th'
        ? 'สินค้าทั้งหมด'
        : 'All products'

  const chip = (active) =>
    `whitespace-nowrap rounded-full border px-3.5 py-1.5 text-sm transition-colors duration-200 ${
      active
        ? 'border-[#8BBB92] bg-[#8BBB92]/15 text-[#8BBB92]'
        : 'border-white/10 text-gray-300 hover:border-white/25 hover:text-white'
    }`

  const sortOptions = [
    { value: 'All', label: lang === 'th' ? 'ล่าสุด' : 'Default' },
    { value: 'Low', label: t.lowToHigh },
    { value: 'High', label: t.highToLow },
  ]

  return (
    <div className="mx-auto max-w-screen-2xl px-4 pb-16 pt-8 sm:px-10 lg:pt-12">
      {/* page heading */}
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#8BBB92]">
            {lang === 'th' ? 'ผลการค้นหา' : 'Results'}
          </p>
          <h1 className="mt-2 text-3xl font-semibold leading-tight tracking-tight text-white">
            {title}
          </h1>
        </div>
        <p className="text-sm text-gray-400">
          {t.total} <span className="font-semibold text-white">{productData?.length}</span> {t.items}
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[220px_1fr] lg:gap-10">
        {/* categories: vertical list on desktop, scrolling chips on mobile */}
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <p className="mb-3 hidden text-xs font-medium uppercase tracking-[0.18em] text-gray-500 lg:block">
            {lang === 'th' ? 'หมวดหมู่' : 'Categories'}
          </p>
          <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 py-1 sm:-mx-10 sm:px-10 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0">
            <Link
              href="/search"
              className={`${chip(!activeId && !queryText)} lg:rounded-xl lg:border-transparent lg:px-3 lg:py-2.5 ${
                !activeId && !queryText ? 'lg:bg-white/[0.06]' : ''
              }`}
            >
              {lang === 'th' ? 'ทั้งหมด' : 'All'}
            </Link>
            {subCategories.map((category) => {
              const active = category?._id === activeId
              return (
                <button
                  key={category?._id}
                  type="button"
                  onClick={() => handleCategoryClick(category?._id, category?.name)}
                  className={`${chip(active)} flex items-center gap-2.5 text-left lg:rounded-xl lg:border-transparent lg:px-3 lg:py-2.5 ${
                    active ? 'lg:bg-white/[0.06]' : ''
                  }`}
                >
                  <Image
                    src={
                      category?.icon ||
                      'https://res.cloudinary.com/ahossain/image/upload/v1655097002/placeholder_kvepfp.png'
                    }
                    alt=""
                    width={20}
                    height={20}
                    className="hidden h-5 w-5 shrink-0 rounded-full bg-white/[0.08] object-contain p-0.5 lg:block"
                  />
                  <span className="truncate">{showingTranslateValue(category?.name)}</span>
                </button>
              )
            })}
          </div>
        </aside>

        {/* results */}
        <section>
          {productData?.length === 0 ? (
            <div className="flex flex-col items-center px-6 py-20 text-center">
              <NoResultArt />
              <h2 className="mt-6 text-lg font-medium text-gray-200">{t.noResult}</h2>
            </div>
          ) : (
            <>
              <div className="mb-5 flex flex-wrap items-center gap-2">
                <span className="mr-1 text-sm text-gray-400">{t.sortBy}</span>
                {sortOptions.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => handleSort(opt.value)}
                    className={chip(sort === opt.value)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 xl:grid-cols-4">
                {productData?.slice(0, visibleProduct).map((product, i) => (
                  <ProductCard
                    key={i + 1}
                    product={product}
                    attributes={attributes}
                    currency={currency}
                  />
                ))}
              </div>
            </>
          )}

          {productData?.length > visibleProduct && (
            <div className="flex justify-center pt-10">
              <Button
                onClick={() => setVisibleProduct((pre) => pre + 10)}
                variant="create"
                className="w-auto min-w-[160px] text-sm md:text-base leading-6 flex items-center transition ease-in-out duration-300 font-medium text-center justify-center px-8 py-2.5 h-auto bg-[#2A835F] hover:bg-[#2A835F] dark:bg-[#2A835F] dark:hover:bg-[#2A835F]"
              >
                {t.loadMore}
              </Button>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

export default dynamic(() => Promise.resolve(SearchScreen), { ssr: false })
