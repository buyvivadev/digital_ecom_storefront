'use client'

import { Menu, MenuButton, MenuItem, MenuItems, Transition } from '@headlessui/react'
import React, { Fragment, useEffect, useState } from 'react'
import Cookies from 'js-cookie'
import { useRouter } from 'next/navigation'
import { useSetting } from '@context/SettingContext'

const SelectLanguage = ({ data }) => {
  const router = useRouter()
  const { lang, setLang } = useSetting()
  const [currentLang, setCurrentLang] = useState({})

  const handleLanguage = (language) => {
    Cookies.set('_lang', language.code, { sameSite: 'Lax' })

    setLang(language.code)

    router.refresh()
  }

  useEffect(() => {
    const selectedLang = data?.find((lan) => lan?.code === lang)
    setCurrentLang(selectedLang)
  }, [data, lang])

  return (
    <Menu as="div" className="relative">
      <MenuButton className="flex items-center justify-center mt-1 focus:outline-none focus:ring-0">
        <span className="text-sm font-medium leading-6 text-gray-900 hover:text-teal-600 flex gap-1 uppercase">
          <span>{currentLang?.code}</span>
          &nbsp;<i className="fas fa-angle-down"></i>
        </span>
      </MenuButton>

      <Transition as={Fragment}>
        <MenuItems className="absolute right-1 z-10 w-40 rounded-md bg-white py-2 shadow-lg focus:outline-none focus:ring-0">
          {data?.map((language, index) => (
            <MenuItem key={index}>
              {({ active }) => (
                <button
                  onClick={() => handleLanguage(language)}
                  className={`w-full flex gap-4 px-6 py-1 text-sm ${
                    active ? 'bg-gray-50 text-teal-600' : ''
                  }`}
                >
                  <div className="uppercase">{language?.code}</div>
                </button>
              )}
            </MenuItem>
          ))}
        </MenuItems>
      </Transition>
    </Menu>
  )
}

export default SelectLanguage
