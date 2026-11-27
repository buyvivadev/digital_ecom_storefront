'use client'

import { useSetting } from '@context/SettingContext'
import { Input } from '@components/ui/input'
import { MagnifyingGlassIcon } from '@heroicons/react/20/solid'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

const SearchInput = () => {
  const router = useRouter()
  const [searchText, setSearchText] = useState('')
  const { lang } = useSetting()

  const handleSearch = (e) => {
    e.preventDefault()

    if (searchText) {
      router.push(`/search?query=${searchText}`, { scroll: true })
      setSearchText('')
    } else {
      router.push(`/`, { scroll: true })
      setSearchText('')
    }
  }
  const searchPlaceholder =
    lang === 'th' ? 'ค้นหาสินค้า (เช่น เสื้อ, กางเกง)' : 'Search for products (e.g. shirt, pant)'

  return (
    <>
      <form
        onSubmit={handleSearch}
        className="relative pr-12 md:pr-14 overflow-hidden rounded-full w-full border border-white/10 bg-[#0e0e16] transition-colors focus-within:border-[#8BBB92]/70"
      >
        <label className="flex items-center py-0.5">
          <Input
            onChange={(e) => setSearchText(e.target.value)}
            value={searchText}
            className="form-input w-full pl-5 appearance-none transition ease-in-out text-sm text-gray-100 font-sans rounded-full h-10 duration-200 bg-transparent placeholder:text-gray-400 focus:ring-0 outline-none border-none focus:outline-none"
            placeholder={searchPlaceholder}
          />
        </label>
        <button
          aria-label="Search"
          type="submit"
          className="outline-none text-xl text-gray-300 absolute top-0 right-0 end-0 w-12 md:w-14 h-full flex items-center justify-center transition duration-200 ease-in-out hover:text-[#8BBB92] focus:outline-none"
        >
          <MagnifyingGlassIcon className="h-5 w-5" aria-hidden="true" />
        </button>
      </form>
    </>
  )
}

export default SearchInput
