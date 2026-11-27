// SWITCHED OFF: this policy is now the PDF /legal/Buy_Viva_Privacy_Policy.pdf
// (the footer opens it in a new tab). The route stays only so old links still work: it forwards to the PDF.
// The previous page is kept below in a comment, in case it comes back.
import { redirect } from 'next/navigation'

export default function Page() {
  redirect('/legal/Buy_Viva_Privacy_Policy.pdf')
}

/* ---- previous page ----
import React from 'react'
import { getShopName } from '@lib/shopName'
import { cookies } from 'next/headers'
import PageHeader from '@components/header/PageHeader'
import PolicyLayout from '@components/policy/PolicyLayout'
import { getStoreCustomizationSetting } from '@services/SettingServices'

export const metadata = {
  title: 'Privacy Policy',
  description: 'Learn about our privacy practices and how we protect your information.',
}

const PrivacyPolicy = async () => {
  const shop = await getShopName()
  const { storeCustomizationSetting } = await getStoreCustomizationSetting()
  const privacy_policy = storeCustomizationSetting?.privacy_policy

  const cookieStore = await cookies()
  const lang = cookieStore.get('_lang')?.value ?? 'th'

  const content =
    {
      th: {
        intro:
          `ที่ ${shop} เราให้ความสำคัญกับความเป็นส่วนตัวของลูกค้า และมุ่งมั่นในการปกป้องข้อมูลส่วนบุคคลของคุณอย่างปลอดภัยและเหมาะสม`,
        sections: [
          {
            title: '1. ข้อมูลที่เราเก็บรวบรวม',
            items: [
              'ข้อมูลส่วนบุคคล เช่น ชื่อ อีเมล เบอร์โทรศัพท์ และที่อยู่สำหรับจัดส่ง',
              'ข้อมูลการชำระเงิน (ดำเนินการผ่านระบบชำระเงินของบุคคลที่สามที่ปลอดภัย)',
              'ข้อมูลการใช้งาน เช่น IP Address ประเภทอุปกรณ์ และคุกกี้',
            ],
          },
          {
            title: '2. การใช้ข้อมูลของคุณ',
            items: [
              'ดำเนินการและจัดส่งคำสั่งซื้อ',
              'ให้บริการลูกค้าและตอบคำถาม',
              'ปรับปรุงประสบการณ์การใช้งานเว็บไซต์',
              'ส่งข้อมูลอัปเดตหรือโปรโมชั่น (กรณีที่คุณยินยอม)',
            ],
          },
          {
            title: '3. คุกกี้ (Cookies)',
            text: `${shop} ใช้คุกกี้เพื่อปรับปรุงประสบการณ์การใช้งาน วิเคราะห์พฤติกรรมผู้ใช้ และปรับเนื้อหาให้เหมาะสม คุณสามารถปิดการใช้งานคุกกี้ได้ผ่านเบราว์เซอร์ของคุณ`,
          },
          {
            title: '4. บริการจากบุคคลที่สาม',
            text: 'เราอาจใช้บริการจากผู้ให้บริการภายนอก เช่น ระบบชำระเงิน ระบบขนส่ง และเครื่องมือวิเคราะห์ข้อมูล ซึ่งมีหน้าที่ปกป้องข้อมูลของคุณ',
          },
          {
            title: '5. การปกป้องข้อมูล',
            text: 'เราใช้มาตรการรักษาความปลอดภัยที่เหมาะสมเพื่อป้องกันการเข้าถึง แก้ไข หรือเปิดเผยข้อมูลโดยไม่ได้รับอนุญาต',
          },
          {
            title: '6. สิทธิของผู้ใช้งาน',
            text: 'คุณสามารถขอเข้าถึง แก้ไข หรือขอลบข้อมูลส่วนบุคคลของคุณได้ โดยติดต่อฝ่ายบริการลูกค้า',
          },
        ],
      },
      en: {
        intro:
          `At ${shop}, we value your privacy and are committed to protecting your personal information safely and appropriately.`,
        sections: [
          {
            title: '1. Information We Collect',
            items: [
              'Personal information such as name, email, phone number, and shipping address',
              'Payment information (processed through secure third-party payment systems)',
              'Usage data such as IP address, device type, and cookies',
            ],
          },
          {
            title: '2. How We Use Your Information',
            items: [
              'Process and fulfill your orders',
              'Provide customer service and answer inquiries',
              'Improve your website experience',
              'Send updates or promotions (with your consent)',
            ],
          },
          {
            title: '3. Cookies',
            text: `${shop} uses cookies to improve user experience, analyze behavior, and customize content. You can disable cookies through your browser settings.`,
          },
          {
            title: '4. Third-Party Services',
            text: 'We may use external service providers such as payment systems, shipping services, and analytics tools, which are responsible for protecting your data.',
          },
          {
            title: '5. Data Protection',
            text: 'We use appropriate security measures to prevent unauthorized access, modification, or disclosure of your information.',
          },
          {
            title: '6. User Rights',
            text: 'You may request access to, correction of, or deletion of your personal data by contacting our customer service team.',
          },
        ],
      },
    }[lang] || {}

  return (
    <div>
      <PageHeader headerBg={privacy_policy?.header_bg} title={privacy_policy?.title} />

      <PolicyLayout intro={content.intro} sections={content.sections} />
    </div>
  )
}

export default PrivacyPolicy

*/
