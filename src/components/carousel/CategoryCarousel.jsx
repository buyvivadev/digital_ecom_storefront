import Image from 'next/image'
import { useRouter } from 'next/navigation'
import React, { useRef } from 'react'
import { IoChevronBackOutline, IoChevronForward } from 'react-icons/io5'
import { Navigation, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { Swiper, SwiperSlide } from 'swiper/react'

// internal import
import useUtilsFunction from '@hooks/useUtilsFunction'

const CategoryCarousel = ({ categories }) => {
  const router = useRouter()

  const prevRef = useRef(null)
  const nextRef = useRef(null)
  const swiperRef = useRef(null)

  const { showingTranslateValue } = useUtilsFunction()

  const handleCategoryClick = (id, category) => {
    const category_name = showingTranslateValue(category)
      ?.toLowerCase()
      .replace(/[^A-Z0-9]+/gi, '-')

    router.push(`/search?category=${category_name}&_id=${id}`)
  }

  return (
    <div className="relative">
      <Swiper
        modules={[Navigation, Autoplay]}
        spaceBetween={8}
        loop={true}
        allowTouchMove={false}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
        navigation={{
          prevEl: prevRef.current,
          nextEl: nextRef.current,
        }}
        onSwiper={(swiper) => {
          swiperRef.current = swiper

          setTimeout(() => {
            if (
              swiper &&
              swiper.params &&
              swiper.params.navigation &&
              swiper.navigation &&
              prevRef.current &&
              nextRef.current
            ) {
              swiper.params.navigation.prevEl = prevRef.current
              swiper.params.navigation.nextEl = nextRef.current

              swiper.navigation.destroy()
              swiper.navigation.init()
              swiper.navigation.update()
            }
          })
        }}
        breakpoints={{
          375: { slidesPerView: 2 },
          414: { slidesPerView: 3 },
          660: { slidesPerView: 4 },
          768: { slidesPerView: 6 },
          991: { slidesPerView: 8 },
          1140: { slidesPerView: 9 },
          1680: { slidesPerView: 10 },
          1920: { slidesPerView: 10 },
        }}
        className="mySwiper category-slider my-10"
      >
        {categories[0]?.children?.map((category, i) => (
          <SwiperSlide key={i} className="group">
            <div
              onClick={() => handleCategoryClick(category?._id, category.name)}
              className="text-center cursor-pointer p-3 bg-white rounded-lg"
            >
              <div className="bg-white p-2 mx-auto w-10 h-10 rounded-full shadow-md">
                <Image
                  src={
                    category?.icon ||
                    'https://res.cloudinary.com/ahossain/image/upload/v1655097002/placeholder_kvepfp.png'
                  }
                  alt="category"
                  width={40}
                  height={40}
                  className="object-fill"
                />
              </div>

              <h3 className="text-xs text-gray-600 mt-2 group-hover:text-[#8BBB92]">
                {showingTranslateValue(category?.name)}
              </h3>
            </div>
          </SwiperSlide>
        ))}

        {/* NAV BUTTONS */}
        <button
          ref={prevRef}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md p-2 rounded-full hover:bg-[#2A835F] hover:text-white transition"
        >
          <IoChevronBackOutline />
        </button>

        <button
          ref={nextRef}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md p-2 rounded-full hover:bg-[#2A835F] hover:text-white transition"
        >
          <IoChevronForward />
        </button>
      </Swiper>
    </div>
  )
}

export default React.memo(CategoryCarousel)
