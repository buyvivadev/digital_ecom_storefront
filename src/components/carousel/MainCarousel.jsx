//internal import

import { getLineInfo } from '@lib/line'
import useUtilsFunction from '@hooks/useUtilsFunction'
import CarouselCard from '@components/carousel/CarouselCard'
import { getStoreCustomizationSetting } from '@services/SettingServices'
import { showingTranslateValue } from '@lib/translate'

const MainCarousel = async () => {
  let banners = []
  let lineId = ''

  // LINE ID comes from admin > Settings > Contact Information
  try {
    const settingRes = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/setting/global`, {
      next: { revalidate: 20 },
    })
    if (settingRes.ok) lineId = (await settingRes.json())?.line_id
  } catch (err) {
    console.log('Carousel setting error:', err.message)
  }

  // ฝังลิงก์ใน banner แต่ละตัว
  const BANNER_LINKS = {
    2: getLineInfo(lineId).url,
  }

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/banners`, {
      next: { revalidate: 20 },
    })

    if (!res.ok) throw new Error('fetch fail')

    banners = await res.json()
  } catch (err) {
    console.log('Carousel error:', err.message)
  }

  const sliderData =
    banners?.length > 0
      ? banners.map((item, index) => ({
          id: index + 1,
          title: '',
          info: '',
          buttonName: '',
          url: '/',
          image: item.image,
          href: BANNER_LINKS[index + 1] || '',
        }))
      : [
          {
            id: 1,
            image: '',
          },
        ]

  return <CarouselCard sliderData={sliderData} />
}

export default MainCarousel
