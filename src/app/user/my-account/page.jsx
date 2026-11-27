import React from 'react'
import Link from 'next/link'
import { Plus } from 'lucide-react'
import { cookies } from 'next/headers'

//internal imports
import { PageHeader } from '@components/user-dashboard/AccountUI'
import { getUserServerSession } from '@lib/auth-server'
import SessionExpiredRedirect from '@components/auth/SessionExpiredRedirect'
import { isSessionExpired } from '@lib/sessionExpired'
import { getShippingAddress } from '@services/CustomerServices'

const MyAccount = async () => {
  const cookieStore = await cookies()
  const lang = cookieStore.get('_lang')?.value ?? 'th'

  const userInfo = await getUserServerSession()
  const { shippingAddress, error } = await getShippingAddress()
  const defaultAddress = Array.isArray(shippingAddress) ? shippingAddress[0] : shippingAddress
  const hasShippingAddress = !!defaultAddress

  const text = {
    en: { edit: 'Edit', default: '(Default)', addAddress: 'Add Default Shipping Address' },
    th: { edit: 'แก้ไข', default: '(ค่าเริ่มต้น)', addAddress: 'เพิ่มที่อยู่จัดส่งหลัก' },
  }[lang] || { edit: 'Edit', default: '(Default)', addAddress: 'Add Default Shipping Address' }

  const heading = lang === 'th' ? 'บัญชีของฉัน' : 'My Account'
  const profileLabel = lang === 'th' ? 'ข้อมูลส่วนตัว' : 'Profile'
  const addressLabel = lang === 'th' ? 'ที่อยู่จัดส่ง' : 'Shipping address'

  const editLink =
    'text-sm text-[#8BBB92] underline-offset-4 transition-colors hover:text-white hover:underline'

  return (
    <div>
      {isSessionExpired(error) && <SessionExpiredRedirect />}
      <PageHeader title={heading} />

      <div className="divide-y divide-white/10 border-y border-white/10">
        {/* profile */}
        <section className="grid gap-4 py-8 md:grid-cols-[200px_minmax(0,1fr)] md:gap-10">
          <div className="flex items-start justify-between md:block">
            <h2 className="text-sm font-medium leading-6 text-gray-300">{profileLabel}</h2>
            <Link href="/user/update-profile" className={`${editLink} md:mt-3 md:inline-block`}>
              {text.edit}
            </Link>
          </div>
          <div className="flex items-center gap-5">
            {userInfo?.image ? (
              <img src={userInfo.image} alt="" className="h-20 w-20 rounded-full object-cover" />
            ) : (
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-[#2A835F] text-2xl font-semibold text-white">
                {userInfo?.name?.charAt(0)}
              </div>
            )}
            <div className="min-w-0 space-y-1">
              <p className="truncate text-lg font-semibold text-white">{userInfo?.name}</p>
              <p className="truncate text-sm text-gray-400">{userInfo?.email}</p>
              {userInfo?.phone && <p className="text-sm text-gray-400">{userInfo?.phone}</p>}
            </div>
          </div>
        </section>

        {/* shipping address */}
        <section className="grid gap-4 py-8 md:grid-cols-[200px_minmax(0,1fr)] md:gap-10">
          <div className="flex items-start justify-between md:block">
            <h2 className="text-sm font-medium leading-6 text-gray-300">{addressLabel}</h2>
            {hasShippingAddress && (
              <Link href="/user/shipping-address" className={`${editLink} md:mt-3 md:inline-block`}>
                {text.edit}
              </Link>
            )}
          </div>
          {hasShippingAddress ? (
            <div className="space-y-1.5 text-sm leading-7 text-gray-400">
              <p className="text-base font-semibold text-white">
                {defaultAddress?.name}
                <span className="ml-2 text-xs font-normal text-gray-500">{text.default}</span>
              </p>
              <p>{defaultAddress?.contact}</p>
              <p>{defaultAddress?.address}</p>
              <p>
                {defaultAddress?.country}, {defaultAddress?.city}, {defaultAddress?.area}
                <span className="ml-1">, {defaultAddress?.zipCode}</span>
              </p>
            </div>
          ) : (
            <div>
              <Link
                href="/user/add-shipping-address"
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/15 px-5 text-sm font-medium text-gray-200 transition-colors hover:border-[#8BBB92]/60 hover:text-white"
              >
                <Plus className="h-4 w-4" />
                {text.addAddress}
              </Link>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

export default MyAccount
