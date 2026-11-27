import React from 'react'
import Link from 'next/link'
import Image from 'next/image'

//internal import
import CMSkeletonTwo from '@components/preloader/CMSkeleton'

const FooterTop = async ({ error, storeCustomizationSetting }) => {
  // console.log("storeCustomizationSetting", storeCustomizationSetting?.footer);

  const home = storeCustomizationSetting?.home

  return (
    <div className="relative w-full" style={{ aspectRatio: '5/1' }}>
      {/* Banner Footer */}
      <Image src="/banner_ft2.jpeg" alt="banner" fill priority className="object-full" />
    </div>
  )
}

export default FooterTop
