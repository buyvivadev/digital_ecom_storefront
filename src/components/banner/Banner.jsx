import React from 'react'

const SHAPES = [
  'h-[220px] w-[112px]', // tall (phone)
  'h-[190px] w-[330px]', // wide (desktop)
  'h-[200px] w-[150px]', // portrait (tablet)
  'h-[190px] w-[330px]', // wide
  'h-[220px] w-[112px]', // tall
  'h-[200px] w-[150px]', // portrait
]

const Banner = async ({ lang = 'en', images = [] }) => {
  const pictures = images.filter(Boolean)

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a13] px-4 py-8 sm:px-10">
      <div
        className="flex items-center justify-center gap-4 [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]"
        aria-label={lang === 'th' ? 'ตัวอย่างภาพจากร้าน' : 'Pictures from the shop'}
      >
        {SHAPES.map((shape, i) => {
          const src = pictures.length ? pictures[i % pictures.length] : null
          return (
            <div
              key={i}
              className={`${shape} shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#14141f]`}
            >
              {src && (
                <img
                  src={src}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105"
                />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Banner
