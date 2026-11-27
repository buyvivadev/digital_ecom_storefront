'use client'

import Image from 'next/image'
import { useState, useEffect } from 'react'

const fallbackImage =
  'https://res.cloudinary.com/ahossain/image/upload/v1655097002/placeholder_kvepfp.png'

const isValidSrc = (src) => {
  return typeof src === 'string' && src.trim().length > 0
}

const ImageWithFallback = ({ src, img, fallback = fallbackImage, alt = 'image', ...props }) => {
  const initialSrc = isValidSrc(src) ? src : fallback
  const [imgSrc, setImgSrc] = useState(initialSrc)

  useEffect(() => {
    setImgSrc(isValidSrc(src) ? src : fallback)
  }, [src, fallback])

  const commonClass = `object-contain transition duration-150 ease-linear transform group-hover:scale-105 ${
    props.className || ''
  }`

  const commonStyle = {
    ...props.style,
  }

  if (img) {
    return (
      <img
        src={imgSrc}
        onError={() => setImgSrc(fallback)}
        alt={alt}
        {...props}
        className={commonClass}
        style={commonStyle}
        sizes={props.sizes || '100vw'}
      />
    )
  }

  return (
    <Image
      {...props}
      src={imgSrc}
      alt={alt}
      onError={() => setImgSrc(fallback)}
      className={commonClass}
      style={commonStyle}
    />
  )
}

export default ImageWithFallback
