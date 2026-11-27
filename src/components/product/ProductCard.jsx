'use client'

import { useEffect, useRef, useState } from 'react'
import { IoAdd, IoRemove, IoExpand, IoBagAdd } from 'react-icons/io5'
import { useCart } from 'react-use-cart'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'

//internal import
import Price from '@components/common/Price'
import Stock from '@components/common/Stock'
import { notifyError } from '@utils/toast'
import Rating from '@components/common/Rating'
import useAddToCart from '@hooks/useAddToCart'
import { useSetting } from '@context/SettingContext'
import Discount from '@components/common/Discount'
import { handleLogEvent } from 'src/lib/analytics'
import useUtilsFunction from '@hooks/useUtilsFunction'
import ProductModal from '@components/modal/ProductModal'
import ImageWithFallback from '@components/common/ImageWithFallBack'

const ProductCard = ({ product, attributes }) => {
  const modalRef = useRef(null)
  const [modalOpen, setModalOpen] = useState(false)
  const { globalSetting, lang } = useSetting()

  // same rule as the add-to-cart guard below: only a real stock value of 0 (or less) is "sold out"
  const isOutOfStock =
    product?.stock !== undefined && product?.stock !== null && Number(product.stock) < 1
  const soldOutText = lang === 'th' ? 'สินค้าหมด' : 'Sold out'

  const { items, updateItemQuantity, inCart } = useCart()

  const { handleAddItem, handleIncreaseQuantity } = useAddToCart()

  const { showingTranslateValue } = useUtilsFunction()

  const { data: session } = useSession()
  const router = useRouter()

  const currency = globalSetting?.default_currency || '$'

  const handleAddToCart = (p) => {
    if (p.stock < 1) return notifyError('Insufficient stock!')

    if (p?.variants?.length > 0) {
      setModalOpen(true)
      return
    }

    handleAddItem(
      {
        ...p,
        id: p._id,
        price: p.prices?.price,
        originalPrice: p.prices?.originalPrice,
        title: showingTranslateValue(p?.title),
      },
      1,
    )
  }

  // Close on outside click
  useEffect(() => {
    function handleClickOutside(e) {
      if (modalRef.current && !modalRef.current.contains(e.target)) {
        setModalOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <>
      {modalOpen && (
        <ProductModal
          product={product}
          modalOpen={modalOpen}
          attributes={attributes}
          globalSetting={globalSetting}
          setModalOpen={setModalOpen}
        />
      )}

      <div className="group glass glass-hover relative flex flex-col overflow-hidden rounded-2xl p-2">
        <div className="relative w-full aspect-square overflow-hidden rounded-xl">
          {!isOutOfStock && (
            <div className="absolute top-2 left-2 z-10">
              <Discount product={product} />
            </div>
          )}
          <Link href={`/product/${product?.slug}`} className="absolute inset-0 bg-[#f3f4f8]">
            <ImageWithFallback
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              alt="product"
              src={product.image?.[0]}
              quality={90}
              className={`object-contain p-3 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] ${isOutOfStock ? 'grayscale opacity-60' : ''}`}
            />
          </Link>

          {/* Sold-out label */}
          {isOutOfStock && (
            <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
              <span className="rounded-full bg-gray-900/90 px-6 py-2.5 text-base font-bold text-white shadow-lg">
                {soldOutText}
              </span>
            </div>
          )}

          {/* Quick View */}
          <div className="absolute inset-x-1 bottom-4 flex justify-center opacity-100 lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">
            <button
              onClick={() => {
                setModalOpen(true)
                handleLogEvent(
                  'product',
                  `opened ${showingTranslateValue(product?.title)} product modal`,
                )
              }}
              className="bg-[#0e0e19]/90 text-white ring-1 ring-white/20 px-4 py-2 rounded-full shadow text-sm hover:text-[#8BBB92]"
            >
              <IoExpand />
            </button>
          </div>

          {/* Add to cart / quantity (hidden when sold out) */}
          <div
            className={`${isOutOfStock ? 'hidden' : 'flex'} absolute bottom-3 right-3 z-10 items-center justify-center rounded-full bg-[#0e0e19] text-gray-100 ring-1 ring-white/15 shadow-lg shadow-black/40 transition-all duration-300 ease-in-out hover:bg-[#1a1a2a] hover:text-[#8BBB92]`}
          >
            {inCart(product._id) ? (
              items.map(
                (item) =>
                  item.id === product._id && (
                    <div
                      key={item.id}
                      className="flex flex-col w-11 h-22 items-center p-1 justify-between bg-[#2A835F] text-white ring-2 ring-[#0e0e19] rounded-full"
                    >
                      <button onClick={() => updateItemQuantity(item.id, item.quantity - 1)}>
                        <span className="text-xl cursor-pointer">
                          <IoRemove />
                        </span>
                      </button>
                      <p className="text-sm px-1 font-medium">{item.quantity}</p>
                      <button onClick={() => handleIncreaseQuantity(item)}>
                        <span className="text-lg cursor-pointer">
                          <IoAdd />
                        </span>
                      </button>
                    </div>
                  ),
              )
            ) : (
              <button
                onClick={() => handleAddToCart(product)}
                className="w-11 h-11 flex items-center justify-center rounded-full cursor-pointer border-2 bg-[#2A835F] text-white border-gray-10 font-medium transition-colors duration-300 hover:border-accent hover:bg-[#8BBB92] hover:border-[#8BBB92] hover:text-gray-50 focus:border-[#2A835F] focus:bg-[#2A835F] focus:text-gray-50"
              >
                <IoBagAdd className="text-xl" />
              </button>
            )}
          </div>
        </div>

        {/* Info */}
        <div
          className={`flex flex-1 flex-col gap-1.5 px-2 pt-3 pb-2 ${isOutOfStock ? 'opacity-60' : ''}`}
        >
          <Link
            href={`/product/${product?.slug}`}
            title={showingTranslateValue(product?.title)}
            className={`line-clamp-2 py-0.5 text-base font-semibold leading-6 hover:text-[#8BBB92] ${isOutOfStock ? 'text-gray-500' : 'text-gray-100'}`}
          >
            {showingTranslateValue(product?.title)}
          </Link>

          <div>
            <Price
              card
              product={product}
              currency={currency}
              price={product?.isCombination ? product?.variants[0]?.price : product?.prices?.price}
              originalPrice={
                product?.isCombination
                  ? product?.variants[0]?.originalPrice
                  : product?.prices?.originalPrice
              }
            />
          </div>
        </div>
      </div>
    </>
  )
}

export default dynamic(() => Promise.resolve(ProductCard), { ssr: false })
