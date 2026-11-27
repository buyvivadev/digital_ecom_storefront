import { formatPrice } from '@lib/formatPrice'
import Link from 'next/link'
import { useCart } from 'react-use-cart'
import { FiPlus, FiMinus, FiTrash2 } from 'react-icons/fi'

import useAddToCart from '@hooks/useAddToCart'
import ImageWithFallback from '@components/common/ImageWithFallBack'

const CartItem = ({ item, currency }) => {
  const { updateItemQuantity, removeItem } = useCart()
  const { handleIncreaseQuantity } = useAddToCart()

  const title = item?.title || item?.name || 'No name'

  const slug = typeof item?.slug === 'object' ? item?.slug?.en : item?.slug || ''

  const image =
    typeof item?.image === 'string' && item.image.trim() !== '' ? item.image : '/placeholder.png'

  const price = Number(item?.price || 0)
  const quantity = Number(item?.quantity || 0)

  return (
    <div className="group w-full flex items-center gap-1 py-4 border-b border-white/10 last:border-b-0">
      {/* IMAGE */}
      <div className="flex-shrink-0 mr-4">
        <ImageWithFallback
          width={80}
          height={80}
          src={image}
          alt={title}
          className="size-20 rounded-lg bg-white/5 object-cover"
        />
      </div>

      {/* CONTENT */}
      <div className="flex flex-col w-full min-w-0">
        <div className="flex justify-between gap-2">
          <div className="min-w-0 flex-1 flex flex-col gap-1">
            <Link
              href={slug ? `/product/${slug}` : '#'}
              className="text-sm font-medium text-gray-100 truncate block hover:text-[#8BBB92]"
            >
              {title}
            </Link>

            <span className="text-xs text-gray-500">
              {formatPrice(price, currency)}
            </span>
          </div>

          <button
            onClick={() => removeItem(item.id)}
            aria-label="remove"
            className="flex-shrink-0 text-gray-500 transition-colors hover:text-red-400"
          >
            <FiTrash2 />
          </button>
        </div>

        {/* BOTTOM */}
        <div className="flex items-center justify-between mt-2">
          <div className="font-semibold text-white">
            {formatPrice(price * quantity, currency)}
          </div>

          <div className="flex items-center rounded-full border border-white/15 px-2 py-0.5">
            <button onClick={() => updateItemQuantity(item.id, quantity - 1)}>
              <FiMinus />
            </button>

            <span className="px-3 text-sm font-semibold">{quantity}</span>

            <button onClick={() => handleIncreaseQuantity(item)}>
              <FiPlus />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CartItem
