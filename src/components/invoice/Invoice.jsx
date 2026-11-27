import { formatPrice } from '@lib/formatPrice'
import { formatThai } from '@lib/thaiTime'
import React from 'react'
import Link from 'next/link'
import Image from 'next/image'

// The receipt as shown on the order page. It is also what "print" outputs (printRef), so it only uses
// text/border classes the print stylesheet in custom.css turns dark (text-white, text-gray-400/500, borders).
const STATUS = {
  delivered: { label: 'ส่งมอบแล้ว', dot: 'bg-[#8BBB92]' },
  'POS-Completed': { label: 'เสร็จสมบูรณ์', dot: 'bg-[#8BBB92]' },
  processing: { label: 'กำลังดำเนินการ', dot: 'bg-sky-400' },
  pending: { label: 'รอชำระเงิน', dot: 'bg-orange-400' },
  cancel: { label: 'ยกเลิก', dot: 'bg-red-400' },
  payment_expired: { label: 'หมดเวลาชำระเงิน', dot: 'bg-red-400' },
  deleted: { label: 'ถูกลบ', dot: 'bg-red-500' },
}

const show = (v) => {
  const t = String(v ?? '').trim()
  return t && t !== '-' ? t : ''
}

const Invoice = ({ data, printRef, globalSetting }) => {
  const currency = globalSetting?.default_currency || '$'
  const status = STATUS[data?.status]
  const info = data?.user_info || {}
  const address = [show(info.address), show(info.area), show(info.city), show(info.country), show(info.zipCode)]
    .filter(Boolean)
    .join(' ')
  const items = data?.cart || []

  const label = 'text-xs font-medium uppercase tracking-wide text-gray-400'
  const line = 'border-white/10 print:border-gray-300'

  return (
    <div ref={printRef} className="px-1 sm:px-0">
      {/* title, status | shop */}
      <div className={`flex flex-col-reverse gap-6 border-b pb-8 sm:flex-row sm:items-start sm:justify-between ${line}`}>
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-white">ใบเสร็จรับเงิน</h1>
          {status && (
            <p className="mt-3 flex items-center gap-2 text-sm text-gray-400">
              <span className={`h-2 w-2 rounded-full ${status.dot}`} aria-hidden="true" />
              {status.label}
            </p>
          )}
        </div>

        <div className="sm:text-right">
          <Link href="/" className="inline-block">
            <Image width={190} height={41} src={globalSetting?.logo || '/logo/default-logo.png'} alt="logo" className="h-12 w-auto rounded-lg bg-[#ffffff] p-1" />
          </Link>
          <p className="mt-2 text-sm leading-6 text-gray-400">
            {show(globalSetting?.contact)}
            {show(globalSetting?.contact) && <br />}
            {show(globalSetting?.email)}
          </p>
        </div>
      </div>

      {/* date | number | buyer */}
      <dl className="grid gap-6 py-8 sm:grid-cols-3">
        <div>
          <dt className={label}>วันที่</dt>
          <dd className="mt-1 text-base tabular-nums text-white">
            {data?.createdAt && formatThai(data?.createdAt, 'DD/MM/YYYY')}
          </dd>
        </div>
        <div>
          <dt className={label}>เลขที่ใบเสร็จ</dt>
          <dd className="mt-1 text-base tabular-nums text-white">#{data?.invoice}</dd>
        </div>
        <div className="min-w-0">
          <dt className={label}>ใบเสร็จสำหรับ</dt>
          <dd className="mt-1 break-words text-base leading-6 text-white [overflow-wrap:anywhere]">
            {info.name}
            <span className="block text-sm text-gray-400">{info.email}</span>
            {show(info.contact) && show(info.contact) !== '0000000000' && (
              <span className="block text-sm text-gray-400">{info.contact}</span>
            )}
            {address && <span className="mt-1 block text-sm text-gray-400">{address}</span>}
          </dd>
        </div>
      </dl>

      {/* items */}
      <div className={`border-t ${line}`}>
        <div className={`hidden grid-cols-[2rem_1fr_4rem_6rem_6rem] gap-4 border-b py-3 text-xs font-medium uppercase tracking-wide text-gray-400 sm:grid ${line}`}>
          <span>#</span>
          <span>รายการ</span>
          <span className="text-center">จำนวน</span>
          <span className="text-right">ราคา</span>
          <span className="text-right">จำนวนเงิน</span>
        </div>
        <ul className={`divide-y ${'divide-white/10 print:divide-gray-300'}`}>
          {items.map((item, i) => {
            const qty = item?.quantity || 0
            const amount = item?.itemTotal || item?.price * item?.quantity || 0
            return (
              <li
                key={i}
                className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 py-4 sm:grid-cols-[2rem_1fr_4rem_6rem_6rem] sm:items-center"
              >
                <span className="hidden text-sm tabular-nums text-gray-400 sm:block">{i + 1}</span>
                <span className="min-w-0 break-words text-base text-white [overflow-wrap:anywhere]">
                  {typeof item?.title === 'string' ? item.title : item?.title?.en || 'No Name'}
                </span>
                <span className="order-3 text-sm text-gray-400 sm:order-none sm:text-center">
                  <span className="sm:hidden">x</span>
                  {qty}
                </span>
                <span className="hidden text-right text-sm tabular-nums text-gray-400 sm:block">
                  {formatPrice(item?.price || 0, currency)}
                </span>
                <span className="text-right text-base font-medium tabular-nums text-white">
                  {formatPrice(amount, currency)}
                </span>
              </li>
            )
          })}
        </ul>
      </div>

      {/* totals */}
      <div className={`flex flex-col gap-6 border-t pt-6 sm:flex-row sm:items-start sm:justify-between ${line}`}>
        <div>
          <p className={label}>วิธีการชำระเงิน</p>
          <p className="mt-1 text-base text-white">{data?.paymentMethod}</p>
        </div>

        <div className="w-full max-w-xs sm:ml-auto">
          {Number(data?.shippingCost) > 0 && (
            <p className="flex justify-between py-1 text-sm text-gray-400">
              <span>ค่าจัดส่ง</span>
              <span className="tabular-nums">{formatPrice(data?.shippingCost, currency)}</span>
            </p>
          )}
          {Number(data?.discount) > 0 && (
            <p className="flex justify-between py-1 text-sm text-gray-400">
              <span>ส่วนลด</span>
              <span className="tabular-nums">-{formatPrice(data?.discount, currency)}</span>
            </p>
          )}
          <p className="mt-2 flex items-baseline justify-between pt-3">
            <span className="text-sm text-gray-400">ยอดรวม</span>
            <span className="text-3xl font-semibold tabular-nums tracking-tight text-white">
              {formatPrice(data?.total, currency)}
            </span>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Invoice
