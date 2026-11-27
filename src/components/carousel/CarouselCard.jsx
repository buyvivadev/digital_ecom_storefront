'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Autoplay, Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'

const CarouselCard = ({ storeCustomizationSetting, sliderData }) => {
  return (
    <Swiper
      spaceBetween={30}
      centeredSlides={true}
      autoplay={{
        delay: 2500,
        disableOnInteraction: false,
      }}
      loop={true}
      pagination={{ clickable: true }}
      navigation={false}
      modules={[Autoplay, Pagination, Navigation]}
      className="mySwiper h-[210px] sm:h-[320px] lg:h-[440px] xl:h-[500px]" // Fix ขนาด
    >
      {sliderData?.map((item, i) => (
        <SwiperSlide
          key={i + 1}
          className="h-full relative overflow-hidden bg-[#0b0b14]"
        >
          {/* IMAGE (clickable only when the slide has an href) */}
          <div className="relative w-full h-full">
            {!item.image ? (
              // no image -> plain gray placeholder
              <div className="w-full h-full bg-[#14141c]" />
            ) : item.href ? (
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full h-full cursor-pointer"
              >
                <img
                  src={item.image}
                  alt={item.title || 'banner'}
                  className="w-full h-full object-cover"
                />
              </a>
            ) : (
              <img
                src={item.image}
                alt={item.title || 'banner'}
                className="w-full h-full object-cover"
              />
            )}
          </div>

          {/* OVERLAY (must not swallow clicks meant for the image link) */}
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#05050a]/60 via-transparent to-transparent" />

          {/* TEXT */}
          <div className="absolute top-0 left-0 z-10 flex flex-col w-full h-full justify-center pointer-events-none">
            <div className="pl-4 pr-12 sm:pl-10 sm:pr-16 w-10/12 lg:w-8/12 xl:w-7/12">
              {item.title && (
                <h1 className="mb-2 text-xl md:text-2xl lg:text-3xl font-bold text-white">
                  {item.title}
                </h1>
              )}

              {item.info && <p className="text-sm md:text-base text-gray-200">{item.info}</p>}

              {item.buttonName && (
                <Link
                  href={item.url || '/'}
                  className="hidden sm:inline-block mt-6 px-6 py-2 bg-[#2A835F] rounded-xl text-white hover:bg-[#8BBB92] pointer-events-auto"
                >
                  {item.buttonName}
                </Link>
              )}
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  )
}

export default CarouselCard
