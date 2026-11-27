// Full-screen "creating your QR code" screen: a spinning ring, one line of text, nothing else.
// Used while the order + QR are being made, and as the loading screen of the QR page, so the
// customer never sees an empty page or the (now empty) cart in between.
const PaymentProgress = ({ title = 'กำลังสร้าง QR Code', hint = 'กรุณารอสักครู่ อย่าปิดหน้านี้' }) => (
  <div
    role="status"
    aria-live="polite"
    className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#05050a]/90 px-6 text-center backdrop-blur-sm"
  >
    <span className="relative flex h-16 w-16">
      <span className="absolute inset-0 rounded-full border-2 border-white/10" />
      <span className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-[#8BBB92]" />
    </span>
    <p className="mt-7 text-lg font-semibold text-white">{title}</p>
    <p className="mt-2 text-sm text-gray-400">{hint}</p>
  </div>
)

export default PaymentProgress
