'use client'

import { formatPrice } from '@lib/formatPrice'
import { useRouter } from 'next/navigation'
import { useCart } from 'react-use-cart'
import { IoClose } from 'react-icons/io5'
import { FiArrowRight } from 'react-icons/fi'

//internal import
import CartItem from '@components/cart/CartItem'
import { getUserSession } from '@lib/auth-client'
import { FiShoppingCart } from 'react-icons/fi'
import { notifyError } from '@utils/toast'
import Link from 'next/link'
import { useSetting } from '@context/SettingContext'
import { translations } from '@utils/translations'


// Hand-drawn empty state: an open, empty box with a moon and a few stars (matches the night theme)
const EmptyCartArt = () => (
  <svg viewBox="0 0 200 160" className="h-36 w-44" fill="none" aria-hidden="true">
    <path d="M150 22a15 15 0 1 0 12 24 12 12 0 0 1-12-24Z" stroke="#8BBB92" strokeWidth="1.6" strokeLinejoin="round" />
    <circle cx="48" cy="30" r="1.8" fill="#e9ebf3" />
    <circle cx="78" cy="16" r="1.2" fill="#9aa1b2" />
    <circle cx="116" cy="38" r="1.4" fill="#e9ebf3" />
    <circle cx="28" cy="70" r="1.2" fill="#9aa1b2" />
    <path d="M100 52v-0.1M100 44v16M92 52h16" stroke="#e9ebf3" strokeWidth="1.2" strokeLinecap="round" opacity="0.55" />
    <path d="M44 92l56-18 56 18-56 20-56-20Z" stroke="#e9ebf3" strokeWidth="1.6" strokeLinejoin="round" opacity="0.9" />
    <path d="M44 92v34l56 20v-34M156 92v34l-56 20" stroke="#e9ebf3" strokeWidth="1.6" strokeLinejoin="round" opacity="0.9" />
    <path d="M44 92L26 80l50-14M156 92l18-12-50-14" stroke="#8BBB92" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" />
    <path d="M70 148h60" stroke="#e9ebf3" strokeWidth="1.2" strokeLinecap="round" opacity="0.25" strokeDasharray="2 6" />
  </svg>
)

const Cart = ({ setOpen, currency }) => {
  const router = useRouter()
  const { isEmpty, items, cartTotal } = useCart()
  const { lang } = useSetting()
  const t = translations[lang] || translations.en

  const userInfo = getUserSession()

  return (
    <>
      <div className="flex flex-col h-full justify-between items-middle bg-[#0a0a13] border-l border-white/10 w-screen max-w-md">
        <div className="w-full flex justify-between items-center px-6 pt-6 pb-4">
          <h2 className="m-0 flex items-baseline gap-3 text-xl font-semibold tracking-tight text-white">
            {t.cart}
            {!isEmpty && (
              <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-medium text-gray-300">
                {items.length}
              </span>
            )}
          </h2>
          <button
            onClick={() => setOpen(false)}
            aria-label={t.close}
            title={t.close}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-lg text-gray-400 transition-colors hover:border-white/25 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8BBB92]"
          >
            <IoClose />
          </button>
        </div>

        <div className="overflow-y-scroll flex-grow scrollbar-hide w-full max-h-full px-6 py-2">
          {isEmpty && (
            <div className="flex h-full flex-col items-center justify-center px-8 text-center">
              <EmptyCartArt />
              <h3 className="pt-6 text-lg font-semibold text-white">{t.emptyCart}</h3>
              <p className="max-w-[18rem] pt-2 text-sm leading-6 text-gray-400">{t.emptyCartDesc}</p>
            </div>
          )}

          {items.map((item, i) => (
            <CartItem key={i + 1} item={item} currency={currency} />
          ))}
        </div>

        <div className="border-t border-white/10 px-6 pb-6 pt-5">
          <div className="flex items-end justify-between gap-4">
            <div>
              <span className="text-sm font-medium text-gray-300">{t.subtotal}</span>
              <span className="mt-0.5 block max-w-[15rem] text-xs leading-5 text-gray-500">
                {t.shippingNote}
              </span>
            </div>
            <span className="text-2xl font-semibold tracking-tight text-white">
              {formatPrice(cartTotal, currency)}
            </span>
          </div>

          <div className="mt-5 grid grid-cols-[1fr_1.4fr] gap-3">
            <Link
              href="/checkout-cart"
              onClick={(e) => {
                if (!userInfo?.email) {
                  e.preventDefault()
                  notifyError(t.loginFirst)
                  return
                }
                // going to the next page: close the cart drawer
                setOpen(false)
              }}
              className="inline-flex h-12 items-center justify-center rounded-xl border border-white/15 text-sm font-medium text-gray-200 transition-colors hover:border-white/30 hover:text-white active:translate-y-px"
            >
              {t.viewCart}
            </Link>
            <Link
              href="/checkout"
              onClick={(e) => {
                if (!userInfo?.email) {
                  e.preventDefault()
                  notifyError(t.loginFirst)
                  return
                }
                // going to the next page: close the cart drawer
                setOpen(false)
              }}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#2A835F] text-sm font-semibold text-white transition-colors hover:bg-[#238058] active:translate-y-px focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8BBB92] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a13]"
            >
              {t.checkout}
              <FiArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}

export default Cart
