//internal imports
import React from 'react'
import '@styles/custom.css'
import Providers from './provider'
import Navbar from '@layout/navbar/Navbar'
import Footer from '@layout/footer/Footer'
import FooterTop from '@layout/footer/FooterTop'
import MobileFooter from '@layout/footer/MobileFooter'
import FeatureCard from '@components/feature-card/FeatureCard'
import { cookies } from 'next/headers'
import { getUserServerSession } from '@lib/auth-server'
import {
  getStoreSetting,
  getGlobalSetting,
  getStoreCustomizationSetting,
} from '@services/SettingServices'

import { SettingProvider } from '@context/SettingContext'

// Shop name = "Company Name" and favicon = the icon uploaded in the admin Global Setting
export async function generateMetadata() {
  const { globalSetting } = await getGlobalSetting()
  const name = globalSetting?.company_name || globalSetting?.shop_name || 'Shop'
  return {
    title: { default: name, template: `%s | ${name}` },
    description: name,
    icons: { icon: globalSetting?.favicon || '/favicon.ico' },
  }
}

export default async function RootLayout({ children }) {
  // the three settings are independent: fetch them in parallel instead of one after another
  const [{ globalSetting }, { storeSetting }, { storeCustomizationSetting, error }] =
    await Promise.all([getGlobalSetting(), getStoreSetting(), getStoreCustomizationSetting()])

  const cookieStore = await cookies()
  const lang = cookieStore.get('_lang')?.value ?? 'th'

  // whose cart to show (the cart is stored per customer, see lib/userCartStorage.js)
  const sessionUser = await getUserServerSession()
  const cartOwner = String(sessionUser?._id || sessionUser?.id || sessionUser?.email || '')

  return (
    <html lang={lang} className="dark" suppressHydrationWarning>
      <body suppressHydrationWarning className="bg-transparent text-foreground antialiased">
        <div>
          <SettingProvider
            initialLang={lang}
            initialGlobalSetting={globalSetting}
            initialStoreSetting={storeSetting}
            initialCustomizationSetting={storeCustomizationSetting}
          >
            <Providers storeSetting={storeSetting} cartOwner={cartOwner}>
              <Navbar
                globalSetting={globalSetting}
                storeCustomization={storeCustomizationSetting}
              />
              <main className="relative z-10 min-w-0">{children}</main>
              {/* <div className="bg-gray-50 dark:bg-zinc-900 z-10">{children}</div> */}
              {/* <MobileFooter globalSetting={globalSetting} /> */}
              <div className="w-full mt-12 lg:mt-20">
                {/* footer banner: framed like a window onto the sky */}
                <div className="mx-auto max-w-screen-2xl px-4 sm:px-10">
                  <div className="overflow-hidden rounded-3xl border border-white/10 shadow-[0_20px_80px_-30px_rgba(139,187,146,0.35)]">
                    <FooterTop
                      error={error}
                      storeCustomizationSetting={storeCustomizationSetting}
                    />
                  </div>
                </div>
                <div className="hidden relative lg:block mx-auto max-w-screen-2xl py-8 px-3 sm:px-10">
                  <FeatureCard storeCustomizationSetting={storeCustomizationSetting} />
                </div>
                <hr className="hr-line"></hr>
                <div className="w-full bg-gradient-to-b from-transparent to-black/40">
                  <Footer
                    lang={lang}
                    error={error}
                    storeCustomizationSetting={storeCustomizationSetting}
                  />
                </div>
              </div>
            </Providers>
          </SettingProvider>
        </div>
      </body>
    </html>
  )
}
