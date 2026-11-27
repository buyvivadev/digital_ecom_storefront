import { getOrderById } from '@services/OrderServices'
import DownloadPrintButton from '@components/invoice/DownloadPrintButton'
import { getStoreCustomizationSetting } from '@services/SettingServices'
import { redirect } from 'next/navigation'

const Order = async ({ params }) => {
  const { id } = await params

  const { data } = await getOrderById({ id })
  const { storeCustomizationSetting } = await getStoreCustomizationSetting()

  if (!data) {
    redirect('/')
  }

  if (data?.paymentMethod === 'QRCode' && data?.payment?.status !== 'paid') {
    redirect(`/qrcodepayment?orderId=${data._id}`)
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-10 lg:py-14">
      <DownloadPrintButton data={data} storeCustomizationSetting={storeCustomizationSetting} />
    </div>
  )
}

export default Order
