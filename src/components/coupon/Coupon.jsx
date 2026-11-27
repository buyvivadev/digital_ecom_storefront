import { formatPrice } from '@lib/formatPrice'
import dayjs from 'dayjs'
import OfferTimer from '@components/coupon/OfferTimer'
import { getShowingCoupons } from '@services/CouponServices'
import CouponCodeButton from '@components/coupon/CouponCodeButton'
import { getGlobalSetting } from '@services/SettingServices'
import { showingTranslateValue } from '@lib/translate'

const Coupon = async ({ couponInHome, lang = 'en' }) => {
  const { globalSetting } = await getGlobalSetting()
  const currency = globalSetting?.default_currency || '$'
  const { coupons, error } = await getShowingCoupons()

  const t = {
    expired: lang === 'th' ? 'หมดอายุแล้ว' : 'Expired',
    inactive: lang === 'th' ? 'หมดอายุ' : 'Inactive',
    active: lang === 'th' ? 'ใช้งานได้' : 'Active',
    coupon: lang === 'th' ? 'คูปอง' : 'Coupon',
    codeExpired: lang === 'th' ? 'โค้ดหมดอายุแล้ว' : 'Code expired',
    off: lang === 'th' ? 'ส่วนลด' : 'Off',
    minAmount:
      lang === 'th'
        ? '* คูปองนี้ใช้ได้เมื่อซื้อสินค้าครบ'
        : '* This coupon apply when shopping more then',
    minAmount2:
      lang === 'th'
        ? '* ใช้โค้ดนี้เมื่อซื้อสินค้าครบ'
        : '* This coupon code will apply when shopping more then',
  }

  // one row per coupon: big figure | title + conditions + countdown | the code (click to copy)
  const row = (coupon, compact) => {
    const isExpired = dayjs().isAfter(dayjs(coupon.endTime))
    const discount =
      coupon?.discountType?.type === 'fixed'
        ? formatPrice(coupon?.discountType?.value, currency)
        : `${coupon?.discountType?.value}%`

    return (
      <article
        key={coupon._id}
        className={`my-3 flex flex-col gap-4 rounded-2xl border border-white/15 bg-white/[0.03] p-5 transition-colors duration-200 hover:border-[#8BBB92]/40 sm:flex-row sm:items-center sm:gap-8 sm:px-7 sm:py-6 ${
          isExpired ? 'opacity-55' : ''
        }`}
      >
        <div className={compact ? 'sm:w-28 sm:shrink-0' : 'sm:w-40 sm:shrink-0'}>
          <p
            className={`font-semibold leading-none tracking-tight ${
              compact ? 'text-3xl' : 'text-5xl'
            } ${isExpired ? 'text-gray-500' : 'text-white'}`}
          >
            {discount}
          </p>
          <p className="mt-2 text-sm text-gray-400">{t.off}</p>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h3 className="text-base font-semibold leading-6 text-white">
              {showingTranslateValue(coupon?.title, lang)}
            </h3>
            <span
              className={`text-xs font-medium ${isExpired ? 'text-gray-500' : 'text-[#8BBB92]'}`}
            >
              {isExpired ? t.inactive : t.active}
            </span>
          </div>
          <p className="mt-1 text-sm leading-6 text-gray-400">
            {t.minAmount2}{' '}
            <span className="font-semibold text-gray-200">
              {formatPrice(coupon.minimumAmount, currency)}
            </span>
          </p>
          {!isExpired && (
            <p className="mt-2 text-xs text-gray-500">
              {lang === 'th' ? 'หมดเขตใน' : 'Ends in'}{' '}
              <span className="text-gray-300">
                <OfferTimer expiryTimestamp={new Date(coupon.endTime)} />
              </span>
            </p>
          )}
        </div>

        <div className={compact ? 'sm:w-36 sm:shrink-0' : 'sm:w-48 sm:shrink-0'}>
          {isExpired ? (
            <div className="rounded-xl border border-white/10 px-4 py-2.5 text-center">
              <span className="font-mono text-sm uppercase tracking-wider text-gray-500 line-through">
                {coupon.couponCode}
              </span>
              <p className="mt-0.5 text-xs text-gray-500">{t.codeExpired}</p>
            </div>
          ) : (
            <CouponCodeButton coupon={coupon} />
          )}
        </div>
      </article>
    )
  }

  return (
    <>
      {error ? (
        <p className="flex justify-center align-middle items-center m-auto text-xl text-red-500">
          <span>{error}</span>
        </p>
      ) : couponInHome ? (
        coupons?.slice(0, 2).map((coupon) => row(coupon, true))
      ) : (
        coupons?.map((coupon) => row(coupon, false))
      )}
    </>
  )
}

export default Coupon
