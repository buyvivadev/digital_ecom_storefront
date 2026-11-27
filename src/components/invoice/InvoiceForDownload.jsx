import { formatPrice } from '@lib/formatPrice'
import React from 'react'
import { Document, Page, Text, View, Image, StyleSheet, Font } from '@react-pdf/renderer'
import { createTw } from 'react-pdf-tailwind'
import { formatThai } from '@lib/thaiTime'

Font.register({
  family: 'Sarabun',
  fonts: [
    { src: '/fonts/Sarabun-Regular.ttf' },
    { src: '/fonts/Sarabun-Bold.ttf', fontWeight: 'bold' },
  ],
})

const tw = createTw({})

// react-pdf slices a text run by character count, but the shaper expands SARA AM (ำ)
// into two glyphs — so every word containing it loses its final glyph. Writing it
// pre-decomposed keeps counts aligned; the shaped output is byte-identical.
// Skipped after an above-mark (น้ำ, ค่ำ), where the combination already shapes 1:1.
const decomposeSaraAm = (value) =>
  typeof value === 'string'
    ? value.replace(/([็-๎])?ำ/g, (match, aboveMark) =>
        aboveMark ? match : 'ํา',
      )
    : Array.isArray(value)
      ? value.map(decomposeSaraAm)
      : value

const ThaiText = ({ children, ...props }) => <Text {...props}>{decomposeSaraAm(children)}</Text>

const styles = StyleSheet.create({
  page: {
    padding: 30,
    fontFamily: 'Sarabun',
    backgroundColor: '#ffffff',
  },
  divider: {
    height: 1,
    backgroundColor: '#d1d5db',
    marginVertical: 10,
  },
  tableHeader: {
    backgroundColor: '#e8f3ea',
    borderBottomWidth: 1,
    borderBottomColor: '#a7f3d0',
  },
  tableRow: {
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  customerLine: { lineHeight: 1.7 },
  col1: { width: '11%' },
  col2: { width: '39%' },
  col3: { width: '15%' },
  col4: { width: '15%' },
  col5: { width: '20%' },
})

const InvoicePDF = ({ data, globalSetting }) => {
  const getCurrency = (cur) => {
    if (!cur) return 'USD'

    const map = {
      USD: 'USD',
      THB: 'THB',
      EUR: 'EUR',
      GBP: 'GBP',
    }

    if (map[cur]) return map[cur]

    if (cur === '฿') return 'THB'
    if (cur === '$') return 'USD'
    if (cur === '€') return 'EUR'

    return 'USD'
  }

  const currency = getCurrency(globalSetting?.default_currency)

  // react-pdf can only draw PNG/JPG: use the uploaded logo when it is one, otherwise the built-in one
  const uploadedLogo = globalSetting?.logo
  const pdfLogo = /\.(png|jpe?g)(\?|$)/i.test(uploadedLogo || '') ? uploadedLogo : '/logo/default-logo.png'

  const getNumberTwo = (num) => (!num ? '0.00' : Number(num).toFixed(2))

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* HEADER */}
        <View style={tw('flex flex-row justify-between mb-6')}>
          <ThaiText style={tw('text-xl font-bold text-[#8BBB92]')}>ใบเสร็จรับเงิน</ThaiText>

          <View style={tw('text-right')}>
            <Image src={pdfLogo} style={[tw('w-40 h-12 mb-1'), { objectFit: 'contain', objectPosition: 'right' }]} />
            {/* <ThaiText style={tw('text-base font-bold')}>{globalSetting?.company_name}</ThaiText> */}
          </View>
        </View>

        {/* CUSTOMER */}
        <View style={tw('mb-4')}>
          <ThaiText style={[tw('text-sm font-bold text-[#8BBB92] mb-2'), styles.customerLine]}>
            ใบเสร็จสำหรับ
          </ThaiText>
          <ThaiText style={[tw('text-sm'), styles.customerLine]}>{data?.user_info?.name}</ThaiText>
          <ThaiText style={[tw('text-xs text-gray-600'), styles.customerLine]}>
            {data?.user_info?.email}
          </ThaiText>
        </View>

        {/* INFO */}
        <View style={tw('flex flex-row justify-between mb-4')}>
          <ThaiText style={tw('text-sm')}>เลขที่ใบเสร็จ: #{data?.invoice}</ThaiText>
          <ThaiText style={tw('text-sm')}>วันที่: {formatThai(data?.createdAt, 'DD/MM/YYYY')}</ThaiText>
        </View>

        {/* TABLE */}
        <View>
          {/* HEADER */}
          <View style={[tw('flex flex-row py-2 px-2'), styles.tableHeader]}>
            <ThaiText style={[styles.col1, tw('text-sm text-center font-bold')]}>ลำดับที่</ThaiText>
            <ThaiText style={[styles.col2, tw('text-sm font-bold')]}>รายการ</ThaiText>
            <ThaiText style={[styles.col3, tw('text-sm text-center font-bold')]}>จำนวน</ThaiText>
            <ThaiText style={[styles.col4, tw('text-sm text-right font-bold')]}>ราคา</ThaiText>
            <ThaiText style={[styles.col5, tw('text-sm text-right font-bold')]}>จำนวนเงิน</ThaiText>
          </View>

          {/* ROWS */}
          {data?.cart?.map((item, index) => (
            <View key={index} style={[tw('flex flex-row py-2 px-2'), styles.tableRow]}>
              <ThaiText style={[styles.col1, tw('text-sm text-center')]}>{index + 1}</ThaiText>

              <ThaiText style={[styles.col2, tw('text-sm')]}>
                {item?.title?.en || item?.title || 'No name'}
              </ThaiText>

              <ThaiText style={[styles.col3, tw('text-sm text-center')]}>{item?.quantity}</ThaiText>

              <ThaiText style={[styles.col4, tw('text-sm text-right')]}>
                {formatPrice(item?.price, currency)}
              </ThaiText>

              <ThaiText style={[styles.col5, tw('text-sm text-right font-semibold text-[#8BBB92]')]}>
                {formatPrice(item?.price * item?.quantity, currency)}
              </ThaiText>
            </View>
          ))}
        </View>

        {/* SUMMARY */}
        <View style={tw('mt-4 w-60 ml-auto')}>
          <View style={tw('flex flex-row justify-between')}>
            <ThaiText style={tw('text-sm')}>ยอดรวมสินค้า</ThaiText>
            <ThaiText style={tw('text-sm')}>
              {formatPrice(data?.subTotal, currency)}
            </ThaiText>
          </View>

          {Number(data?.shippingCost) > 0 && (
            <View style={tw('flex flex-row justify-between')}>
              <ThaiText style={tw('text-sm')}>ค่าจัดส่ง</ThaiText>
              <ThaiText style={tw('text-sm')}>{formatPrice(data?.shippingCost, currency)}</ThaiText>
            </View>
          )}

          {Number(data?.discount) > 0 && (
            <View style={tw('flex flex-row justify-between')}>
              <ThaiText style={tw('text-sm')}>ส่วนลด</ThaiText>
              <ThaiText style={tw('text-sm')}>-{formatPrice(data?.discount, currency)}</ThaiText>
            </View>
          )}

          <View style={styles.divider} />

          <View style={tw('flex flex-row justify-between')}>
            <ThaiText style={tw('text-base font-bold text-[#8BBB92]')}>ยอดรวม</ThaiText>
            <ThaiText style={tw('text-base font-bold text-[#8BBB92]')}>
              {formatPrice(data?.total, currency)}
            </ThaiText>
          </View>
        </View>

        {/* FOOTER */}
        <View style={tw('mt-6')}>
          <ThaiText style={tw('text-sm')}>วิธีการชำระเงิน: {data?.paymentMethod}</ThaiText>
        </View>
      </Page>
    </Document>
  )
}

export default InvoicePDF
