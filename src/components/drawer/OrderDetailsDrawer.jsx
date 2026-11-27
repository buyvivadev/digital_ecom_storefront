import { formatPrice } from '@lib/formatPrice'
import React, { useContext, useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import { useReactToPrint } from 'react-to-print'
import { CreditCard, Printer, Truck, X } from 'lucide-react'

//internal import
import MainDrawer from './MainDrawer'
import useUtilsFunction from '@hooks/useUtilsFunction'
import { SidebarContext } from '@context/SidebarContext'
import { useSetting } from '@context/SettingContext'
import OrderItems from '@components/order/OrderItems'
import { Button } from '@components/ui/button'
import InvoicePDF from '@components/invoice/InvoiceForDownload'
import PdfDownloadButton from '@components/invoice/PdfDownloadButton'

const OrderDetailsDrawer = ({ data }) => {
  const printRef = useRef()
  const { drawerOpen, closeDrawer } = useContext(SidebarContext)
  const { globalSetting, storeCustomization, lang } = useSetting()
  const th = lang !== 'en'
  const statusText = {
    delivered: 'เสร็จสมบูรณ์',
    pending: 'รอดำเนินการ',
    processing: 'กำลังดำเนินการ',
    cancel: 'ยกเลิก',
  }
  const { showingTranslateValue, getNumberTwo, currency } = useUtilsFunction()

  const dashboard = storeCustomization?.dashboard

  const handlePrintInvoice = useReactToPrint({
    contentRef: printRef,
    documentTitle: `Invoice-${data?.invoice}`,
  })

  // Flag to only render PDFDownloadLink after client mount
  const [isClient, setIsClient] = useState(false)
  useEffect(() => {
    setIsClient(true)
  }, [])

  // status dot (same four statuses and colours as before, label = raw status value)
  const statusDot = (colour) => (
    <span className="flex items-center gap-x-2 justify-start">
      <span className={`size-2 shrink-0 rounded-full bg-current ${colour}`} aria-hidden="true" />
      <span className="block">
        {th ? statusText[String(data.status).toLowerCase()] || data.status : data.status}
      </span>
    </span>
  )

  const rowLabel = 'text-sm leading-6 text-gray-400'
  const rowValue = 'text-sm font-semibold leading-6 tabular-nums text-white'

  return (
    <MainDrawer open={drawerOpen} onClose={closeDrawer}>
      <div className="flex h-full w-full flex-col justify-between">
        <div ref={printRef} className="no-scrollbar max-h-full w-full overflow-y-auto">
          <div className="flex w-full items-start justify-between gap-4 px-6 pt-6 pb-4">
            <div className="min-w-0">
              <h2 className="m-0 break-words text-xl font-semibold leading-8 tracking-tight text-white">
                {th ? 'ใบเสร็จเลขที่' : 'Invoice No'} #{data?.invoice}
              </h2>

              <div className="mt-1 text-sm leading-6 text-gray-400">
                {(data.status === 'Delivered' || data?.status === 'delivered') &&
                  statusDot('text-green-400')}
                {(data.status === 'Pending' || data?.status === 'pending') &&
                  statusDot('text-orange-400')}
                {(data.status === 'Cancel' || data.status === 'cancel') &&
                  statusDot('text-red-400')}
                {(data.status === 'Processing' || data.status === 'processing') &&
                  statusDot('text-emerald-400')}
              </div>
            </div>
            <button
              onClick={closeDrawer}
              aria-label="Close"
              title="Close"
              className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/10 text-gray-400 transition-colors duration-200 hover:border-white/25 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8BBB92] print:hidden"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>

          <div className="w-full flex-grow px-6 pb-6">
            <div className="mb-5 hidden rounded-md bg-emerald-100 px-4 py-3">
              <label>
                {showingTranslateValue(dashboard?.invoice_message_first)}{' '}
                <span className="font-bold text-[#8BBB92]">{data?.user_info?.name},</span>{' '}
                {showingTranslateValue(dashboard?.invoice_message_last)}
              </label>
            </div>

            <div className="border-t border-white/10">
              <OrderItems drawer data={data} currency={currency} />
            </div>

            {/* delivery + contact */}
            <div className="border-t border-white/10 py-6">
              {data?.status === 'delivered' ||
                (data?.status === 'Delivered' && (
                  <div className="mb-4 flex items-center gap-3">
                    <span>
                      <Truck aria-hidden="true" className="size-5 shrink-0 text-gray-400" />
                    </span>
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <span className="text-base font-semibold leading-6 text-white">{th ? 'การจัดส่ง' : 'Delivery'} </span>
                      <span className="text-sm leading-6 text-gray-400">
                        {th ? 'กำหนดส่งโดยประมาณ' : 'Estimated Delivery'}: <strong>Feb 8, 2025</strong>
                      </span>
                    </div>
                  </div>
                ))}
              <div className="flex flex-col text-sm leading-6 text-gray-400">
                <span className="font-medium text-white">{data?.user_info?.name}</span>
                <span className="break-words [overflow-wrap:anywhere]">{data?.user_info?.email} </span>
                <span>
                  {data?.user_info?.address} {data?.city} {data?.country}
                  {data?.zipCode}
                </span>
                <span className="font-medium">{data?.user_info?.contact}</span>
              </div>
            </div>

            {/* payment */}
            <div className="border-t border-white/10 pt-6">
              <div className="mb-4 flex items-center gap-3">
                <span>
                  <CreditCard aria-hidden="true" className="size-5 shrink-0 text-gray-400" />
                </span>
                <div className="flex flex-wrap items-center justify-between gap-x-4">
                  <h4 className="text-base font-semibold leading-6 text-white">{th ? 'การชำระเงิน' : 'Payment'}</h4>
                  <p className="text-sm leading-6 text-gray-400">
                    {th ? 'วิธีการชำระเงิน' : 'Payment Method'}: <strong>{data?.paymentMethod}</strong>
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex justify-between gap-4">
                  <span className={rowLabel}>{th ? 'ค่าจัดส่ง' : 'Shipping Cost'}</span>
                  <span className={rowValue}>{formatPrice(data.shippingCost, currency)}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className={rowLabel}>{th ? 'ส่วนลด' : 'Discount'}</span>
                  <span className={rowValue}>{formatPrice(data.discount, currency)}</span>
                </div>
              </div>
              <div className="mt-4 flex items-end justify-between gap-4 border-t border-white/10 pt-4">
                <span className="text-sm leading-6 text-gray-400">{th ? 'ยอดรวมทั้งหมด' : 'Total Amount'}</span>
                <span className="text-2xl font-semibold tracking-tight tabular-nums text-white">
                  {formatPrice(data.total, currency)}
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 px-6 pt-5 pb-6">
          <div className="flex flex-wrap justify-end gap-3">
            {isClient && data?.payment?.status === 'paid' && (
              <PdfDownloadButton
                document={<InvoicePDF data={data} globalSetting={globalSetting} />}
                fileName={`Invoice-${data.invoice}.pdf`}
                className="bg-[#2A835F] text-white hover:bg-[#12544F] active:translate-y-px focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8BBB92]"
              />
            )}

            <button
              type="button"
              onClick={handlePrintInvoice}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/15 px-6 text-sm font-medium text-gray-200 transition-[border-color,color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#8BBB92]/60 hover:text-white active:translate-y-px focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8BBB92]"
            >
              {th ? 'พิมพ์ใบเสร็จ' : showingTranslateValue(dashboard?.print_button)}
              <Printer className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </MainDrawer>
  )
}

export default dynamic(() => Promise.resolve(OrderDetailsDrawer), {
  ssr: false,
})
