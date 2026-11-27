'use client'
import { formatPrice } from '@lib/formatPrice'
import React from 'react'
import { formatThai } from '@lib/thaiTime'
import { useSetting } from '@context/SettingContext'

// One order as a row (no table): id + date + status on the left, total + action on the right,
// method / shipping / cost / tracking as quiet label-value pairs underneath.
// `text` = column labels, `action` = the button rendered under the total.
const OrderHistory = ({ order, text, action }) => {
  const { globalSetting, lang } = useSetting()
  const currency = globalSetting?.default_currency || '$'

  const statusText = {
    en: {
      delivered: 'Delivered',
      pending: 'Pending',
      cancel: 'Cancel',
      processing: 'Processing',
      expired: 'Payment Expired',
    },
    th: {
      delivered: 'จัดส่งแล้ว',
      pending: 'รอดำเนินการ',
      cancel: 'ยกเลิก',
      processing: 'กำลังดำเนินการ',
      expired: 'หมดเวลาชำระเงิน',
    },
  }[lang] || {
    delivered: 'Delivered',
    pending: 'Pending',
    cancel: 'Cancel',
    processing: 'Processing',
    expired: 'Payment Expired',
  }

  // status -> dot colour + label (same mapping as before)
  let status = null
  if (order.status === 'Delivered' || order.status === 'delivered') {
    status = { dot: 'text-green-400', label: statusText.delivered }
  } else if (order.status === 'Pending' || order.status === 'pending') {
    status = { dot: 'text-orange-400', label: statusText.pending }
  } else if (order.status === 'Cancel' || order.status === 'cancel') {
    status = { dot: 'text-red-400', label: statusText.cancel }
  } else if (order.status === 'Processing' || order.status === 'processing') {
    status = { dot: 'text-emerald-400', label: statusText.processing }
  } else if (order.status === 'payment_expired' || order.status === 'expired') {
    status = { dot: 'text-red-500', label: statusText.expired }
  }

  const tracking = order?.trackingNumber
    ? order.trackingNumber.length > 15
      ? `${order.trackingNumber.slice(0, 15)}...`
      : order.trackingNumber
    : null

  const pair = 'min-w-0'
  const dt = 'text-xs leading-5 text-gray-200'
  const dd = 'mt-0.5 truncate text-sm leading-6 text-white'

  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-6 gap-y-5 md:gap-y-4">
      {/* id, date, status */}
      <div className="min-w-0">
        {/* label, id and date on one line; the id is the loud part so orders are easy to tell apart */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="inline-flex items-center gap-3 rounded-lg border border-[#8BBB92]/40 bg-[#8BBB92]/15 px-3.5 py-1">
            <span className="text-sm leading-6 text-gray-300">{text.orderId}</span>
            <span className="text-2xl font-bold uppercase leading-9 tracking-wide tabular-nums text-[#8BBB92]">
              {order?._id?.substring(20, 24)}
            </span>
          </span>
          <span className="text-sm leading-6 tabular-nums text-gray-200">
            <span className="sr-only">{text.orderTime}: </span>
            {formatThai(order.createdAt, 'MM/DD/YYYY')}
          </span>
        </div>
        {status && (
          <p className="mt-2 flex items-center gap-2 text-sm leading-6 text-white">
            <span className={`h-2 w-2 shrink-0 rounded-full bg-current ${status.dot}`} aria-hidden="true" />
            <span className="sr-only">{text.status}: </span>
            {status.label}
          </p>
        )}
      </div>

      {/* action */}
      <div className="flex flex-col items-end">
        <div>{action}</div>
      </div>

      {/* secondary details */}
      <dl className="col-span-2 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-5">
        <div className={pair}>
          <dt className={dt}>{text.method}</dt>
          <dd className={dd} title={order.paymentMethod}>{order.paymentMethod}</dd>
        </div>
        <div className={pair}>
          <dt className={dt}>{text.shipping}</dt>
          <dd className={dd}>
            {order.isDigitalOrder ? (lang === 'th' ? 'จัดส่งในอีเมล' : 'Sent by email') : order.shippingOption}
          </dd>
        </div>
        <div className={pair}>
          <dt className={dt}>{text.shippingCost}</dt>
          <dd className={`${dd} tabular-nums`}>{formatPrice(order.shippingCost, currency)}</dd>
        </div>
        <div className={pair}>
          <dt className={dt}>{text.trackingNum}</dt>
          <dd className={`${dd} tabular-nums`} title={order?.trackingNumber || undefined}>
            {tracking ?? <span className="text-gray-300">-</span>}
          </dd>
        </div>
        <div className={pair}>
          <dt className={dt}>{text.total}</dt>
          <dd className={`${dd} font-semibold tabular-nums`}>{formatPrice(order?.total, currency)}</dd>
        </div>
      </dl>
    </div>
  )
}

export default OrderHistory
