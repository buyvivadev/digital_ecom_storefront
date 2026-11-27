import React from 'react'
import { getLineInfo } from '@lib/line'
import { formatThai } from '@lib/thaiTime'
import Link from 'next/link'
import Image from 'next/image'

import { XIcon, FacebookIcon, LinkedinIcon, PinterestIcon, WhatsappIcon } from 'react-share'

//internal imports
import { getGlobalSetting } from '@services/SettingServices'
import { showingTranslateValue } from '@lib/translate'
import CMSkeletonTwo from '@components/preloader/CMSkeleton'
import { getUserServerSession } from '@lib/auth-server'
// import fin247 from '../../components/fin247_payment.jpeg'

// The policy pages are PDFs in public/legal now. The footer columns take their links from the admin
// customization (which still says /privacy-policy ...), so map those here: open the PDF in a new tab.
const LEGAL_PDF = {
  '/privacy-policy': '/legal/Buy_Viva_Privacy_Policy.pdf',
  '/terms-and-conditions': '/legal/Buy_Viva_Terms_and_Conditions.pdf',
  '/refund-policy': '/legal/Return_and_Refund_Policy.pdf',
}
const linkProps = (href) =>
  LEGAL_PDF[href]
    ? { href: LEGAL_PDF[href], target: '_blank', rel: 'noopener noreferrer' }
    : { href: `${href}` }

const Footer = async ({ lang = 'en', error, storeCustomizationSetting }) => {
  const footer = storeCustomizationSetting?.footer
  const globalSetting = await getGlobalSetting()

  const setting = globalSetting?.globalSetting || {}

  const socialIcons = setting.socialIcons || {}
  const socialLinks = setting.socialLinks || {}

  const userInfo = await getUserServerSession()

  // console.log('SOCIAL ICONS:', socialIcons)
  // console.log('SOCIAL LINKS:', socialLinks)

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/setting/global`, {
    next: { revalidate: 10 },
  })

  const storeInfo = await res.json()

  // popular category
  let popularCategories = []

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/category/popular`, {
      next: { revalidate: 600 },
    })

    if (res.ok) {
      popularCategories = await res.json()
    }
  } catch (err) {
    console.log('Footer popular category error', err)
  }

  // console.log("userInfo", userInfo);

  return (
    <div className="pb-20 lg:pb-0 xl:pb-0">
      <div className="mx-auto max-w-screen-2xl px-4 sm:px-10">
        <div className="grid grid-cols-2 md:grid-cols-7 xl:grid-cols-12 gap-5 sm:gap-9 lg:gap-11 xl:gap-7 py-10 lg:py-16 justify-between">
          {footer?.block1_status && (
            <div className="hidden md:block pb-3.5 sm:pb-0 col-span-1 md:col-span-2 lg:col-span-3">
              <h3 className="text-base leading-7 font-semibold text-gray-100 mb-4 sm:mb-5 lg:mb-6 pb-2 border-b border-[#8BBB92]/30 w-fit pr-6">
                <CMSkeletonTwo
                  count={1}
                  height={20}
                  // error={error}
                  loading={false}
                  data={footer?.block1_title}
                />
              </h3>
              <ul className="text-sm flex flex-col space-y-3">
                <li className="flex items-baseline">
                  <Link
                    {...linkProps(footer?.block1_sub_link1)}
                    className="text-gray-400 inline-block hover:text-[#8BBB92]"
                  >
                    <CMSkeletonTwo
                      count={1}
                      height={10}
                      // error={error}
                      loading={false}
                      data={footer?.block1_sub_title1}
                    />
                  </Link>
                </li>
                <li className="flex items-baseline">
                  <Link
                    {...linkProps(footer?.block1_sub_link2)}
                    className="text-gray-400 inline-block hover:text-[#8BBB92]"
                  >
                    <CMSkeletonTwo
                      count={1}
                      height={10}
                      // error={error}
                      loading={false}
                      data={footer?.block1_sub_title2}
                    />
                  </Link>
                </li>
                <li className="flex items-baseline">
                  <Link
                    {...linkProps(footer?.block1_sub_link3)}
                    className="text-gray-400 inline-block hover:text-[#8BBB92]"
                  >
                    {showingTranslateValue(
                      storeCustomizationSetting?.footer_block_one_link_three_title,
                    )}
                    <CMSkeletonTwo
                      count={1}
                      height={10}
                      // error={error}
                      loading={false}
                      data={footer?.block1_sub_title3}
                    />
                  </Link>
                </li>
                <li className="flex items-baseline">
                  <Link
                    {...linkProps(footer?.block1_sub_link4)}
                    className="text-gray-400 inline-block hover:text-[#8BBB92]"
                  >
                    <CMSkeletonTwo
                      count={1}
                      height={10}
                      // error={error}
                      loading={false}
                      data={footer?.block1_sub_title4}
                    />
                  </Link>
                </li>
              </ul>
            </div>
          )}

          {/* BLOCK 2 */}
          {footer?.block2_status && (
            <div className="hidden md:block sm:pb-0 col-span-1 md:col-span-2 lg:col-span-3">
              <h3 className="text-base leading-7 font-semibold text-gray-100 mb-4 sm:mb-5 lg:mb-6 pb-2 border-b border-[#8BBB92]/30 w-fit pr-6">
                <CMSkeletonTwo
                  count={1}
                  height={20}
                  // error={error}
                  loading={false}
                  data={footer?.block2_title}
                />
              </h3>

              <ul className="text-sm lg:text-15px flex flex-col space-y-3">
                {popularCategories?.length > 0 ? (
                  popularCategories.map((category) => (
                    <li key={category._id} className="flex items-baseline">
                      <Link
                        href={`/search?category=${category?.name?.en
                          ?.toLowerCase()
                          .replace(/[^a-z0-9]+/g, '-')
                          .replace(/^-+|-+$/g, '')}&_id=${category._id}`}
                        className="text-gray-400 inline-block hover:text-[#8BBB92] transition"
                      >
                        {category?.name?.en || category?.name?.th}
                      </Link>
                    </li>
                  ))
                ) : (
                  <li className="text-gray-400">No popular categories found</li>
                )}
              </ul>
            </div>
          )}
          {footer?.block3_status && (
            <div className="hidden md:block pb-3.5 sm:pb-0 col-span-1 md:col-span-2 lg:col-span-3">
              <h3 className="text-base leading-7 font-semibold text-gray-100 mb-4 sm:mb-5 lg:mb-6 pb-2 border-b border-[#8BBB92]/30 w-fit pr-6">
                <CMSkeletonTwo
                  count={1}
                  height={20}
                  // error={error}
                  loading={false}
                  data={footer?.block3_title}
                />
              </h3>
              <ul className="text-sm lg:text-15px flex flex-col space-y-3">
                <li className="flex items-baseline">
                  <Link
                    {...linkProps(footer?.block3_sub_link1)}
                    className="text-gray-400 inline-block hover:text-[#8BBB92]"
                  >
                    <CMSkeletonTwo
                      count={1}
                      height={10}
                      // error={error}
                      loading={false}
                      data={footer?.block3_sub_title1}
                    />
                  </Link>
                </li>
                <li className="flex items-baseline">
                  <Link
                    {...linkProps(footer?.block3_sub_link2)}
                    className="text-gray-400 inline-block hover:text-[#8BBB92]"
                  >
                    <CMSkeletonTwo
                      count={1}
                      height={10}
                      // error={error}
                      loading={false}
                      data={footer?.block3_sub_title2}
                    />
                  </Link>
                </li>
                <li className="flex items-baseline">
                  <Link
                    {...linkProps(footer?.block3_sub_link3)}
                    className="text-gray-400 inline-block hover:text-[#8BBB92]"
                  >
                    <CMSkeletonTwo
                      count={1}
                      height={10}
                      // error={error}
                      loading={false}
                      data={footer?.block3_sub_title3}
                    />
                  </Link>
                </li>
                <li className="flex items-baseline">
                  <Link
                    {...linkProps(footer?.block3_sub_link4)}
                    className="text-gray-400 inline-block hover:text-[#8BBB92]"
                  >
                    <CMSkeletonTwo
                      count={1}
                      height={10}
                      // error={error}
                      loading={false}
                      data={footer?.block3_sub_title4}
                    />
                  </Link>
                </li>
              </ul>
            </div>
          )}
          {/* BLOCK 4 */}
          {footer?.block4_status && (
            <div className="order-first glass rounded-2xl p-5 pb-3.5 sm:pb-5 col-span-2 md:col-span-7 xl:col-span-3">
              {/* รอเพิ่ม path ของ dbd certificate */}
              <Link
                /* href="/files/dbd_certificate.pdf" */
                href='#'
                /* target="_blank" */
                className="mr-3 lg:mr-12 xl:mr-12"
                rel="noopener noreferrer"
              >
                <div className="relative w-32 h-auto">
                  <Image
                    // width={110}
                    // height={40}
                    width={110}
                    height={40}
                    sizes="100vw"
                    className="w-full h-auto"
                    src="/logo/dbd_3.png"
                    alt="logo"
                  />
                </div>
              </Link>
              {/* ไลน์ */}
              <p className="leading-7 font-sans text-sm text-gray-300">
                <span>
                  {' '}
                  {lang === 'th' ? 'Line@' : 'Line@'} :{' '}
                  <a
                    href={getLineInfo(storeInfo?.line_id).url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#8BBB92] hover:text-[#b4d8ba]"
                  >
                    {getLineInfo(storeInfo?.line_id).id}
                  </a>
                </span>
                <br />
                <span>
                  {' '}
                  {lang === 'th' ? 'อีเมลติดต่อ' : 'Email'} : {storeInfo?.email}
                </span>
                {storeInfo?.tel_num && (
                  <>
                    <br />
                    <span>
                      {' '}
                      {lang === 'th' ? 'เบอร์ติดต่อ' : 'Tel'} :{' '}
                      <a href={`tel:${storeInfo.tel_num}`} className="text-[#8BBB92]">
                        {storeInfo.tel_num}
                      </a>
                    </span>
                  </>
                )}
              </p>
            </div>
          )}
        </div>

        <hr className="hr-line"></hr>

        {/* FOOTER ICON */}
        {footer?.social_links_status && socialIcons && Object.values(socialIcons).some(Boolean) && (
          <div className="mx-auto max-w-screen-2xl px-4 sm:px-10 glass rounded-2xl">
            <div className="flex justify-center items-center gap-6 py-8">
              <div className="flex justify-center md:justify-end">
                <div className="flex flex-col items-center">
                  <span className="text-base leading-7 font-medium block mb-2 pb-0.5 justify-center">
                    {lang === 'th' ? 'ติดตามเรา' : 'Follow Us'}
                  </span>
                  <ul className="text-sm flex gap-3">
                    {socialIcons?.facebook && socialLinks?.facebook && (
                      <li>
                        <Link
                          href={socialLinks.facebook}
                          target="_blank"
                          rel="noreferrer"
                          aria-label="Facebook"
                        >
                          <FacebookIcon size={34} round />
                        </Link>
                      </li>
                    )}
                    {socialIcons?.x && socialLinks?.x && (
                      <li>
                        <Link href={socialLinks.x} target="_blank" rel="noreferrer" aria-label="X">
                          <XIcon size={34} round />
                        </Link>
                      </li>
                    )}
                    {socialIcons?.pinterest && socialLinks?.pinterest && (
                      <li>
                        <Link
                          href={socialLinks.pinterest}
                          target="_blank"
                          rel="noreferrer"
                          aria-label="Pinterest"
                        >
                          <PinterestIcon size={34} round />
                        </Link>
                      </li>
                    )}
                    {socialIcons?.linkedin && socialLinks?.linkedin && (
                      <li>
                        <Link
                          href={socialLinks.linkedin}
                          target="_blank"
                          rel="noreferrer"
                          aria-label="Linkedin"
                        >
                          <LinkedinIcon size={34} round />
                        </Link>
                      </li>
                    )}
                    {socialIcons?.whatsapp && socialLinks?.whatsapp && (
                      <li>
                        <Link
                          href={socialLinks.whatsapp}
                          target="_blank"
                          rel="noreferrer"
                          aria-label="Whatsapp"
                        >
                          <WhatsappIcon size={34} round />
                        </Link>
                      </li>
                    )}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* <div className="mx-auto max-w-screen-2xl px-3 sm:px-10 flex flex-wrap justify-center gap-x-6 gap-y-2 pt-6 text-sm text-gray-400">
        <a
          href="/legal/Buy_Viva_Privacy_Policy.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white"
        >
          {lang === 'th' ? 'นโยบายความเป็นส่วนตัว' : 'Privacy Policy'}
        </a>
        <a
          href="/legal/Buy_Viva_Terms_and_Conditions.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white"
        >
          {lang === 'th' ? 'ข้อกำหนดและเงื่อนไข' : 'Terms & Conditions'}
        </a>
      </div> */}
      <div className="mx-auto max-w-screen-2xl px-3 sm:px-10 flex justify-center pb-6 pt-6">
        <p className="text-sm text-gray-500 leading-6">
          Copyright {formatThai(new Date(), 'YYYY')} @{' '}
          <span className="text-[#8BBB92]">{setting?.company_name || setting?.shop_name || 'Shop'}</span>,
          All rights reserved.
        </p>
      </div>
    </div>
  )
}

export default Footer
