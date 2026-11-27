import { Suspense } from 'react'
import { cookies } from 'next/headers'

//internal import
import Banner from '@components/banner/Banner'
import CardTwo from '@components/cta-card/CardTwo'
import OfferCard from '@components/offer/OfferCard'
import StickyCart from '@components/cart/StickyCart'
import ProductCard from '@components/product/ProductCard'
import MainCarousel from '@components/carousel/MainCarousel'
import CMSkeletonTwo from '@components/preloader/CMSkeleton'
import FeatureCategory from '@components/category/FeatureCategory'
import { getShowingStoreProducts } from '@services/ProductServices'
import { getShowingAttributes } from '@services/AttributeServices'
import { getGlobalSetting, getStoreCustomizationSetting } from '@services/SettingServices'
import DiscountedCard from '@components/product/DiscountedCard'

const Home = async () => {
  const { attributes } = await getShowingAttributes()
  const { storeCustomizationSetting, error: storeCustomizationError } =
    await getStoreCustomizationSetting()
  const { popularProducts, discountedProducts, error } = await getShowingStoreProducts({
    category: '',
    title: '',
  })

  const { globalSetting } = await getGlobalSetting()
  const currency = globalSetting?.default_currency || '$'

  const cookieStore = await cookies()
  const lang = cookieStore.get('_lang')?.value ?? 'th'

  // console.log("storeCustomizationSetting", storeCustomizationSetting);

  // shared section heading (same data, new look: left aligned, accent rule)
  const SectionHead = ({ title, description, descCount = 4, descHeight = 10 }) => (
    <div className="mb-8 lg:mb-10 max-w-3xl">
      <div className="mb-4 h-0.5 w-10 bg-[#8BBB92]" />
      <h2 className="text-2xl lg:text-4xl mb-3 font-semibold leading-snug lg:leading-tight text-white">
        <CMSkeletonTwo
          count={1}
          height={30}
          loading={false}
          error={storeCustomizationError}
          data={title}
        />
      </h2>
      <p className="text-base text-gray-400 leading-7">
        <CMSkeletonTwo
          count={descCount}
          height={descHeight}
          loading={false}
          error={storeCustomizationError}
          data={description}
        />
      </p>
    </div>
  )

  return (
    <div className="min-h-screen pb-10">
      {/* sticky cart section */}
      <StickyCart currency={currency} />

      <div className="mx-auto max-w-screen-2xl px-4 sm:px-10">
        {/* HERO: full-width carousel, promo banner floats over its lower edge */}
        <section className="pt-4 lg:pt-6">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 shadow-[0_30px_100px_-40px_rgba(139,187,146,0.45)]">
            <Suspense fallback={<p className="p-6 text-gray-400">Loading carousel...</p>}>
              <MainCarousel />
            </Suspense>
          </div>

          {/* Banner 
          <div className="relative z-10 hidden md:block mx-6 lg:mx-12 mt-10">
            <Banner
              lang={lang}
              images={[...(popularProducts || []), ...(discountedProducts || [])].map((p) => p?.image?.[0])}
            />
          </div> */}
        </section>

        {/* feature category's: horizontal strip */}
        {storeCustomizationSetting?.home?.featured_status && (
          <section className="pt-12 lg:pt-16">
            <SectionHead
              title={storeCustomizationSetting?.home?.feature_title}
              description={storeCustomizationSetting?.home?.feature_description}
            />
            <Suspense fallback={<p className="text-gray-400">Loading feature category...</p>}>
              <FeatureCategory />
            </Suspense>
          </section>
        )}

        {/* Coupon Offers: full-width ribbon */}
        <section className="hidden lg:flex pt-12 lg:pt-16">
          <Suspense fallback={<p className="text-gray-400">Loading coupons...</p>}>
            <OfferCard lang={lang} />
          </Suspense>
        </section>

        {/* popular products */}
        {storeCustomizationSetting?.home?.popular_products_status && (
          <section className="pt-12 lg:pt-20">
            <SectionHead
              title={storeCustomizationSetting?.home?.popular_title}
              description={storeCustomizationSetting?.home?.popular_description}
              descCount={5}
            />
            <div className="flex">
              <div className="w-full">
                {error ? (
                  <CMSkeletonTwo count={20} height={20} error={error} loading={false} />
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-3 md:gap-4 lg:gap-5">
                    {popularProducts
                      ?.slice(0, 20)
                      .map((product) => (
                        <ProductCard
                          key={product._id}
                          product={product}
                          attributes={attributes}
                          currency={currency}
                        />
                      ))}
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* promotional banner card 
        {storeCustomizationSetting?.home?.delivery_status && (
          <div className="block mx-auto max-w-screen-2xl">
            <div className="mx-auto max-w-screen-2xl px-4 sm:px-10">
              <div className="lg:p-16 p-6 bg-[#2A835F] shadow-sm border text-black rounded-lg">
                <CardTwo />
              </div>
            </div>
          </div>
        )} */}

        {/* discounted products: framed in a glowing panel */}
        {storeCustomizationSetting?.home?.discount_product_status &&
          discountedProducts?.length > 0 && (
            <section id="discount" className="pt-12 lg:pt-20">
              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-8 lg:p-12">
                <div className="relative">
                  <SectionHead
                    title={storeCustomizationSetting?.home?.latest_discount_title}
                    description={storeCustomizationSetting?.home?.latest_discount_description}
                    descCount={5}
                    descHeight={20}
                  />
                  <div className="flex">
                    <div className="w-full">
                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4 lg:gap-5">
                        {discountedProducts
                          ?.slice(0, storeCustomizationSetting?.home?.popular_product_limit)
                          .map((product) => (
                            <DiscountedCard
                              key={product._id}
                              product={product}
                              currency={currency}
                              attributes={attributes}
                            />
                          ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}
      </div>
    </div>
  )
}

export default Home
