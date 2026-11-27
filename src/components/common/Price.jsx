import { formatPrice } from '@lib/formatPrice'
import useUtilsFunction from '@hooks/useUtilsFunction'

const Price = ({ product, price, card, originalPrice, currency }) => {
  const { getNumberTwo } = useUtilsFunction()

  // From "second design" logic
  const isCombo = product?.isCombination
  const finalPrice = isCombo ? getNumberTwo(price) : getNumberTwo(product?.prices?.price)
  const baseOriginalPrice = getNumberTwo(originalPrice)
  const discountAmount = originalPrice > price ? originalPrice - price : 0
  const discountPercent =
    originalPrice > price ? ((discountAmount / originalPrice) * 100).toFixed(2) : 0

  return (
    <>
      <div className="product-price flex flex-wrap items-baseline font-bold">
        <span
          className={`${card ? 'inline-block text-lg text-[#8BBB92]' : 'inline-block text-xl'}`}
        >
          {formatPrice(finalPrice, currency)}
        </span>
        {discountAmount > 0 && (
          <span
            className={
              card
                ? 'sm:text-sm font-normal text-base text-gray-400 ml-1 line-through decoration-[1px] decoration-gray-400'
                : 'text-sm font-normal text-gray-400 ml-1 line-through decoration-[1px] decoration-gray-400'
            }
          >
            {formatPrice(baseOriginalPrice, currency)}
          </span>
        )}
      </div>
    </>
  )
}

export default Price
