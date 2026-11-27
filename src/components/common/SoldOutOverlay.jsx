'use client'

import { useSetting } from '@context/SettingContext'

// "สินค้าหมด" label centred on top of a product image. The parent element must be `relative`.
// size: 'lg' for the main image, 'sm' for small thumbnails
const SoldOutOverlay = ({ show, size = 'lg' }) => {
  const { lang } = useSetting()
  if (!show) return null

  const text = lang === 'th' ? 'สินค้าหมด' : 'Sold out'
  const pill =
    size === 'sm'
      ? 'px-1.5 py-0.5 text-[10px] font-semibold'
      : 'px-6 py-2.5 text-base font-bold shadow-lg'

  return (
    // white wash + grayscale over the image, like the product card
    <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-black/40 backdrop-grayscale">
      <span className={`rounded-full bg-gray-900/90 text-white whitespace-nowrap ${pill}`}>
        {text}
      </span>
    </div>
  )
}

export default SoldOutOverlay
