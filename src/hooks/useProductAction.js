import { useState, useEffect, useContext } from 'react'
import { useRouter } from 'next/navigation'
import { SidebarContext } from '@context/SidebarContext'
import useAddToCart from '@hooks/useAddToCart'
import { notifyError } from '@utils/toast'
import useUtilsFunction from '@hooks/useUtilsFunction'
import { useSession } from 'next-auth/react'

export default function useProductAction({
  product,
  attributes,
  globalSetting,
  onCloseModal, // optional for modal flow
  withRouter = false, // if true, enable handleMoreInfo
}) {
  const router = withRouter ? useRouter() : null
  const { setIsLoading, isLoading } = useContext(SidebarContext) || {}
  const { handleAddItem } = useAddToCart()
  const { getNumber, showingTranslateValue } = useUtilsFunction()
  const { data: session } = useSession()

  // States
  const [value, setValue] = useState('')
  const [price, setPrice] = useState(0)
  const [selectedImage, setSelectedImage] = useState('')
  const [originalPrice, setOriginalPrice] = useState(0)
  const [stock, setStock] = useState(0)
  const [discount, setDiscount] = useState(0)
  const [selectVariant, setSelectVariant] = useState({})
  const [selectVa, setSelectVa] = useState({})
  const [variantTitle, setVariantTitle] = useState([])
  const [variants, setVariants] = useState([])
  const [isReadMore, setIsReadMore] = useState(false)

  const currency = globalSetting?.default_currency || '$'

  // Handle variant & price updates
  useEffect(() => {
    if (product?.variants?.length > 0) {
      // หา variant ที่ match กับที่ user เลือก
      const matched = product.variants.find((variant) =>
        Object.keys(selectVariant).every((key) => variant[key] === selectVariant[key]),
      )

      const current = matched || product.variants[0]

      setSelectedImage(current?.image)
      setStock(current?.quantity)

      const price = getNumber(current?.price)
      const originalPrice = getNumber(current?.originalPrice)

      setPrice(price)
      setOriginalPrice(originalPrice)

      const discountPercentage =
        originalPrice > 0 ? getNumber(((originalPrice - price) / originalPrice) * 100) : 0

      setDiscount(discountPercentage)
    } else {
      // product ธรรมดา
      setStock(product?.stock)
      setSelectedImage(product?.image?.[0])

      const price = getNumber(product?.prices?.price)
      const originalPrice = getNumber(product?.prices?.originalPrice)

      setPrice(price)
      setOriginalPrice(originalPrice)

      const discountPercentage =
        originalPrice > 0 ? getNumber(((originalPrice - price) / originalPrice) * 100) : 0

      setDiscount(discountPercentage)
    }
  }, [product, selectVariant])

  // Handle variant title mapping
  useEffect(() => {
    if (!product?.variants || !attributes) return
    const res = Object.keys(Object.assign({}, ...product?.variants))
    const varTitle = attributes?.filter((att) => res.includes(att?._id))
    setVariantTitle(varTitle?.sort())
  }, [variants, attributes, product?.variants])

  // Add to cart
  const handleAddToCart = (quantity) => {
    if (product?.variants?.length === 1 && product?.variants[0].quantity < 1)
      return notifyError('Insufficient stock')
    if (stock <= 0) return notifyError('Insufficient stock')

    const selectedVariantName = variantTitle
      ?.map((att) => att?.variants?.find((v) => v._id === selectVariant[att._id]))
      .map((el) => showingTranslateValue(el?.name))

    const matchedVariant = product?.variants?.find((variant) =>
      Object.keys(selectVariant).every((key) => variant[key] === selectVariant[key]),
    )

    if (
      product?.variants.map(
        (variant) =>
          Object.entries(variant).sort().toString() ===
          Object.entries(selectVariant).sort().toString(),
      )
    ) {
      const { variants, categories, description, ...updatedProduct } = product
      const newItem = {
        ...updatedProduct,
        id:
          product?.variants.length <= 0
            ? product._id
            : product._id + '-' + variantTitle?.map((att) => selectVariant[att._id]).join('-'),
        title:
          product?.variants.length <= 0
            ? showingTranslateValue(product.title)
            : showingTranslateValue(product.title) + '-' + selectedVariantName,
        image: selectedImage,
        variant: selectVariant || {},
        price: product.variants.length === 0 ? getNumber(product.prices.price) : getNumber(price),
        originalPrice:
          product.variants.length === 0
            ? getNumber(product.prices.originalPrice)
            : getNumber(originalPrice),
      }

      const added = handleAddItem(newItem, quantity)
      if (added && onCloseModal) onCloseModal()
    } else {
      return notifyError('Please select all variant first!')
    }
  }

  // Optional for modal/product detail routing
  const handleMoreInfo = (slug) => {
    if (!withRouter) return
    if (onCloseModal) onCloseModal()
    router.push(`/product/${slug}`)
    setIsLoading?.(!isLoading)
  }

  const category_name = showingTranslateValue(product?.category?.name)
    ?.toLowerCase()
    ?.replace(/[^A-Z0-9]+/gi, '-')

  return {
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
    currency,
    category_name,

    // actions
    handleAddToCart,
    handleMoreInfo,
  }
}
