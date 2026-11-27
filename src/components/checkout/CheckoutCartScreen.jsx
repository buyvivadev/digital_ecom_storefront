'use client'

import { formatPrice } from '@lib/formatPrice'
import React from 'react'
import { IoReturnUpBackOutline } from 'react-icons/io5'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import EmptyBoxArt from '@components/common/EmptyBoxArt'
import { useRouter } from 'next/navigation'
import { getUserSession } from '@lib/auth-client'

// internal import
import CartItem from '@components/cart/CartItem'
import useCheckoutSubmit from '@hooks/useCheckoutSubmit'
import useUtilsFunction from '@hooks/useUtilsFunction'
import { useSetting } from '@context/SettingContext'
import { translations } from '@utils/translations'
import { Input } from '@components/ui/input'
import { Button } from '@components/ui/button'

const CheckoutCartScreen = () => {
  const router = useRouter()
  const userInfo = getUserSession()

  const { storeCustomization, globalSetting, lang } = useSetting()
  const t = translations[lang] || translations.en

  const { showingTranslateValue } = useUtilsFunction()

  const {
    total,
    isEmpty,
    items,
    cartTotal,
    couponInfo,
    couponRef,
    handleCouponCode,
    discountAmount,
  } = useCheckoutSubmit({})

  const currency = globalSetting?.default_currency || '$'

  const checkout = storeCustomization?.checkout

  const handleCheckout = () => {
    if (items?.length <= 0) return

    if (!userInfo) {
      router.push(`/auth/login?redirectUrl=checkout`)
    } else {
      router.push('/checkout')
    }
  }

  return (
    <div className="mx-auto max-w-screen-2xl px-4 pb-16 pt-10 sm:px-10 lg:pt-14">
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        {/* LEFT: CART ITEMS */}
        <div className="w-full">
          <h1 className="border-b border-white/10 pb-5 text-3xl font-semibold tracking-tight text-white">{t.cart}</h1>

          <div className="w-full block mt-3">
            {items.map((item) => (
              <CartItem key={item.id} item={item} currency={currency} />
            ))}

            {isEmpty && (
              <div className="mt-10 flex flex-col h-full justify-center">
                <div className="flex flex-col items-center">
                  <EmptyBoxArt />
                  <h3 className="pt-6 text-lg font-semibold text-white">{t.emptyCart}</h3>
                  <p className="px-12 pt-2 text-center text-sm text-gray-400">
                    {t.emptyCartDesc}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT: SUMMARY */}
        <div>
          <div className="rounded-2xl border border-white/10 bg-[#0e0e16] lg:sticky lg:top-28">
            <div className="p-8">
              <h2 className="text-xl font-semibold tracking-tight text-white">
                {showingTranslateValue(checkout?.order_summary)}
              </h2>

              <div className="mt-3 divide-y divide-white/10 text-sm">
                {/* Subtotal */}
                <div className="flex justify-between py-3">
                  <span className="font-semibold">
                    {showingTranslateValue(checkout?.sub_total)}
                  </span>
                  <span className="font-semibold">
                    {formatPrice(cartTotal, currency)}
                  </span>
                </div>

                {/* Discount */}
                <div className="flex justify-between py-3">
                  <span className="font-semibold">{showingTranslateValue(checkout?.discount)}</span>
                  <span className="font-semibold">
                    {formatPrice(discountAmount, currency)}
                  </span>
                </div>

                {/* Coupon */}
                <form className="w-full mt-8">
                  {couponInfo.couponCode ? (
                    <span className="flex justify-between rounded-xl border border-[#8BBB92]/30 px-4 py-3">
                      <p className="text-[#8BBB92]">{t.couponApplied}</p>
                      <span className="text-red-500 font-semibold">{couponInfo.couponCode}</span>
                    </span>
                  ) : (
                    <div className="flex">
                      <Input
                        ref={couponRef}
                        type="text"
                        placeholder={t.couponPlaceholder}
                        className="mr-1"
                      />
                      <Button onClick={handleCouponCode} className="h-11 rounded-xl px-5" variant="create">
                        {showingTranslateValue(checkout?.apply_button)}
                      </Button>
                    </div>
                  )}
                </form>
              </div>
            </div>

            {/* TOTAL + BUTTON */}
            <div className="rounded-b-2xl border-t border-white/10 p-8">
              <p className="flex justify-between font-semibold">
                <span>
                  <span className="text-sm">{showingTranslateValue(checkout?.total_cost)}</span>
                  <span className="block text-sm text-gray-500">
                    {t.shippingNote}
                  </span>
                </span>

                <span className="text-2xl font-semibold tracking-tight text-white">
                  {formatPrice(total, currency)}
                </span>
              </p>

              <div className="flex space-x-3 mt-8">
                <button
                  onClick={() => router.push('/')}
                  className="inline-flex h-12 flex-1 items-center justify-center rounded-xl border border-white/15 px-3 text-gray-200 transition-colors hover:border-white/30 hover:text-white"
                >
                  <span className="text-xl mr-2">
                    <IoReturnUpBackOutline />
                  </span>
                  {t.continueShopping}
                </button>

                {/* Checkout */}
                <button
                  onClick={handleCheckout}
                  className="inline-flex h-12 flex-1 items-center justify-center rounded-xl bg-[#2A835F] px-3 font-semibold text-white transition-colors hover:bg-[#238058] active:translate-y-px"
                >
                  {t.checkout}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default dynamic(() => Promise.resolve(CheckoutCartScreen), {
  ssr: false,
})
