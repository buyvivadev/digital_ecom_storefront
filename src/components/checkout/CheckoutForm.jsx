'use client'

import PaymentProgress from '@components/common/PaymentProgress'
import { formatPrice } from '@lib/formatPrice'
import React, { useEffect, useState } from 'react'
import { CardElement } from '@stripe/react-stripe-js'
import Link from 'next/link'
import Image from 'next/image'
import { IoBagHandle, IoWalletSharp } from 'react-icons/io5'
import { ImCreditCard } from 'react-icons/im'
import fin247 from '../fin247_payment.jpeg'
import qrprompt from '../QR.png'
import { useRouter } from 'next/navigation'

//internal import
import Label from '@components/form/Label'
import Error from '@components/form/Error'
import CartItem from '@components/cart/CartItem'
import InputArea from '@components/form/InputArea'
import InputShipping from '@components/form/InputShipping'
import InputPayment from '@components/form/InputPayment'
import useCheckoutSubmit from '@hooks/useCheckoutSubmit'
import { Input } from '@components/ui/input'
import { Button } from '@components/ui/button'
import SwitchToggle from '@components/form/SwitchToggle'
import { useSetting } from '@context/SettingContext'
import { translations } from '@utils/translations'
import { getUserSession } from '@lib/auth-client'

const Fin247Icon = () => (
  <Image src={fin247} alt="fin247" width={24} height={24} className="object-contain" />
)

const QrCodePay = () => (
  <Image src={qrprompt} alt="qrprompt" width={24} height={24} className="object-contain" />
)

const CheckoutForm = ({ shippingAddress, hasShippingAddress }) => {
  const { lang } = useSetting()
  const t = translations[lang] || translations.en

  // block "<" and ">" so no HTML/<script> can be typed into the order's customer details
  const noHtmlRule = {
    pattern: {
      value: /^[^<>]*$/,
      message: lang === 'th' ? 'ห้ามใช้เครื่องหมาย < หรือ >' : '"<" and ">" are not allowed',
    },
  }
  const [mounted, setMounted] = useState(false)
  const router = useRouter()
  useEffect(() => setMounted(true), [])

  const {
    error,
    stripe,
    couponInfo,
    couponRef,
    total,
    isEmpty,
    items,
    cartTotal,
    currency,
    register,
    errors,
    showCard,
    setShowCard,
    handleSubmit,
    submitHandler,
    handleShippingCost,
    handleCouponCode,
    handleRemoveCoupon,
    discountAmount,
    shippingCost,
    isCheckoutSubmit,
    useExistingAddress,
    isCouponAvailable,
    globalSetting,
    storeSetting,
    storeCustomization,
    showingTranslateValue,
    handleDefaultShippingAddress,
  } = useCheckoutSubmit({ shippingAddress })

  // Settings > Checkout: 'auto' (ask only when the cart has a physical product), 'off' or 'always'.
  // Items added before the digital flag existed have no flag and count as physical.
  const shippingMode =
    globalSetting?.shipping_address_mode ||
    (globalSetting?.shipping_address_enabled === false ? 'off' : 'auto')
  // Ask the shop which products are digital RIGHT NOW. The flag saved in the cart can be old (the product
  // may have been edited after it was added) and the server decides from the database too.
  const [freshDigital, setFreshDigital] = useState(null)
  const cartIds = items.map((i) => String(i.id).slice(0, 24)).join(',')
  useEffect(() => {
    if (!cartIds) return setFreshDigital(null)
    let cancelled = false
    fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/digital/flags`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ids: cartIds.split(',') }),
    })
      .then((r) => r.json())
      .then((d) => !cancelled && setFreshDigital(new Set(d?.digitalIds || [])))
      .catch(() => !cancelled && setFreshDigital(null))
    return () => {
      cancelled = true
    }
  }, [cartIds])

  const onlyDigital =
    items.length > 0 &&
    items.every((i) =>
      freshDigital ? freshDigital.has(String(i.id).slice(0, 24)) : Boolean(i.isDigital),
    )
  const showShipping =
    shippingMode === 'always' ? true : shippingMode === 'off' ? false : !onlyDigital

  // Digital-only cart: nothing to type. Name and e-mail come from the account (the file and the
  // receipt are sent to that e-mail), the customer only picks how to pay.
  const userInfo = getUserSession()
  const hidePersonal = onlyDigital && shippingMode !== 'always'

  // no shipping section -> no shipping cost
  useEffect(() => {
    if (!showShipping) handleShippingCost(0)
  }, [showShipping])

  const checkout = storeCustomization?.checkout
  if (!mounted) return null

  return (
    <div className="mx-auto w-full pb-16 pt-8 lg:pt-12">
      {isCheckoutSubmit && <PaymentProgress />}
      {/* one headline for the whole page (no step numbers) */}
      <div className="mb-10 border-b border-white/10 pb-8">
        <span className="mb-4 block h-0.5 w-10 bg-[#8BBB92]" aria-hidden="true" />
        <h1 className="text-3xl font-semibold leading-tight tracking-tight text-white lg:text-4xl">
          {lang === 'th' ? 'ใกล้ได้ของแล้ว' : 'Almost yours'}
        </h1>
        <p className="mt-3 max-w-xl text-base leading-7 text-gray-400">
          {lang === 'th'
            ? 'กรอกข้อมูลของคุณ เลือกวิธีชำระเงิน แล้วยืนยันคำสั่งซื้อได้เลย'
            : 'Fill in your details, pick how to pay, and confirm your order.'}
        </p>
      </div>

      {/* summary on the left, the form on the right */}
      <div className="grid items-start gap-12 lg:grid-cols-[380px_1fr] lg:gap-16">
      {/* checkout form */}
      <div className="order-2 flex h-full min-w-0 flex-col lg:order-2">
        <div className="mt-5 md:mt-0 md:col-span-2">
          <form onSubmit={handleSubmit(submitHandler)}>
            {showShipping && hasShippingAddress && (
              <div className="flex justify-end my-2">
                <SwitchToggle
                  id="shipping-address"
                  title={t.useDefaultAddress}
                  processOption={useExistingAddress}
                  handleProcess={handleDefaultShippingAddress}
                />
              </div>
            )}
            {hidePersonal ? (
              <p className="mb-2 text-sm leading-6 text-gray-400">
                {lang === 'th' ? 'ส่งไฟล์และใบเสร็จไปที่' : 'Your files and receipt will be sent to'}{' '}
                <span className="font-medium text-white">{userInfo?.email}</span>
              </p>
            ) : (
            <div className="form-group">
              <h2 className="pb-5 text-sm font-medium text-[#8BBB92]">
                {showingTranslateValue(checkout?.personal_details)}
              </h2>
              <div className="grid grid-cols-6 gap-6">
                <div className="col-span-6 sm:col-span-3">
                  <InputArea
                    register={register}
                    validation={noHtmlRule}
                    label={showingTranslateValue(checkout?.first_name)}
                    name="firstName"
                    autocomplete="given-name"
                    type="text"
                    placeholder={lang === 'th' ? 'ชื่อ' : 'John'}
                  />
                  <Error errorMessage={errors.firstName} />
                </div>

                <div className="col-span-6 sm:col-span-3">
                  <InputArea
                    register={register}
                    validation={noHtmlRule}
                    label={showingTranslateValue(checkout?.last_name)}
                    name="lastName"
                    autocomplete="family-name"
                    type="text"
                    placeholder={lang === 'th' ? 'นามสกุล' : 'Doe'}
                  />
                  <Error errorMessage={errors.lastName} />
                </div>

                <div className="col-span-6 sm:col-span-3">
                  <InputArea
                    register={register}
                    label={showingTranslateValue(checkout?.email_address)}
                    name="email"
                    autocomplete="email"
                    type="email"
                    placeholder={lang === 'th' ? 'อีเมลของคุณ' : 'youremail@gmail.com'}
                  />
                  <Error errorMessage={errors.email} />
                </div>

                <div className="col-span-6 sm:col-span-3">
                  <InputArea
                    register={register}
                    validation={noHtmlRule}
                    label={showingTranslateValue(checkout?.checkout_phone)}
                    name="contact"
                    autocomplete="tel"
                    type="tel"
                    placeholder={lang === 'th' ? 'เบอร์โทรศัพท์' : '+062-6532956'}
                  />
                  <Error errorMessage={errors.contact} />
                </div>
              </div>
            </div>
            )}

            {showShipping && (
            <div className="form-group mt-10 border-t border-white/10 pt-10">
              <h2 className="pb-5 text-sm font-medium text-[#8BBB92]">
                {showingTranslateValue(checkout?.shipping_details)}
              </h2>

              <div className="grid grid-cols-6 gap-6 mb-8">
                <div className="col-span-6">
                  <InputArea
                    register={register}
                    validation={noHtmlRule}
                    label={
                      lang === 'th' ? showingTranslateValue(checkout?.street_address) : 'Full Address'
                    }
                    name="address"
                    autocomplete="street-address"
                    type="text"
                    placeholder={lang === 'th' ? 'บ้านเลขที่ ถนน แขวง เขต' : 'Input your full address'}
                  />
                  <Error errorMessage={errors.address} />
                </div>

                <div className="col-span-6 sm:col-span-6 lg:col-span-2">
                  <InputArea
                    register={register}
                    validation={noHtmlRule}
                    label={lang === 'th' ? 'ตำบล/แขวง' : 'Sub-district'}
                    name="area"
                    autocomplete="address-level3"
                    type="text"
                    placeholder={lang === 'th' ? 'ตำบล/แขวง' : 'Sub-district'}
                  />
                  <Error errorMessage={errors.area} />
                </div>

                <div className="col-span-6 sm:col-span-6 lg:col-span-2">
                  <InputArea
                    register={register}
                    validation={noHtmlRule}
                    label={lang === 'th' ? 'อำเภอ/เขต' : 'District'}
                    name="city"
                    autocomplete="address-level2"
                    type="text"
                    placeholder={lang === 'th' ? 'อำเภอ/เขต' : 'District'}
                  />
                  <Error errorMessage={errors.city} />
                </div>

                <div className="col-span-6 sm:col-span-3 lg:col-span-2">
                  <InputArea
                    register={register}
                    validation={noHtmlRule}
                    label={lang === 'th' ? showingTranslateValue(checkout?.country) : 'Province'}
                    name="country"
                    autocomplete="address-level1"
                    type="text"
                    placeholder={lang === 'th' ? 'จังหวัด' : 'Province'}
                  />
                  <Error errorMessage={errors.country} />
                </div>

                <div className="col-span-6 sm:col-span-3 lg:col-span-2">
                  <InputArea
                    register={register}
                    validation={noHtmlRule}
                    label={lang === 'th' ? showingTranslateValue(checkout?.zip_code) : 'Zip Code'}
                    name="zipCode"
                    autocomplete="postal-code"
                    type="text"
                    placeholder={lang === 'th' ? 'รหัสไปรษณีย์' : 'Enter zip code'}
                  />
                  <Error errorMessage={errors.zipCode} />
                </div>
              </div>

              {/* Opt-in: also save this address as the default shipping address (/user/shipping-address) */}
              <label className="mt-4 mb-6 flex cursor-pointer select-none items-center gap-2 text-sm text-gray-300">
                <input
                  type="checkbox"
                  {...register('saveAsDefaultAddress')}
                  className="h-4 w-4 rounded border-gray-300 accent-emerald-500"
                />
                {t.saveAsDefaultAddress}
              </label>

              <Label label={showingTranslateValue(checkout?.shipping_cost)} required />
              <div className="grid grid-cols-6 gap-6">
                <div className="col-span-6 sm:col-span-3">
                  <InputShipping
                    currency={currency}
                    register={register}
                    handleShippingCost={handleShippingCost}
                    name={showingTranslateValue(checkout?.shipping_name_one)}
                    description={showingTranslateValue(checkout?.shipping_one_desc)}
                    value={Number(checkout?.shipping_one_cost) || 50}
                  />
                  <Error errorMessage={errors.shippingOption} />
                </div>

                {/* <div className="col-span-6 sm:col-span-3">
                  <InputShipping
                    currency={currency}
                    register={register}
                    handleShippingCost={handleShippingCost}
                    name={showingTranslateValue(checkout?.shipping_name_two)}
                    description={showingTranslateValue(checkout?.shipping_two_desc)}
                    value={Number(checkout?.shipping_two_cost) || 20}
                  />
                  <Error errorMessage={errors.shippingOption} />
                </div> */}
              </div>
            </div>
            )}

            <div
              className={`form-group ${hidePersonal ? 'mt-6' : 'mt-10 border-t border-white/10 pt-10'}`}
            >
              <h2 className="pb-5 text-sm font-medium text-[#8BBB92]">
                {showingTranslateValue(checkout?.payment_method)}
              </h2>
              {showCard && (
                <div className="mb-3">
                  <CardElement /> <p className="text-red-400 text-sm mt-1">{error}</p>
                </div>
              )}
              <div className="grid sm:grid-cols-3 grid-cols-1 gap-4">
                <div className="">
                  <InputPayment
                    setShowCard={setShowCard}
                    register={register}
                    name="QR PromptPay"
                    value="QRCode"
                    Icon={QrCodePay}
                  />
                  <Error errorMessage={errors.paymentMethod} />
                </div>
              </div>
            </div>

            <div className="mt-12 flex flex-col-reverse gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <Button
                  type="button"
                  variant="ghost"
                  className="h-14 w-full rounded-2xl border border-white/20 px-8 text-base text-gray-200 hover:border-white/40 hover:bg-white/5 hover:text-white dark:hover:bg-white/5 sm:w-auto sm:min-w-[14rem]"
                  onClick={() => router.push('/')}
                >
                  {showingTranslateValue(checkout?.continue_button)}
                </Button>
              </div>
              <div>
                <Button
                  type="submit"
                  variant="create"
                  disabled={isEmpty || !stripe || isCheckoutSubmit}
                  isLoading={isCheckoutSubmit}
                  className="h-14 w-full rounded-2xl px-8 text-base font-semibold sm:w-auto sm:min-w-[17rem]"
                >
                  {isCheckoutSubmit ? (
                    t.processing
                  ) : (
                    <span className="flex justify-center text-center">
                      {showingTranslateValue(checkout?.confirm_button)}
                    </span>
                  )}
                </Button>
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* cart section */}
      <div className="order-1 flex h-full flex-col lg:sticky lg:top-28 lg:order-1">
        <div className="order-1 rounded-2xl border border-white/10 bg-[#0e0e16] p-6 sm:order-2 lg:p-8">
          <h2 className="pb-5 text-xl font-semibold tracking-tight text-white">
            {showingTranslateValue(checkout?.order_summary)}
          </h2>

          <div className="block max-h-72 w-full flex-grow overflow-y-scroll rounded-xl border border-white/10 px-3 scrollbar-hide">
            {items.map((item) => (
              <CartItem key={item.id} item={item} currency={currency} />
            ))}

            {isEmpty && (
              <div className="text-center py-10">
                <span className="flex justify-center my-auto text-gray-500 font-semibold text-4xl">
                  <IoBagHandle />
                </span>
                <h2 className="font-medium text-sm pt-2 text-gray-600">{t.noItemYet}</h2>
              </div>
            )}
          </div>

          <div className="flex items-center mt-4 py-4 lg:py-4 text-sm w-full font-semibold text-heading last:border-b-0 last:text-base last:pb-0">
            <form className="w-full">
              {couponInfo.couponCode ? (
                <span className="bg-emerald-50 px-4 py-3 leading-tight w-full rounded-md flex items-center justify-between gap-3">
                  <p className="text-[#8BBB92]">{t.couponApplied}</p>
                  <span className="flex items-center gap-3">
                    <span className="text-red-500 text-right">{couponInfo.couponCode}</span>
                    <button
                      type="button"
                      onClick={handleRemoveCoupon}
                      className="text-xs font-medium text-gray-500 underline hover:text-red-500"
                    >
                      {t.removeCoupon}
                    </button>
                  </span>
                </span>
              ) : (
                <div className="flex flex-row items-start justify-end">
                  <Input
                    ref={couponRef}
                    type="text"
                    placeholder={t.couponPlaceholder}
                    className="mr-2 h-11 rounded-xl border border-white/15 px-4 py-2 focus:outline-none"
                  />
                  <Button onClick={handleCouponCode} className="h-11 rounded-xl px-5" variant="create">
                    {showingTranslateValue(checkout?.apply_button)}
                  </Button>
                </div>
              )}
            </form>
          </div>

          <div className="flex items-center py-2 text-sm w-full font-semibold text-gray-500 last:border-b-0 last:text-base last:pb-0">
            {showingTranslateValue(checkout?.sub_total)}
            <span className="ml-auto flex-shrink-0 text-gray-800 font-bold">
              {formatPrice(cartTotal, currency)}
            </span>
          </div>
          <div className="flex items-center py-2 text-sm w-full font-semibold text-gray-500 last:border-b-0 last:text-base last:pb-0">
            {showingTranslateValue(checkout?.shipping_cost)}
            <span className="ml-auto flex-shrink-0 text-gray-800 font-bold">
              {formatPrice(shippingCost, currency)}
            </span>
          </div>
          <div className="flex items-center py-2 text-sm w-full font-semibold text-gray-500 last:border-b-0 last:text-base last:pb-0">
            {showingTranslateValue(checkout?.discount)}
            <span className="ml-auto flex-shrink-0 font-bold text-orange-400">
              {formatPrice(discountAmount, currency)}
            </span>
          </div>
          <div className="mt-4 border-t border-white/10">
            <div className="flex items-center font-bold justify-between pt-5 text-sm uppercase">
              {showingTranslateValue(checkout?.total_cost)}
              <span className="text-2xl font-semibold tracking-tight text-white">
                {formatPrice(total, currency)}
              </span>
            </div>
          </div>
        </div>
      </div>
      </div>
    </div>
  )
}

export default CheckoutForm
