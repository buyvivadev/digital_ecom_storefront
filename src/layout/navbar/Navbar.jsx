import Link from 'next/link'
import { Suspense } from 'react'
import { cookies } from 'next/headers'

//internal imports
import NavbarPromo from '@layout/navbar/NavbarPromo'
import SearchInput from '@components/navbar/SearchInput'
import NotifyIcon from '@components/navbar/NotifyIcon'
import ProfileDropDown from '@components/navbar/ProfileDropDown'
import SelectLanguage from '@components/form/SelectLanguage'
import { getShowingLanguage } from '@services/SettingServices'
import { getShowingCategory } from '@services/CategoryService'
import MobileFooter from '@layout/footer/MobileFooter'

const Navbar = async ({ globalSetting }) => {
  const { languages } = await getShowingLanguage()
  const { categories, error: categoryError } = await getShowingCategory()
  const cookieStore = await cookies()
  const lang = cookieStore.get('_lang')?.value ?? 'th'

  const currency = globalSetting?.default_currency || '$'

  const logo = (
    <Link href="/" className="flex flex-shrink-0 items-center">
      <img
        /* className="h-11 w-auto rounded-xl bg-[#ffffff] px-3 py-2" */
        className="h-11 w-auto rounded-xl p-1"
        src={globalSetting?.logo || '/logo/default-logo.png'}
        alt={globalSetting?.company_name || globalSetting?.shop_name || 'Shop'}
      />
    </Link>
  )

  const cartAndProfile = (
    <div className="flex items-center rounded-full border border-white/10 bg-[#0e0e16] p-1">
      <NotifyIcon currency={currency} />
      <div className="relative flex h-10 w-10 flex-shrink-0 items-center justify-center">
        <ProfileDropDown />
      </div>
    </div>
  )

  return (
    // sticky, no bar of its own: on desktop the menu floats as a capsule over the page
    <div className="sticky z-20 top-0 w-full">
      {/* desktop: logo | floating capsule | language + cart/profile */}
      <header className="hidden lg:block">
        <div className="max-w-screen-2xl mx-auto px-10 pt-4">
          <div className="flex items-center justify-between gap-6">
            {logo}
            {/* useSearchParams inside needs a Suspense boundary */}
            <Suspense fallback={null}>
              <NavbarPromo languages={languages} categories={categories} categoryError={categoryError} />
            </Suspense>
            <div className="flex items-center gap-4">
              {/* ตัวเลือกภาษา
              <SelectLanguage data={languages} /> */}
              {cartAndProfile}
            </div>
          </div>
        </div>
      </header>

      {/* mobile / tablet: compact bar (bottom floating bar lives in MobileFooter) */}
      <header className="lg:hidden border-b border-white/10 bg-[#07070d]">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-10">
          <div className="flex h-16 items-center gap-4 justify-between">
            <div className="hidden sm:flex">{logo}</div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center md:mx-auto md:max-w-2xl">
                <div className="w-full">
                  <SearchInput />
                </div>
              </div>
            </div>
            <div className="hidden sm:flex">{cartAndProfile}</div>
          </div>
        </div>
      </header>

      <MobileFooter
        categories={categories}
        categoryError={categoryError}
        globalSetting={globalSetting}
      />
    </div>
  )
}

export default Navbar
