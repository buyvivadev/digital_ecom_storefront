'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Cookies from 'js-cookie'
import { signOut } from 'next-auth/react'
import { useSetting } from '@context/SettingContext'
import { getUserSession } from '@lib/auth-client'
import { useCart } from 'react-use-cart'

// Account navigation as a header: who is signed in + log out on one line, tabs with an underline below.
const Sidebar = () => {
  const { emptyCart } = useCart()
  const pathname = usePathname()
  const { storeCustomization, lang } = useSetting()

  const userInfo = getUserSession()
  const dashboard = storeCustomization?.dashboard

  const t = (data) => {
    if (!data) return ''
    if (typeof data === 'string') return data
    return data?.[lang] || data?.en || data?.th || ''
  }

  const handleLogOut = () => {
    Cookies.remove('couponInfo')
    signOut({ callbackUrl: process.env.NEXT_PUBLIC_STORE_DOMAIN || '/' })
  }

  const userSidebar = [
    { title: t(dashboard?.dashboard_title), href: '/user/dashboard' },
    { title: t(dashboard?.my_order), href: '/user/my-orders' },
    { title: t(dashboard?.update_profile), href: '/user/update-profile' },
    { title: t(dashboard?.change_password), href: '/user/change-password' },
    // Reviews hidden for now
    // { title: lang === 'th' ? 'รีวิวของฉัน' : 'My Review', href: '/user/my-reviews' },
    { title: lang === 'th' ? 'บัญชีของฉัน' : 'My Account', href: '/user/my-account' },
  ]

  const logoutText = t(storeCustomization?.navbar?.logout)

  return (
    <header>
      {/* who is signed in + log out */}
      <div className="flex items-center justify-between gap-4 pb-6">
        <div className="flex min-w-0 items-center gap-3">
          {userInfo?.image ? (
            <img
              src={userInfo.image}
              alt={userInfo?.name?.[0] || ''}
              className="h-12 w-12 shrink-0 rounded-full object-cover"
            />
          ) : (
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#2A835F] text-lg font-semibold text-white">
              {userInfo?.name?.charAt(0)}
            </div>
          )}
          <div className="min-w-0">
            <p className="truncate text-base font-semibold leading-tight text-white">
              {userInfo?.name}
            </p>
            <p className="truncate text-sm text-gray-400">{userInfo?.email}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogOut}
          className="shrink-0 rounded-full border border-white/15 px-4 py-2 text-sm text-gray-300 transition-colors duration-200 hover:border-red-400/50 hover:text-red-300"
        >
          {logoutText}
        </button>
      </div>

      {/* tabs */}
      <nav
        aria-label="Account"
        className="no-scrollbar -mx-4 flex gap-1 overflow-x-auto border-b border-white/10 px-4 sm:-mx-10 sm:px-10 lg:mx-0 lg:px-0"
      >
        {userSidebar?.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              href={item.href}
              key={item.title}
              aria-current={isActive ? 'page' : undefined}
              className={`-mb-px whitespace-nowrap border-b-2 px-4 py-3 text-sm transition-colors duration-200 ${
                isActive
                  ? 'border-[#8BBB92] font-medium text-white'
                  : 'border-transparent text-gray-400 hover:text-white'
              }`}
            >
              {item.title}
            </Link>
          )
        })}
      </nav>
    </header>
  )
}

export default Sidebar
