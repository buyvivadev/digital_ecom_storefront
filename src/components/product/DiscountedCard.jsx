'use client'

import dynamic from 'next/dynamic'
import { useState } from 'react'
import { IoAdd, IoExpand, IoBagAdd, IoRemove } from 'react-icons/io5'
import { useCart } from 'react-use-cart'
import Link from 'next/link'

//internal import
import { notifyError } from '@utils/toast'
import useAddToCart from '@hooks/useAddToCart'
import { handleLogEvent } from 'src/lib/analytics'
import Discount from '@components/common/Discount'
import PriceTwo from '@components/common/PriceTwo'
import Rating from '@components/common/Rating'
import useUtilsFunction from '@hooks/useUtilsFunction'
import ProductModal from '@components/modal/ProductModal'
import ImageWithFallback from '@components/common/ImageWithFallBack'
import { useSetting } from '@context/SettingContext'

const DiscountedCard = ({ product, attributes, currency }) => {
  const [modalOpen, setModalOpen] = useState(false)
  const { items, addItem, updateItemQuantity, inCart } = useCart()
  const { handleIncreaseQuantity } = useAddToCart()
  const { showingTranslateValue } = useUtilsFunction()
  const { globalSetting, lang } = useSetting()

  // same rule as the add-to-cart guard below: only a real stock value of 0 (or less) is "sold out"
  const isOutOfStock =
    product?.stock !== undefined && product?.stock !== null && Number(product.stock) < 1
  const soldOutText = lang === 'th' ? 'สินค้าหมด' : 'Sold out'

  if (product?.isCombination) return null

  const maxOriginalVariant = product?.variants?.reduce((max, v) => {
    return Number(v?.originalPrice) > Number(max?.originalPrice) ? v : max
  }, product?.variants?.[0])

  const discountVariant = product?.variants?.find(
    (v) => Number(v?.originalPrice) > Number(v?.price),
  )

  const displayVariant = discountVariant || maxOriginalVariant

  const handleAddItem = (p) => {
    if (p.stock < 1) return notifyError('Insufficient stock!')
    if (p?.variants?.length > 0) {
      setModalOpen(!modalOpen)
      return
    }
    const { slug, variants, categories, description, ...updatedProduct } = product
    const newItem = {
      ...updatedProduct,
      title: showingTranslateValue(p?.title),
      id: p._id,
      image: Array.isArray(p?.image) ? p.image[0] : p.image,
      variant: p.prices,
      price: p.prices.price,
      originalPrice: p.prices?.originalPrice,
    }
    addItem(newItem)
  }

  return (
    <>
      {modalOpen && (
        <ProductModal
          modalOpen={modalOpen}
          setModalOpen={setModalOpen}
          product={product}
          currency={currency}
          attributes={attributes}
          globalSetting={globalSetting}
        />
      )}

      <div className="group glass glass-hover relative flex flex-col overflow-hidden rounded-2xl p-2">
        <div className="relative w-full aspect-square overflow-hidden rounded-xl">
          {/* Discount badge */}
          {(() => {
            const shownPrice = Number(
              product?.isCombination ? displayVariant?.price : product?.prices?.price,
            )
            const shownOriginal = Number(
              product?.isCombination
                ? displayVariant?.originalPrice
                : product?.prices?.originalPrice,
            )
            const percent =
              shownOriginal > shownPrice && shownOriginal > 0
                ? Math.round(((shownOriginal - shownPrice) / shownOriginal) * 100)
                : 0
            if (isOutOfStock || percent < 1) return null
            return (
              <div className="absolute top-2 left-2 z-10 rounded-lg bg-red-600 px-2.5 py-1 text-xs font-bold text-white shadow-sm">
                {lang === 'th' ? `ลด ${percent}%` : `-${percent}%`}
              </div>
            )
          })()}

          {/* Image */}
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
              aria-label="quick view"
              onClick={() => {
                setModalOpen(!modalOpen)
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

          {/* Add to cart (hidden when sold out) */}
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
                      <button
                        onClick={() =>
                          item?.variants?.length > 0
                            ? handleAddItem(item)
                            : handleIncreaseQuantity(item)
                        }
                      >
                        <span className="text-lg cursor-pointer">
                          <IoAdd />
                        </span>
                      </button>
                    </div>
                  ),
              )
            ) : (
              <button
                onClick={() => handleAddItem(product)}
                aria-label="cart"
                className="w-11 h-11 flex items-center justify-center rounded-full cursor-pointer border-2 bg-[#2A835F] text-white border-gray-10 font-medium transition-colors duration-300 hover:border-accent hover:bg-[#8BBB92] hover:border-[#8BBB92] hover:text-gray-50 focus:border-[#2A835F] focus:bg-[#2A835F] focus:text-gray-50"
              >
                <IoBagAdd className="text-xl" />
              </button>
            )}
          </div>
        </div>

        {/* Info */}
        <div
          className={`flex flex-1 flex-col gap-2 px-2 pt-3 pb-2 ${isOutOfStock ? 'opacity-60' : ''}`}
        >
          <Link
            href={`/product/${product?.slug}`}
            title={showingTranslateValue(product?.title)}
            className={`line-clamp-2 py-0.5 text-sm font-semibold leading-6 hover:text-[#8BBB92] ${isOutOfStock ? 'text-gray-500' : 'text-gray-100'}`}
          >
            {showingTranslateValue(product?.title)}
          </Link>
          {/* <Rating
            size="md"
            showReviews={true}
            rating={product?.average_rating}
            totalReviews={product?.total_reviews}
          /> */}
          <PriceTwo
            card
            product={product}
            price={product?.isCombination ? displayVariant?.price : product?.prices?.price}
            originalPrice={
              product?.isCombination
                ? displayVariant?.originalPrice
                : product?.prices?.originalPrice
            }
            currency={currency}
          />
        </div>
      </div>
    </>
  )
}

export default dynamic(() => Promise.resolve(DiscountedCard), { ssr: false })
