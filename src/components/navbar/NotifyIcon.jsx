'use client'

import { FiShoppingCart } from 'react-icons/fi'
import React, { useState, useEffect } from 'react'
import { useCart } from 'react-use-cart'

// Internal imports
import CartDrawer from '@components/drawer/CartDrawer'

const NotifyIcon = ({ currency }) => {
  const { totalItems } = useCart()
  const [openCartDrawer, setOpenCartDrawer] = useState(false)
  const [isHydrated, setIsHydrated] = useState(false)
  let [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    setIsHydrated(true)
  }, [])

  return (
    <>
      <CartDrawer currency={currency} open={openCartDrawer} setOpen={setOpenCartDrawer} />
      <button
        type="button"
        aria-label={isHydrated ? `Cart with ${totalItems} items` : 'Cart'}
        onClick={() => setOpenCartDrawer(!openCartDrawer)}
        className="relative flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full text-gray-200 transition-colors hover:bg-white/[0.07] hover:text-white focus:outline-none"
      >
        {isHydrated && totalItems > 0 && (
          <span className="absolute z-10 top-0 right-0 inline-flex items-center justify-center p-1 h-5 w-5 text-xs font-medium leading-none text-red-100 transform -translate-x-1/2 -translate-y-1/2 bg-red-500 rounded-full">
            {totalItems}
          </span>
        )}
        <FiShoppingCart className="h-[22px] w-[22px] text-gray-100" aria-hidden="true" />
      </button>
      {/* <button
        type="button"
        aria-label="Notification"
        className="relative flex-shrink-0 rounded-full text-gray-200 p-1 mx-2 hover:text-white focus:outline-none"
      >
        null
      </button> */}

      <span className="mx-1 h-5 w-px bg-white/15" aria-hidden="true" />
    </>
  )
}

export default NotifyIcon
