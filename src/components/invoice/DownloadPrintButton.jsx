'use client'

import { useRef, useState, useEffect } from 'react'
import { useReactToPrint } from 'react-to-print'
import dynamic from 'next/dynamic'
import { Printer } from 'lucide-react'

// internal imports
import Invoice from '@components/invoice/Invoice'
import { useSetting } from '@context/SettingContext'
import useUtilsFunction from '@hooks/useUtilsFunction'
import InvoicePDF from '@components/invoice/InvoiceForDownload'
import PdfDownloadButton from '@components/invoice/PdfDownloadButton'

const DownloadPrintButton = ({ data }) => {
  const { globalSetting, storeCustomization } = useSetting()
  const targetRef = useRef(null)
  const { showingTranslateValue } = useUtilsFunction()
  const dashboard = storeCustomization?.dashboard

  const handlePrintInvoice = useReactToPrint({
    contentRef: targetRef,
    documentTitle: `Invoice-${data?.invoice}`,
  })

  // Flag to only render PDFDownloadLink after client mount
  const [isClient, setIsClient] = useState(false)
  useEffect(() => {
    setIsClient(true)
  }, [])

  // console.log("globalSetting", globalSetting, "data", data);

  return (
    <>
      {/* thank-you line (text is set in admin) */}
      <p className="mb-8 text-lg leading-8 text-gray-300">
        {showingTranslateValue(dashboard?.invoice_message_first)}{' '}
        <span className="font-semibold text-[#8BBB92]">{data?.user_info?.name},</span>{' '}
        {showingTranslateValue(dashboard?.invoice_message_last)}
      </p>

      <Invoice data={data} printRef={targetRef} globalSetting={globalSetting} />

      <div className="invoice-btn mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:justify-end">
        {isClient && (
          <PdfDownloadButton
            document={<InvoicePDF data={data} globalSetting={globalSetting} />}
            fileName={`Invoice-${data.invoice}.pdf`}
            className="border border-white/20 text-gray-200 hover:border-white/40 hover:text-white"
          />
        )}

        <button
          type="button"
          onClick={handlePrintInvoice}
          className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#2A835F] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#238058] active:translate-y-px sm:w-auto"
        >
          {showingTranslateValue(dashboard?.print_button)}
          <Printer className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </>
  )
}

export default dynamic(() => Promise.resolve(DownloadPrintButton), {
  ssr: false,
})
