'use client'

import { FiEye } from 'react-icons/fi'
import React, { useContext, useState } from 'react'
import { useRouter } from 'next/navigation'
import QrDrawer from '@components/drawer/QrDrawer'
import EmptyBoxArt from '@components/common/EmptyBoxArt'
import { PageHeader } from '@components/user-dashboard/AccountUI'

//internal import
import OrderHistory from './OrderHistory'
import { SidebarContext } from '@context/SidebarContext'
import { useSetting } from '@context/SettingContext'
import Pagination from '@components/pagination/Pagination'
import OrderDetailsDrawer from '@components/drawer/OrderDetailsDrawer'
import SessionExpiredRedirect from '@components/auth/SessionExpiredRedirect'
import { isSessionExpired } from '@lib/sessionExpired'

const RecentOrder = ({ data, error, title, link }) => {
  const router = useRouter()
  const { lang } = useSetting()
  const { setDrawerOpen } = useContext(SidebarContext)

  const [selectedOrder, setSelectedOrder] = useState(null)
  const [drawerType, setDrawerType] = useState(null)

  const t = (data) => {
    if (!data) return ''
    if (typeof data === 'string') return data
    return data?.[lang] || data?.en || data?.th || ''
  }

  const text = {
    en: {
      noOrder: 'You Have no order Yet!',
      orderId: 'Order ID',
      orderTime: 'OrderTime',
      method: 'Method',
      status: 'Status',
      shipping: 'Shipping',
      shippingCost: 'Shipping Cost',
      total: 'Total',
      trackingNum: 'Tracking Num.',
      action: 'Payment',
      view: 'View',
    },
    th: {
      noOrder: 'ยังไม่มีคำสั่งซื้อ',
      orderId: 'รหัสคำสั่งซื้อ',
      orderTime: 'เวลาสั่งซื้อ',
      method: 'วิธีชำระเงิน',
      status: 'สถานะ',
      shipping: 'การจัดส่ง',
      shippingCost: 'ค่าจัดส่ง',
      total: 'รวมทั้งหมด',
      trackingNum: 'เลขพัสดุ',
      action: 'ชำระเงิน',
      view: 'ดูรายละเอียด',
    },
  }[lang] || {
    noOrder: 'You Have no order Yet!',
    orderId: 'Order ID',
    orderTime: 'OrderTime',
    method: 'Method',
    status: 'Status',
    shipping: 'Shipping',
    shippingCost: 'Shipping Cost',
    total: 'Total',
    trackingNum: 'Tracking Num.',
    action: 'Payment',
    view: 'View',
  }

  const handleChangePage = (page) => {
    router.push(`?page=${page}`)
  }

  // paid / processing / delivered orders open the invoice, everything else opens the QR payment
  const isInvoice = (order) =>
    order?.status === 'processing' ||
    order?.status === 'delivered' ||
    order?.payment?.status === 'paid'

  const handleEyeClick = (order) => {
    if (order?.status === 'payment_expired' || order?.payment?.status === 'expired') return

    setSelectedOrder(order)

    if (isInvoice(order)) {
      setDrawerType('invoice')
    } else {
      setDrawerType('qr')
    }

    setDrawerOpen(true)
  }

  const heading = t(title)

  return (
    <>
      {drawerType === 'invoice' && selectedOrder && <OrderDetailsDrawer data={selectedOrder} />}
      {drawerType === 'qr' && selectedOrder && <QrDrawer order={selectedOrder} />}

      <section className="mx-auto max-w-screen-2xl">
        {/* the my-orders page passes `link`: its title is the page heading */}
        {heading &&
          (link ? (
            <PageHeader title={heading} />
          ) : (
            <h2 className="mb-2 text-lg font-semibold leading-8 tracking-tight text-white">
              {heading}
            </h2>
          ))}

        {error && isSessionExpired(error) && <SessionExpiredRedirect />}
        {error ? (
          <h2 className="mx-auto my-10 w-11/12 text-center text-xl leading-8 text-red-400">
            {error}
          </h2>
        ) : data?.orders?.length === 0 ? (
          <div className="flex flex-col items-center border-y border-white/10 px-6 py-16 text-center">
            <EmptyBoxArt />
            <h2 className="pt-6 text-lg font-semibold leading-7 text-white">{text.noOrder}</h2>
          </div>
        ) : (
          <>
            <ul className="divide-y divide-white/10 border-y border-white/10">
              {data?.orders?.map((order) => {
                const expired =
                  order?.status === 'payment_expired' || order?.payment?.status === 'expired'
                const isQr = !isInvoice(order)

                return (
                  <li key={order._id} className="py-6">
                    <OrderHistory
                      order={order}
                      text={text}
                      action={
                        <button
                          type="button"
                          onClick={() => handleEyeClick(order)}
                          disabled={expired}
                          aria-label={isQr ? text.action : text.view}
                          className={`inline-flex h-10 items-center gap-2 rounded-xl px-4 text-sm font-medium transition-[background-color,border-color,color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:translate-y-px focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8BBB92] disabled:cursor-not-allowed disabled:opacity-40 ${
                            isQr && !expired
                              ? 'bg-[#2A835F] text-white hover:bg-[#238058]'
                              : 'border border-white/15 text-gray-200 hover:border-[#8BBB92]/60 hover:text-white disabled:hover:border-white/15 disabled:hover:text-gray-200'
                          }`}
                        >
                          <FiEye className="text-lg" aria-hidden="true" />
                          {isQr ? text.action : text.view}
                        </button>
                      }
                    />
                  </li>
                )
              })}
            </ul>

            {data?.totalDoc > 10 && (
              <Pagination
                totalResults={data?.totalDoc}
                resultsPerPage={10}
                onChange={handleChangePage}
              />
            )}
          </>
        )}
      </section>
    </>
  )
}

export default RecentOrder
