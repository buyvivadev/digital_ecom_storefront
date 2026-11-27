'use client'

import Image from 'next/image'
import { useRouter } from 'next/navigation'

//internal import

import useUtilsFunction from '@hooks/useUtilsFunction'

const CategoryNavigateButton = ({ category, icon }) => {
  const router = useRouter()
  const { showingTranslateValue } = useUtilsFunction()

  // console.log("category", category);

  const handleCategoryClick = (id, categoryName) => {
    const category_slug = categoryName
      ?.toString()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')

    const url = `/search?category=${category_slug}&_id=${id}`

    router.push(url)
  }

  return (
    <div
      onClick={() => handleCategoryClick(category._id, showingTranslateValue(category?.name))}
      role="link"
      className="flex h-full min-w-[150px] cursor-pointer items-center justify-center rounded-full border border-white/10 bg-[#0e0e16] py-2 pl-2 pr-6 transition-colors duration-200 hover:border-[#8BBB92]/60 hover:bg-[#12121c] active:scale-[0.98]"
    >
      <div className="flex items-center gap-3">
        <Image
          src={
            icon || 'https://res.cloudinary.com/ahossain/image/upload/v1655097002/placeholder_kvepfp.png'
          }
          alt="category"
          width={44}
          height={44}
          className="h-11 w-11 rounded-full bg-white/[0.08] object-contain p-2.5"
        />
        <div>
          <h3 className="text-sm text-gray-200 group-hover:text-[#8BBB92] font-medium leading-6 line-clamp-1">
            {showingTranslateValue(category?.name)}
          </h3>
        </div>
      </div>
    </div>
  )
}

export default CategoryNavigateButton
