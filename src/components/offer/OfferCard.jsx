//internal import
import Coupon from '@components/coupon/Coupon'
import { showingTranslateValue } from '@lib/translate'
import { getStoreCustomizationSetting } from '@services/SettingServices'
// GlobalSetting
import { getGlobalSetting } from '@services/SettingServices'

const OfferCard = async ({ lang = 'en' }) => {
  // currency
  const { globalSetting } = await getGlobalSetting()
  const currency = globalSetting?.default_currency || '$'

  const { storeCustomizationSetting, error } = await getStoreCustomizationSetting()

  return (
    <div className="w-full group">
      <div className="glass h-full overflow-hidden rounded-3xl border-[#8BBB92]/30 transition duration-200 ease-linear group-hover:border-[#8BBB92]/70">
        <div className="bg-[#12544F]/50 text-white px-8 py-3 border-b border-white/10 flex items-center justify-start">
          <h3 className="text-lg font-semibold leading-7">
            {showingTranslateValue(storeCustomizationSetting?.home?.discount_title, lang)}
          </h3>
        </div>
        <div className="overflow-hidden px-6 lg:grid lg:grid-cols-2 lg:gap-x-12 lg:px-8">
          <Coupon couponInHome currency={currency} lang={lang} />
        </div>
      </div>
    </div>
  )
}

export default OfferCard
