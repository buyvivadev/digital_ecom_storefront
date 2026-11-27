import React from 'react'
import { FiPhoneCall } from 'react-icons/fi'

//internal imports
import LogoutButton from './LogoutButton'
import { showingTranslateValue } from '@lib/translate'

const TopNavbar = async ({ storeCustomization, lang = 'en' }) => {
  const navbar = storeCustomization?.navbar
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/setting/global`, {
    next: { revalidate: 10 },
  })

  const storeInfo = await res.json()

  // console.log("storeCustomization", storeCustomization);

  return (
    <div className="hidden lg:block border-b border-white/10 bg-[#050509]">
      <div className="max-w-screen-2xl mx-auto px-3 sm:px-10">
        <div className="text-gray-400 py-1.5 font-sans text-xs font-medium leading-5 flex justify-between items-center">
          <span className="flex items-center">
            <FiPhoneCall className="mr-2 text-gray-500" />
            {showingTranslateValue(navbar?.help_text, lang)}
            <a href={`tel:${storeInfo?.tel_num}`} className="font-bold text-[#8BBB92] ml-1">
              {storeInfo.tel_num}
            </a>
          </span>

          <div className="lg:text-right flex items-center navBar">
            <LogoutButton storeCustomization={storeCustomization} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default TopNavbar
