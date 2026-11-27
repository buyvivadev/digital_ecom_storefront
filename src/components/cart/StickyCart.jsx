'use client'

import { formatPrice } from '@lib/formatPrice'
import dynamic from 'next/dynamic'
import React, { useState } from 'react'
import { IoCartOutline } from 'react-icons/io5'
import { useCart } from 'react-use-cart'
import { useSetting } from '@context/SettingContext'

//internal import
import CartDrawer from '@components/drawer/CartDrawer'

// Floating cart button at the bottom-right (desktop). Mobile already has the bottom bar.
const StickyCart = ({ currency }) => {
  const { totalItems, cartTotal } = useCart()
  const [openCartDrawer, setOpenCartDrawer] = useState(false)
  const { lang } = useSetting()

  const itemText = lang === 'th' ? 'รายการ' : 'Items'

  return (
    <>
      <CartDrawer currency={currency} open={openCartDrawer} setOpen={setOpenCartDrawer} />
      {!openCartDrawer && (
        <button
          type="button"
          aria-label={`Cart, ${totalItems} ${itemText}, ${formatPrice(cartTotal, currency)}`}
          title={`${totalItems} ${itemText} · ${formatPrice(cartTotal, currency)}`}
          onClick={() => setOpenCartDrawer(true)}
          className="fixed bottom-7 right-7 z-30 hidden lg:flex h-14 w-14 items-center justify-center rounded-full bg-[#2A835F] text-white shadow-[0_8px_24px_-8px_rgba(0,0,0,0.7)] transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8BBB92] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07070d]"
        >
          <IoCartOutline className="h-7 w-7" aria-hidden="true" />
          {totalItems > 0 && (
            // key = count, so the badge re-mounts and plays the little bump each time an item is added
            <span
              key={totalItems}
              className="cart-bump absolute -right-1 -top-1 flex h-6 min-w-6 items-center justify-center rounded-full bg-[#ffffff] px-1.5 text-xs font-semibold text-[#12544F] ring-2 ring-[#07070d]"
            >
              {totalItems}
            </span>
          )}
        </button>
      )}
    </>
  )
}

export default dynamic(() => Promise.resolve(StickyCart), { ssr: false })
