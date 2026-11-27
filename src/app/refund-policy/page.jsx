// SWITCHED OFF: this policy is now the PDF /legal/Return_and_Refund_Policy.pdf
// (the footer opens it in a new tab). The route stays only so old links still work: it forwards to the PDF.
// The previous page is kept below in a comment, in case it comes back.
import { redirect } from 'next/navigation'

export default function Page() {
  redirect('/legal/Return_and_Refund_Policy.pdf')
}

/* ---- previous page ----
import React from 'react'
import { shopNameFrom } from '@lib/shopName'
import { getGlobalSetting } from '@services/SettingServices'
import { cookies } from 'next/headers'
import PageHeader from '@components/header/PageHeader'
import PolicyLayout from '@components/policy/PolicyLayout'
import { getStoreCustomizationSetting } from '@services/SettingServices'

export const metadata = {
  title: 'Refund Policy',
  description: 'Learn about our refund and return policy.',
}

const RefundPolicy = async () => {
  const { globalSetting } = await getGlobalSetting()
  const shop = shopNameFrom(globalSetting)
  // the website address from the admin Global Setting (falls back to the shop name)
  const site = String(globalSetting?.website || '').replace(/^https?:\/\//i, '').replace(/\/$/, '') || shop
  const { storeCustomizationSetting } = await getStoreCustomizationSetting()
  const refund_policy = storeCustomizationSetting?.refund_policy

  const cookieStore = await cookies()
  const lang = cookieStore.get('_lang')?.value ?? 'th'

  const content =
    {
      th: {
        sections: [
          {
            title: 'การยกเลิกและการคืนเงิน',
            intro:
              '1. เพื่อให้กระบวนการซื้อขายเป็นไปอย่างมีประสิทธิภาพ ผู้ใช้บริการตกลงยอมรับเงื่อนไขการยกเลิกคำสั่งซื้อ ดังนี้',
            items: [
              'ผู้ซื้อสามารถดำเนินการยกเลิกคำสั่งซื้อได้เฉพาะในช่วงเวลาก่อนที่ร้านค้าจะเริ่มเข้าสู่ขั้นตอนการเตรียมสินค้าเพื่อจัดส่งเท่านั้น ในกรณีที่ร้านค้ายังมิได้ดำเนินการจัดส่ง ผู้ซื้อสามารถยกเลิกคำสั่งซื้อผ่านระบบได้โดยมิจำเป็นต้องรอการอนุมัติจากร้านค้า แม้ร้านค้าจะมีการกดยืนยันรับคำสั่งซื้อไปแล้วก็ตาม',
              'หากร้านค้าได้ดำเนินการส่งมอบพัสดุให้แก่ผู้ขนส่งเป็นที่เรียบร้อยแล้ว ผู้ซื้อจะไม่สามารถขอยกเลิกคำสั่งซื้อผ่านระบบได้ไม่ว่ากรณีใด ๆ',
              'สิทธิบอกเลิกสัญญาของผู้ซื้อ: ผู้ซื้อมีสิทธิบอกเลิกสัญญาและคืนสินค้าภายในระยะเวลา 7 วัน นับแต่วันที่ได้รับสินค้าและ/หรือบริการ ตามพระราชบัญญัติขายตรงและตลาดแบบตรง โดยผู้ซื้อสามารถแจ้งความประสงค์ผ่านเว็บไซต์ ทั้งนี้ ร้านค้ามีหน้าที่คืนเงินค่าสินค้าให้แก่ผู้ซื้อภายใน 15 วัน นับแต่วันที่ได้รับแจ้ง หากผู้ซื้อไม่ดำเนินการใช้สิทธิภายในกำหนดระยะเวลาดังกล่าว ให้ถือว่าผู้ซื้อยอมรับสินค้าและ/หรือบริการนั้นแล้ว (Auto Accept) และเงินค่าสินค้าจะถูกโอนให้แก่ร้านค้าตามกระบวนการที่กำหนด',
            ],
            extra: [
              '2 ผู้ซื้ออาจยื่นคำร้องขอคืนสินค้าและขอรับเงินคืนได้ภายในระยะเวลาที่บริษัทกำหนด โดยต้องปฏิบัติตามนโยบายการคืนสินค้าและคืนเงิน (Refund and Return Policy) ของร้านค้าอย่างเคร่งครัด โดยผู้ซื้อตกลงและยอมรับว่าการเยียวยาเพียงประการเดียวที่ผู้ซื้อจะได้รับจากการยกเลิกดังกล่าวคือ การรับคืนเงินค่าสินค้าตามจำนวนที่ได้ชำระไว้จริงเท่านั้น และ ผู้ซื้อตกลงสละสิทธิในการเรียกร้องค่าเสียหายหรือค่าชดเชยอื่นใดเพิ่มเติมจากร้านค้าทุกประการ',
              '3 ในกรณีที่มีการยกเลิกคำสั่งซื้อ หรือมีการคืนสินค้าและคืนเงินสำเร็จ ผู้ใช้บริการตกลงให้ร้านค้าหรือตัวแทนที่ได้รับมอบอำนาจ ดำเนินการคืนเงินค่าสินค้าหรือค่าธรรมเนียมใด ๆ (หากมี) ผ่านช่องทางการชำระเงินเดิมที่ผู้ใช้บริการใช้ในการชำระเงินเข้ามาเท่านั้น เว้นแต่ร้านค้าจะได้กำหนดไว้เป็นอย่างอื่นตามความเหมาะสม',
            ],
          },
          {
            title: 'เงื่อนไขและเหตุในการขอคืนสินค้า/คืนเงิน',
            intro: 'ผู้ซื้อสามารถยื่นคำร้องขอคืนเงินและ/หรือคืนสินค้าในกรณีดังต่อไปนี้เท่านั้น',
            items: [
              'ผู้ซื้อไม่ได้รับสินค้า',
              'สินค้ามีตำหนิ ใช้การไม่ได้และ/หรือเสียหายระหว่างการจัดส่ง',
              'ร้านค้าส่งสินค้าไม่ตรงกับข้อมูลจำเพาะที่ตกลงกันไว้ (เช่น ขนาดหรือสีไม่ถูกต้อง เป็นต้น) ให้กับผู้ซื้อ',
              'สินค้าที่ส่งให้ผู้ซื้อมีลักษณะแตกต่างอย่างเป็นสาระสำคัญจากคำอธิบายที่ร้านค้าระบุไว้ในบัญชีรายชื่อสินค้าที่เสนอขาย',
            ],
            note: 'หมายเหตุ : สินค้าจะต้องยังไม่ผ่านการเปิดใช้งาน มีสภาพสมบูรณ์พร้อมส่วนประกอบทุกชิ้นครบถ้วนตามที่ได้สั่งซื้อ รวมถึงถูกเก็บอยู่ในหีบห่อเดิม',
          },
          {
            title: 'การป้องกันการทุจริตของผู้ซื้อ (Buyer Fraud Protection)',
            text: 'เพื่อป้องกันการทุจริต ผู้ซื้อรับทราบและตกลงว่า สินค้าที่ส่งคืนจะต้องเป็นสินค้าชิ้นเดียวกันกับที่ได้รับจัดส่ง ทั้งนี้ร้านค้าขอสงวนสิทธิ์ในการปฏิเสธคำร้องขอคืนเงิน/คืนสินค้า ระงับ หรือยกเลิกบัญชีผู้ซื้อ หากตรวจพบพฤติกรรมอันมีเหตุอันควรเชื่อว่าเป็นการทุจริตหรือใช้สิทธิโดยไม่สุจริต เช่น การมีอัตราการขอคืนสินค้าสูงผิดปกติ (Abnormal Return Rate) การส่งคืนสินค้าที่ไม่ตรงกับสินค้าที่ได้รับ การส่งคืนกล่องเปล่าหรือสินค้าที่ใช้งานแล้วโดยอ้างว่าเปลี่ยนใจ หรือการให้ข้อมูลอันเป็นเท็จเพื่อให้ได้มาซึ่งการคืนเงิน',
          },
          {
            title: 'สภาพของสินค้าที่คืน',
            text: 'เพื่อหลีกเลี่ยงความยุ่งยากในการคืนสินค้า ผู้ซื้อควรตรวจสอบให้แน่ใจว่าสินค้าต้องส่งคืนผู้ขายในสภาพที่ผู้ซื้อได้รับขณะจัดส่ง ร้านค้าขอแนะนำให้ผู้ซื้อถ่ายรูปวิดีโอสินค้าที่ได้รับจากผู้จัดส่ง ตั้งแต่สภาพก่อนเปิดพัสดุจนถึงขั้นตอนการเปิดพัสดุจนกว่าจะเห็นสินค้านั้น ตลอดจนถ่ายวิดีโอหรือรูปภาพสภาพสินค้าที่ได้รับอย่างละเอียดเพื่อเก็บไว้เป็นหลักฐาน',
          },
          {
            title: 'ค่าใช้จ่ายในการคืนสินค้า',
            intro: 'ความรับผิดชอบค่าใช้จ่ายในการส่งคืนสินค้าให้เป็นไปตามสาเหตุของการคืน ดังนี้',
            ordered: true,
            items: [
              'กรณีที่เกิดจากความผิดของร้านค้า เช่น สินค้ามีตำหนิ ชำรุด ส่งผิดรายการ ส่งไม่ตรงตามรายละเอียดที่ระบุ หรือสินค้าไม่ตรงตามคำอธิบาย ร้านค้าเป็นผู้รับผิดชอบค่าใช้จ่ายในการส่งคืนทั้งหมด',
              'กรณีที่เกิดจากผู้ซื้อ หรือการสั่งซื้อผิดพลาดโดยไม่ใช่ความผิดของผู้ขาย ผู้ซื้อเป็นผู้รับผิดชอบค่าใช้จ่ายในการส่งคืน',
            ],
          },
          {
            title: 'ข้อกำหนดและระยะเวลาในการคืนเงิน',
            ordered: true,
            items: [
              'เมื่อผู้ซื้อได้ชำระเงินผ่านโมบายแบงค์กิ้ง (Mobile Banking) บัตรเครดิต บัตรเดบิต หรือช่องทางชำระเงินที่ผู้บริการกำหนดไว้ (ยกเว้น การโอนเงินผ่านธนาคารให้แก่ร้านค้าโดยตรงหรือการชำระเงินสดเมื่อรับสินค้า)',
              'ร้านค้ายังไม่ได้เปลี่ยนสถานะจัดส่งสินค้าเป็นจัดส่งสำเร็จ (Mark as shipped) สำหรับคำสั่งซื้อนั้น ผู้ซื้อจะได้รับเงินคืนผ่านช่องทางที่ผู้ซื้อได้ชำระเงินให้แก่ร้านค้านั้นภายใน 15 วัน แต่สูงสุดไม่เกิน 45 วัน',
            ],
          },
          {
            title: 'การขอข้อมูลส่วนบุคคลของผู้ซื้อ',
            ordered: true,
            items: [
              `ร้านค้าขอแจ้งให้ทราบว่า เนื่องจากในการพิจารณาคืนเงินนั้นมีความจำเป็นต้องทำการยืนยันตัวผู้ซื้อก่อน เพื่อให้แน่ใจว่าผู้ซื้อและผู้ยื่นคำขอคืนเงินนั้นคือบุคคลคนเดียวกัน ดังนั้นร้านค้าอาจขอข้อมูลหรือเอกสารยืนยันตัวตนต่าง ๆ จากผู้ซื้อเช่น สำเนาบัตรประจำตัวประชาชนหรือสำเนาหนังสือเดินทาง สำเนาสมุดบัญชีธนาคาร ใบเสร็จการโอนเงิน หมายเลขติดต่อ หรือที่อยู่อีเมล ผ่านเว็บไซต์ ${site} หรือบัญชีทางการไลน์ (LINE Official Account) @saledee`,
              'ในการพิจารณาขอรายละเอียดข้อมูลตามข้อ 1. นั้นอาจมีความแตกต่างกันตามประเภทของช่องทางการชำระเงินหรือธนาคารที่ผู้ซื้อเลือกใช้ในการชำระเงิน ทั้งนี้ขอแนะนำให้ผู้ซื้อเก็บหลักฐานการซื้อขายให้ครบถ้วน และไม่แนะนำให้ผู้ซื้อลบข้อความติดต่อสนทนากับร้านค้าที่มีการสั่งซื้อสินค้าเนื่องจาก จะต้องใช้ช่องทางดังกล่าวในการขอข้อมูลรายละเอียดเกี่ยวกับการคืนเงินจากผู้ซื้อ',
              'ร้านค้าขอสงวนสิทธิ์ปฏิเสธคำขอคืนเงิน หากผู้ยื่นคำขอไม่เป็นบุคคลเดียวกันกับผู้ที่ซื้อสินค้าในคำสั่งซื้อนั้น ๆ หรือเอกสารที่ผู้ยื่นคำขอนำส่งเข้ามาไม่ครบถ้วนสมบูรณ์หรือไม่ถูกต้อง หรือหากร้านค้าไม่ได้รับเอกสารที่ครบถ้วนสมบูรณ์หรือไม่ถูกต้องภายใน 15 วัน นับแต่วันที่มีการยื่นคำขอคืนเงินและคืนสินค้า',
            ],
          },
        ],
      },
      en: {
        sections: [
          {
            title: 'Cancellation and Refunds',
            intro:
              '1. To keep the buying and selling process running efficiently, you agree to accept the following order-cancellation conditions:',
            items: [
              'You may cancel your order only before the seller begins preparing the item for shipment. If the seller has not yet shipped the order, you may cancel it through the system without needing the seller’s approval, even if the seller has already confirmed the order.',
              'Once the seller has handed the parcel over to the courier, the order can no longer be cancelled through the system under any circumstances.',
              'Right to withdraw: Under the Direct Sales and Direct Marketing Act, you have the right to withdraw and return the item within 7 days of receiving it and/or the service, by notifying us through the website. We are required to refund your payment within 15 days of receiving your request. If you do not exercise this right within that period, the item and/or service will be deemed accepted (Auto Accept) and payment will be released to the seller according to the standard process.',
            ],
            extra: [
              '2 You may submit a return/refund request within the timeframe we specify, in strict accordance with our Refund and Return Policy. You agree that your sole remedy for such cancellation is a refund of the amount actually paid, and you waive any claim to additional damages or compensation from us.',
              '3 Where an order is cancelled, or a return and refund is completed successfully, you agree that we or our authorized agent will refund the payment or any fees (if applicable) only through the original payment channel you used, unless we determine otherwise as appropriate.',
            ],
          },
          {
            title: 'Conditions and Reasons for Return/Refund',
            intro: 'You may only submit a refund and/or return request in the following cases:',
            items: [
              'You did not receive the item.',
              'The item is defective, unusable, and/or damaged during shipping.',
              'The item sent does not match the agreed specifications (e.g., incorrect size or color).',
              'The item received is materially different from the description listed by the seller.',
            ],
            note: 'Note: The item must be unused, complete with all original accessories, and returned in its original packaging.',
          },
          {
            title: 'Buyer Fraud Protection',
            text: 'To prevent fraud, you acknowledge and agree that any item returned must be the same item that was delivered to you. We reserve the right to reject a return/refund request, or to suspend or terminate your account, if we detect behavior reasonably believed to be fraudulent or made in bad faith — such as an abnormally high return rate, returning an item that does not match what was received, returning an empty box or a used item under the guise of a change of mind, or providing false information to obtain a refund.',
          },
          {
            title: 'Condition of Returned Items',
            text: 'To avoid complications when returning an item, please make sure it is returned in the same condition it was received. We recommend recording video of the item from before you open the package through to unboxing, as well as taking detailed photos or video of its condition, to keep as evidence.',
          },
          {
            title: 'Return Shipping Costs',
            intro:
              'Responsibility for return shipping costs follows the reason for the return, as follows:',
            ordered: true,
            items: [
              'If the return is due to our fault — such as a defective, damaged, incorrect, or misdescribed item — we are responsible for all return shipping costs.',
              'If the return is due to the buyer, or an order placed in error that is not the seller’s fault, the buyer is responsible for the return shipping costs.',
            ],
          },
          {
            title: 'Refund Terms and Timeline',
            ordered: true,
            items: [
              'When you have paid via mobile banking, credit card, debit card, or another payment channel we specify (excluding direct bank transfer to the seller, or cash on delivery), and',
              'the seller has not yet changed the order’s shipping status to shipped (Mark as shipped), your refund will be returned through the same channel you used to pay the seller within 15 days, but no later than 45 days.',
            ],
          },
          {
            title: 'Requesting Your Personal Information',
            ordered: true,
            items: [
              `Because processing a refund requires us to first verify that you are the same person who placed the order, we may request identity documents from you, such as a copy of your ID card or passport, bank account passbook, transfer receipt, contact number, or email, via ${site} or our LINE Official Account @saledee.`,
              'The details requested under point 1 above may vary depending on the payment channel or bank you used. We recommend keeping your purchase records complete, and we advise against deleting your conversation history with us, as we will need it to request refund-related details from you.',
              'We reserve the right to reject a refund request if the requester is not the same person who purchased the item in that order, if the documents submitted are incomplete or incorrect, or if we do not receive complete and correct documents within 15 days of the return/refund request being submitted.',
            ],
          },
        ],
      },
    }[lang] || {}

  return (
    <div>
      <PageHeader
        headerBg={refund_policy?.header_bg}
        title={refund_policy?.title || { en: 'Refund Policy', th: 'นโยบายการคืนเงิน' }}
      />

      <PolicyLayout sections={content.sections} />
    </div>
  )
}

export default RefundPolicy

*/
