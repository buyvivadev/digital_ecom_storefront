// SWITCHED OFF: this policy is now the PDF /legal/Buy_Viva_Terms_and_Conditions.pdf
// (the footer opens it in a new tab). The route stays only so old links still work: it forwards to the PDF.
// The previous page is kept below in a comment, in case it comes back.
import { redirect } from 'next/navigation'

export default function Page() {
  redirect('/legal/Buy_Viva_Terms_and_Conditions.pdf')
}

/* ---- previous page ----
import React from 'react'
import { getShopName } from '@lib/shopName'
import { cookies } from 'next/headers'
import PageHeader from '@components/header/PageHeader'
import PolicyLayout from '@components/policy/PolicyLayout'
import { getStoreCustomizationSetting } from '@services/SettingServices'

export const metadata = {
  title: 'Terms and Conditions',
  description: 'Read our terms and conditions to understand your rights and obligations.',
}

const TermsAndConditions = async () => {
  const shop = await getShopName()
  const { storeCustomizationSetting } = await getStoreCustomizationSetting()
  const terms_and_conditions = storeCustomizationSetting?.term_and_condition

  const cookieStore = await cookies()
  const lang = cookieStore.get('_lang')?.value ?? 'th'

  const content =
    {
      th: {
        intro: `การใช้งานเว็บไซต์ ${shop} ถือว่าคุณยอมรับข้อกำหนดและเงื่อนไขดังต่อไปนี้`,
        sections: [
          {
            title: '1. สินค้าและคำสั่งซื้อ',
            items: [
              'สินค้าทั้งหมดขึ้นอยู่กับจำนวนสินค้าที่มีในสต็อก',
              'บริษัทขอสงวนสิทธิ์ในการยกเลิกหรือปฏิเสธคำสั่งซื้อในบางกรณี',
            ],
          },
          {
            title: '2. การชำระเงิน',
            items: [
              'การชำระเงินต้องดำเนินการผ่านช่องทางที่บริษัทกำหนด',
              'คำสั่งซื้อจะถูกดำเนินการเมื่อได้รับการยืนยันการชำระเงินแล้วเท่านั้น',
            ],
          },
          {
            title: '3. การจัดส่ง',
            items: [
              'ระยะเวลาในการจัดส่งขึ้นอยู่กับพื้นที่ปลายทาง',
              'บริษัทไม่รับผิดชอบต่อความล่าช้าที่เกิดจากผู้ให้บริการขนส่งหรือปัจจัยภายนอก',
            ],
          },
          {
            title: '4. การคืนสินค้าและการคืนเงิน',
            items: [
              'สามารถคืนสินค้าได้ภายในระยะเวลาที่กำหนด หากสินค้าอยู่ในสภาพสมบูรณ์และไม่ผ่านการใช้งาน',
              'การคืนเงินจะดำเนินการหลังจากตรวจสอบสินค้าเรียบร้อยแล้ว ตามเงื่อนไขของบริษัท',
            ],
          },
          {
            title: '5. การรับประกันสินค้า',
            text: 'สินค้าบางรายการอาจมีการรับประกันจากผู้ผลิต ซึ่งจะระบุไว้ในหน้าสินค้า',
          },
          {
            title: '6. ความรับผิดชอบของผู้ใช้งาน',
            text: 'ผู้ใช้งานต้องไม่ใช้เว็บไซต์ในทางที่ผิดกฎหมายหรือฉ้อโกง',
          },
          {
            title: '7. การจำกัดความรับผิด',
            text: 'บริษัทไม่รับผิดชอบต่อความเสียหายทางอ้อมที่เกิดจากการใช้งานสินค้า หรือเว็บไซต์',
          },
        ],
      },
      en: {
        intro: `By using the ${shop} website, you agree to the following terms and conditions.`,
        sections: [
          {
            title: '1. Products and Orders',
            items: [
              'All products are subject to stock availability.',
              'The company reserves the right to cancel or reject orders in certain cases.',
            ],
          },
          {
            title: '2. Payment',
            items: [
              'Payment must be made through the channels designated by the company.',
              'Orders will only be processed after payment confirmation is received.',
            ],
          },
          {
            title: '3. Shipping',
            items: [
              'Delivery time depends on the destination area.',
              'The company is not responsible for delays caused by shipping providers or external factors.',
            ],
          },
          {
            title: '4. Returns and Refunds',
            items: [
              'Items may be returned within the specified period if they are in original condition and unused.',
              'Refunds will be processed after inspection of the returned item, subject to company policy.',
            ],
          },
          {
            title: '5. Product Warranty',
            text: "Some products may come with a manufacturer's warranty, which will be stated on the product page.",
          },
          {
            title: '6. User Responsibilities',
            text: 'Users must not use the website for any unlawful or fraudulent purposes.',
          },
          {
            title: '7. Limitation of Liability',
            text: 'The company is not liable for any indirect damages arising from the use of products or the website.',
          },
        ],
      },
    }[lang] || {}

  return (
    <div>
      <PageHeader headerBg={terms_and_conditions?.header_bg} title={terms_and_conditions?.title} />

      <PolicyLayout intro={content.intro} sections={content.sections} />
    </div>
  )
}

export default TermsAndConditions

*/
