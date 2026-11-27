'use client'

import { Fragment, useContext } from 'react'
import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation'
import { Transition, Popover, PopoverButton, PopoverPanel } from '@headlessui/react'

//internal import
import Category from '@components/category/Category'
import { SidebarContext } from '@context/SidebarContext'
import SearchInput from '@components/navbar/SearchInput'
import { ChevronDownIcon } from 'lucide-react'
import { useSetting } from '@context/SettingContext'

const NavbarPromo = ({ languages, categories, categoryError }) => {
  const { isLoading, setIsLoading } = useContext(SidebarContext)
  const { storeCustomization, lang } = useSetting()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const navbar = storeCustomization?.navbar

  const t = (data) => {
    if (!data) return ''
    if (typeof data === 'string') return data
    return data?.[lang] || data?.en || data?.th || ''
  }

  const isActive = (href) => pathname === href || pathname?.startsWith(`${href}/`)
  // the category button counts as the current page while browsing a category
  const inCategory = pathname === '/search' && searchParams.has('_id')

  // the page you are on gets the green fill; everything else stays plain
  const linkClass = (active) =>
    `relative whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
      active
        ? 'bg-[#2A835F] text-white'
        : 'text-gray-300 hover:bg-white/[0.07] hover:text-white'
    }`

  return (
    <nav
      aria-label="Main"
      className="flex items-center gap-1 rounded-full border border-white/10 bg-[#0e0e16] p-1.5 pr-2"
    >
      {navbar?.categories_menu_status && (
        <Popover className="relative">
          <PopoverButton className={`group inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8BBB92] ${inCategory ? 'bg-[#2A835F] text-white' : 'text-gray-300 hover:bg-white/[0.07] hover:text-white data-[open]:bg-white/[0.07] data-[open]:text-white'}`}>
            <span>{t(navbar?.categories)}</span>
            <ChevronDownIcon className="h-3.5 w-3.5" aria-hidden="true" />
          </PopoverButton>
          <Transition
            as={Fragment}
            enter="transition ease-out duration-200"
            enterFrom="opacity-0 translate-y-1"
            enterTo="opacity-100 translate-y-0"
            leave="transition ease-in duration-150"
            leaveFrom="opacity-100 translate-y-0"
            leaveTo="opacity-0 translate-y-1"
          >
            <PopoverPanel
              className="absolute left-0 z-10 mt-3 transform rounded-2xl bg-[#0c0c16] shadow-2xl shadow-black/70"
              style={{ width: 'max-content' }}
            >
              {({ close }) => (
                // height follows the number of categories (max 65vh, then scrolls);
                // choosing a category closes the dropdown
                <div className="rounded-2xl flex-grow scrollbar-hide w-full overflow-hidden ring-1 ring-white/10">
                  <Category categories={categories} categoryError={categoryError} onClose={close} />
                </div>
              )}
            </PopoverPanel>
          </Transition>
        </Popover>
      )}

      {navbar?.about_menu_status && (
        <Link
          href="/about-us"
          onClick={() => setIsLoading(!isLoading)}
          aria-current={isActive('/about-us') ? 'page' : undefined}
          className={linkClass(isActive('/about-us'))}
        >
          {t(navbar?.about_us)}
        </Link>
      )}

      {navbar?.contact_menu_status && (
        <Link
          href="/contact-us"
          onClick={() => setIsLoading(!isLoading)}
          aria-current={isActive('/contact-us') ? 'page' : undefined}
          className={linkClass(isActive('/contact-us'))}
        >
          {t(navbar?.contact_us)}
        </Link>
      )}

      {navbar?.offers_menu_status && (
        <Link
          href="/offers"
          onClick={() => setIsLoading(!isLoading)}
          aria-current={isActive('/offers') ? 'page' : undefined}
          className={`relative inline-flex items-center whitespace-nowrap rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
            isActive('/offers')
              ? 'border-[#2A835F] bg-[#2A835F] text-white'
              : 'border-[#8BBB92]/40 text-[#8BBB92] hover:border-[#8BBB92] hover:text-white'
          }`}
        >
          {t(navbar?.offers)}
          <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-red-500" aria-hidden="true" />
        </Link>
      )}

      {/* search lives inside the capsule */}
      <div className="ml-3 w-[12rem] xl:w-[22rem]">
        <SearchInput />
      </div>
    </nav>
  )
}

export default NavbarPromo
