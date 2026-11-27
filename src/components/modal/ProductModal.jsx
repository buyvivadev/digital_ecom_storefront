import Link from 'next/link'
import { ArrowDown, ArrowUp, Eye, Headphones, Minus, Plus, ShoppingCart, X } from 'lucide-react'

//internal import
import Price from '@components/common/Price'
import Tags from '@components/common/Tags'
import useAddToCart from '@hooks/useAddToCart'
import Discount from '@components/common/Discount'
import VariantList from '@components/variants/VariantList'
import useUtilsFunction from '@hooks/useUtilsFunction'
import Rating from '@components/common/Rating'
import { Badge } from '@components/ui/badge'
import { Button } from '@components/ui/button'
import { Label } from '@components/ui/label'
import Stock from '@components/common/Stock'
import useProductAction from '@hooks/useProductAction'
import ImageWithFallback from '@components/common/ImageWithFallBack'
import { FiEye, FiHeadphones, FiMinus, FiPlus, FiShoppingBag } from 'react-icons/fi'
import { FaStar } from 'react-icons/fa6'
import MainModal from './MainModal'
import Image from 'next/image'
import { useSetting } from '@context/SettingContext'
import { translations } from '@utils/translations'
import SoldOutOverlay from '@components/common/SoldOutOverlay'

const ProductModal = ({ product, modalOpen, attributes, setModalOpen, globalSetting }) => {
  const { getNumberTwo, showingTranslateValue } = useUtilsFunction()
  const currency = globalSetting?.default_currency || '฿'
  const { item, setItem, totalItems, handleAddItem, handleIncreaseQuantity } = useAddToCart()
  const {
    // state
    value,
    setValue,
    price,
    stock,
    discount,
    isReadMore,
    setIsReadMore,
    selectedImage,
    originalPrice,
    setSelectedImage,
    selectVariant,
    setSelectVariant,
    selectVa,
    setSelectVa,
    variantTitle,
    variants,
    category_name,

    // actions
    handleAddToCart,
    handleMoreInfo,
  } = useProductAction({
    product,
    attributes,
    globalSetting,
    onCloseModal: () => setModalOpen(false),
    withRouter: true,
  })

  // stock = selected variant's quantity, or the product's stock when it has no variants
  const isOutOfStock = Number(stock ?? 0) <= 0

  // ลองเพิ่มหลายรายการ
  const realStock =
    product?.variants?.length > 0 ? product?.variants?.[0]?.quantity : product?.stock

  const { lang } = useSetting()
  const t = translations[lang] || translations.en

  return (
    <>
      <MainModal
        modalOpen={modalOpen}
        bottomCloseBtn={false}
        handleCloseModal={() => setModalOpen(false)}
      >
        <div className="inline-block overflow-y-auto h-full align-middle transition-all transform">
          <div className="flex w-full max-w-4xl flex-col gap-6 overflow-hidden lg:flex-row lg:gap-10">
            <div className="w-full lg:w-[42%] lg:flex-shrink-0">
              <Link href={`/product/${product.slug}`} passHref>
                <div
                  onClick={() => setModalOpen(false)}
                  className="relative flex-shrink-0 flex items-center justify-center h-auto cursor-pointer"
                >
                  <SoldOutOverlay show={isOutOfStock} />
                  {product?.image?.[0] ? (
                    <Image
                      src={selectedImage || product.image[0]}
                      width={420}
                      height={420}
                      alt="product"
                      className="rounded-xl object-cover w-full h-auto"
                    />
                  ) : (
                    <Image
                      src="https://res.cloudinary.com/ahossain/image/upload/v1655097002/placeholder_kvepfp.png"
                      width={420}
                      height={420}
                      alt="product Image"
                      className="rounded-lg object-cover w-full h-auto"
                    />
                  )}
                </div>
              </Link>

              {/* MULTIPLE IMAGES */}
              {product?.image?.length > 1 && (
                <div className="flex gap-2 mt-4 overflow-x-auto pb-1">
                  {product.image.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(img)}
                      className={`relative rounded-md overflow-hidden border-2 transition flex-shrink-0 ${
                        (selectedImage || product.image[0]) === img
                          ? 'border-[#8BBB92]'
                          : 'border-white/10 hover:border-white/30'
                      }`}
                    >
                      <Image
                        src={img}
                        width={70}
                        height={70}
                        alt={`thumb-${index}`}
                        className="w-[70px] h-[70px] object-cover"
                      />
                      <SoldOutOverlay show={isOutOfStock} size="sm" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="flex w-full flex-col lg:w-[58%] lg:pr-10">
              <div className="mb-3 block">
                <div className={`${stock <= 0 ? 'relative py-1 mb-2' : 'relative'}`}>
                  <Stock In stock={stock} />
                </div>
                <Link href={`/product/${product.slug}`}>
                  <h2
                    onClick={() => setModalOpen(false)}
                    className="mt-2 cursor-pointer text-2xl font-semibold leading-8 tracking-tight text-white transition-colors duration-200 hover:text-[#8BBB92]"
                  >
                    {showingTranslateValue(product?.title)}
                  </h2>
                </Link>
                <div className="flex gap-0.5 items-center mt-1">
                  {/* Rating
                  <Rating
                    size="md"
                    showReviews={true}
                    rating={product?.average_rating}
                    totalReviews={product?.total_reviews}
                  />  */}
                </div>
              </div>
              <p className="text-sm leading-6 text-gray-400 whitespace-pre-line">
                {showingTranslateValue(product?.description)}
              </p>
              <div className="my-5 flex flex-wrap items-center gap-y-2 border-y border-white/10 py-4">
                <Price
                  price={price}
                  product={product}
                  currency={currency}
                  originalPrice={originalPrice}
                />
                <span className="ml-2">
                  <Discount slug product={product} discount={discount} />
                </span>
              </div>

              <div className="mb-6">
                {variantTitle?.map((a, i) => (
                  <span key={a._id} className="mb-2 block">
                    <h4 className="py-1 text-sm font-medium text-gray-300">
                      {showingTranslateValue(a?.name)}:
                    </h4>
                    <VariantList
                      att={a._id}
                      option={a.option}
                      setValue={setValue}
                      varTitle={variantTitle}
                      variants={product?.variants}
                      setSelectVa={setSelectVa}
                      selectVariant={selectVariant}
                      setSelectVariant={setSelectVariant}
                    />
                  </span>
                ))}
              </div>

              <div className="mt-2 flex items-center">
                <div className="grid w-full grid-cols-[auto_1fr] gap-3">
                  <div className="flex h-12 flex-shrink-0 items-center gap-1 rounded-xl border border-white/15 p-1">
                    <button
                      type="button"
                      aria-label="decrease quantity"
                      onClick={() => setItem((prev) => Math.max(1, prev - 1))}
                      disabled={isOutOfStock || item === 1}
                      className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-lg text-gray-300 transition-colors duration-200 hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8BBB92] disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent"
                    >
                      <FiMinus />
                    </button>
                    <p className="w-9 select-none text-center text-base font-semibold tabular-nums text-white">
                      {item}
                    </p>
                    <button
                      type="button"
                      aria-label="increase quantity"
                      onClick={() => setItem((prev) => prev + 1)}
                      disabled={isOutOfStock || item >= realStock}
                      className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-lg text-gray-300 transition-colors duration-200 hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8BBB92] disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent"
                    >
                      <FiPlus />
                    </button>
                  </div>
                  {isOutOfStock ? (
                    <button
                      type="button"
                      disabled
                      aria-disabled="true"
                      className="flex h-12 w-full cursor-not-allowed items-center justify-center rounded-xl bg-white/10 px-4 text-sm font-semibold text-gray-400"
                    >
                      {lang === 'th' ? 'สินค้าหมด' : 'Sold out'}
                    </button>
                  ) : (
                    <button
                      onClick={() => handleAddToCart(item)}
                      disabled={product.quantity < 1}
                      className="flex h-12 w-full cursor-pointer items-center justify-center rounded-xl bg-[#2A835F] px-4 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#238058] active:translate-y-px focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8BBB92]"
                    >
                      <FiShoppingBag className="mr-2" />
                      {t.addToCart}
                    </button>
                  )}
                  <Link
                    href={`/product/${product.slug}`}
                    passHref
                    className="col-span-2 inline-flex items-center justify-center gap-2 py-1 text-sm font-medium text-gray-300 underline-offset-4 transition-colors hover:text-[#8BBB92] hover:underline"
                  >
                    <FiEye className="mr-2" />
                    {t.viewDetails}
                  </Link>
                </div>
              </div>
              <div className="mt-6 flex items-center border-t border-white/10 pt-4">
                <div className="flex items-center justify-between space-s-3 sm:space-s-4 w-full">
                  <div>
                    <span className=" font-semibold py-1 text-sm d-block">
                      <span className="text-gray-400">Category</span>{' '}
                      <Link
                        href={`/search?category=${category_name}&_id=${product?.category?._id}`}
                        className="cursor-pointer"
                      >
                        <button
                          type="button"
                          className="ml-2 font-medium text-gray-200 transition-colors hover:text-[#8BBB92]"
                          onClick={() => setIsLoading(!isLoading)}
                        >
                          {category_name}
                        </button>
                      </Link>
                    </span>

                    <Tags product={product} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </MainModal>
    </>
  )
}

export default ProductModal
