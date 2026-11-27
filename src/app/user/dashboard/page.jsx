export const dynamic = 'force-dynamic'
import React from 'react'
import { FiCheck, FiRefreshCw, FiShoppingCart, FiTruck } from 'react-icons/fi'
import { cookies } from 'next/headers'

import Card from '@components/order-card/Card'
import RecentOrder from '@components/order/RecentOrder'
import { PageHeader } from '@components/user-dashboard/AccountUI'
import { showingTranslateValue } from '@lib/translate'
import { getOrderCustomer } from '@services/OrderServices'
import { getStoreCustomizationSetting } from '@services/SettingServices'

const Dashboard = async ({ searchParams }) => {
  const cookieStore = await cookies()
  const lang = cookieStore.get('_lang')?.value ?? 'th'

  const { storeCustomizationSetting } = await getStoreCustomizationSetting()
  const { page } = await searchParams
  const dashboard = storeCustomizationSetting?.dashboard

  const { data, error } = await getOrderCustomer({
    page: Number(page || 1),
    limit: 10,
  })

  return (
    <>
      <div>
        <PageHeader title={showingTranslateValue(dashboard?.dashboard_title, lang)} />
        <div className="mb-14 grid grid-cols-2 border-y border-white/10 xl:grid-cols-4 [&>*:nth-child(n+3)]:border-t [&>*:nth-child(n+3)]:border-white/10 [&>*:nth-child(even)]:border-l [&>*:nth-child(even)]:border-white/10 xl:[&>*:nth-child(n+3)]:border-t-0 xl:[&>*:not(:first-child)]:border-l xl:[&>*:not(:first-child)]:border-white/10">
          <Card
            title={showingTranslateValue(dashboard?.total_order, lang)}
            Icon={FiShoppingCart}
            quantity={data?.totalDoc}
            className="text-red-600 bg-red-200"
          />
          <Card
            title={showingTranslateValue(dashboard?.pending_order, lang)}
            Icon={FiRefreshCw}
            quantity={data?.orders?.filter((o) => o.status === 'pending').length}
            className="text-orange-600 bg-orange-200"
          />
          <Card
            title={showingTranslateValue(dashboard?.processing_order, lang)}
            Icon={FiTruck}
            quantity={data?.orders?.filter((o) => o.status === 'processing').length}
            className="text-indigo-600 bg-indigo-200"
          />
          <Card
            title={showingTranslateValue(dashboard?.complete_order, lang)}
            Icon={FiCheck}
            quantity={data?.orders?.filter((o) => o.status === 'delivered').length}
            className="text-[#8BBB92] bg-emerald-200"
          />
        </div>
        <RecentOrder data={data} error={error} title={dashboard?.recent_order} />
      </div>
    </>
  )
}

export default Dashboard
