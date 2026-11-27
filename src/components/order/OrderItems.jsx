import { formatPrice } from '@lib/formatPrice'
import React from 'react'

//internal imports

import { useSetting } from '@context/SettingContext'
import ImageWithFallback from '@components/common/ImageWithFallBack'

// Line items of an order (used in the order details drawer): hairline rows, total on the right.
// Text colours stay in the gray-400/500/white family so the print stylesheet keeps them readable.
const OrderItems = ({ data, currency, drawer }) => {
  const { lang } = useSetting()
  return (
    <ul role="list" className="divide-y divide-white/10">
      {data?.cart?.map((item, i) => (
        <li key={i} className="flex items-center gap-x-4 py-5">
          {drawer && (
            <ImageWithFallback
              img
              width={40}
              height={40}
              src={item?.image}
              alt={item.title}
              className="size-16 flex-none rounded-xl bg-white/5 object-cover"
            />
          )}
          <div className="min-w-0 flex-1">
            <p className="mb-0 break-words text-sm font-medium leading-6 text-white [overflow-wrap:anywhere]">{item.title}</p>
            <span className="mt-0.5 block truncate text-xs leading-5 tabular-nums text-gray-500">
              {lang === 'en' ? 'Qty' : 'จำนวน'}: {item.quantity} x {formatPrice(item.price, currency)}
            </span>
          </div>
          <div className="shrink-0 text-sm font-semibold tabular-nums text-white">
            {formatPrice(item.itemTotal, currency)}
          </div>
        </li>
      ))}
    </ul>
  )
}

export default OrderItems
