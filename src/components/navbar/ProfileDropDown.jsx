'use client'

import { Fragment } from 'react'
import Link from 'next/link'
import { Transition, Menu, MenuButton } from '@headlessui/react'
import { FiUser } from 'react-icons/fi'
import Image from 'next/image'
import Cookies from 'js-cookie'
import { signOut } from 'next-auth/react'

//internal imports
import { userNavigation } from '@utils/data'
import { getUserSession } from '@lib/auth-client'
import { useSetting } from '@context/SettingContext'
import { showingTranslateValue } from '@lib/translate'

const ProfileDropDown = () => {
  const userInfo = getUserSession()
  const { lang, storeCustomization } = useSetting()

  // moved here from the old top bar: my account + logout
  const myAccountText =
    showingTranslateValue(storeCustomization?.navbar?.my_account, lang) ||
    (lang === 'th' ? 'บัญชีของฉัน' : 'My Account')
  const logoutText =
    showingTranslateValue(storeCustomization?.navbar?.logout, lang) ||
    (lang === 'th' ? 'ออกจากระบบ' : 'Logout')

  const handleLogOut = async () => {
    Cookies.remove('couponInfo')
    Cookies.remove('token')
    await signOut({ callbackUrl: process.env.NEXT_PUBLIC_STORE_DOMAIN })
  }

  const navText =
    {
      en: {
        Dashboard: 'Dashboard',
        'My Orders': 'My Orders',
        'Update Profile': 'Update Profile',
        'Change Password': 'Change Password',
      },
      th: {
        Dashboard: 'ภาพรวม',
        'My Orders': 'คำสั่งซื้อของฉัน',
        'Update Profile': 'แก้ไขโปรไฟล์',
        'Change Password': 'เปลี่ยนรหัสผ่าน',
      },
    }[lang] || {}

  return (
    <>
      <Menu as="div" className="relative">
        {userInfo?.email ? (
          <MenuButton className="flex items-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8BBB92]">
            <span className="sr-only">Open user menu</span>
            {userInfo?.image ? (
              <Image
                src={userInfo.image}
                width={32}
                height={32}
                className="h-9 w-9 rounded-full bg-gray-50 object-cover"
                alt={userInfo?.name[0]}
              />
            ) : (
              <div className="flex items-center justify-center h-9 w-9 rounded-full bg-[#2A835F] text-base font-semibold text-white">
                {userInfo?.name?.charAt(0)}
              </div>
            )}
          </MenuButton>
        ) : (
          <Link href="/auth/login" className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-white/[0.07]">
            <span className="sr-only">Open user menu</span>
            <FiUser className="h-[22px] w-[22px] text-gray-100" aria-hidden="true" />
          </Link>
        )}

        <Transition
          as={Fragment}
          enter="transition ease-out duration-100"
          enterFrom="transform opacity-0 scale-95"
          enterTo="transform opacity-100 scale-100"
          leave="transition ease-in duration-75"
          leaveFrom="transform opacity-100 scale-100"
          leaveTo="transform opacity-0 scale-95"
        >
          <Menu.Items className="absolute right-0 z-10 mt-3 w-64 origin-top-right rounded-2xl border border-white/10 bg-[#0e0e16] p-1.5 shadow-2xl shadow-black/60 focus:outline-none">
            {/* who is signed in */}
            {userInfo?.email && (
              <div className="px-3 pb-3 pt-2.5">
                <p className="truncate text-sm font-semibold text-white">{userInfo?.name}</p>
                <p className="truncate text-xs text-gray-400">{userInfo?.email}</p>
              </div>
            )}
            <div className="border-t border-white/10 py-1">
              {userNavigation.map((item) => (
                <Menu.Item
                  key={item.name}
                  as={Link}
                  href={item.href}
                  className="block rounded-lg px-3 py-2 text-sm text-gray-300 transition-colors data-[focus]:bg-white/[0.06] data-[focus]:text-white"
                >
                  {navText[item.name] || item.name}
                </Menu.Item>
              ))}
              <Menu.Item
                as={Link}
                href="/user/my-account"
                className="block rounded-lg px-3 py-2 text-sm text-gray-300 transition-colors data-[focus]:bg-white/[0.06] data-[focus]:text-white"
              >
                {myAccountText}
              </Menu.Item>
            </div>
            <div className="border-t border-white/10 pt-1">
              <Menu.Item
                as="button"
                type="button"
                onClick={handleLogOut}
                className="block w-full rounded-lg px-3 py-2 text-left text-sm text-gray-400 transition-colors data-[focus]:bg-red-500/10 data-[focus]:text-red-300"
              >
                {logoutText}
              </Menu.Item>
            </div>
          </Menu.Items>
        </Transition>
      </Menu>
    </>
  )
}

export default ProfileDropDown
