'use client'

import { formatPrice } from '@lib/formatPrice'
import React, { useEffect, useRef, useState, useContext } from 'react'
import { X } from 'lucide-react'
import { useRouter } from 'next/navigation'

// internal import
import { SidebarContext } from '@context/SidebarContext'

const QrDrawer = ({ order }) => {
  const router = useRouter()

  const { drawerOpen, setDrawerOpen } = useContext(SidebarContext)

  const [qr, setQr] = useState(null)
  const [amount, setAmount] = useState(null)
  const [status, setStatus] = useState('pending')
  const [expiresAt, setExpiresAt] = useState(null)
  const [timeLeft, setTimeLeft] = useState(0)

  const pollingRef = useRef(null)
  const countdownRef = useRef(null)
  const fetchingRef = useRef(false)
  const finishedRef = useRef(false)

  const closeDrawer = () => {
    setDrawerOpen(false)
  }

  const fetchPayment = async () => {
    if (fetchingRef.current || finishedRef.current) return

    fetchingRef.current = true

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_SOCKET_URL}/api/payment/${order?._id}`)

      const data = await res.json()

      // console.log(data)

      setQr(data.qr)
      setAmount(data.amount)
      setStatus(data.status)
      setExpiresAt(data.expiresAt)

      // expired
      if (data.status === 'expired') {
        finishedRef.current = true

        clearInterval(pollingRef.current)
        clearInterval(countdownRef.current)

        closeDrawer()
        router.refresh()

        return
      }

      // paid
      if (data.status === 'paid') {
        finishedRef.current = true

        clearInterval(pollingRef.current)
        clearInterval(countdownRef.current)

        closeDrawer()
        router.push(`/payment-success?invoice=${data.invoice || order?.invoice || ''}`)

        return
      }
    } catch (err) {
      console.error(err)
    } finally {
      fetchingRef.current = false
    }
  }

  // initial fetch + polling
  useEffect(() => {
    if (!order?._id) return

    fetchPayment()

    pollingRef.current = setInterval(fetchPayment, 5000)

    return () => {
      clearInterval(pollingRef.current)
    }
  }, [order])

  // countdown
  useEffect(() => {
    if (!expiresAt) return

    countdownRef.current = setInterval(() => {
      const diff = new Date(expiresAt) - new Date()

      if (diff <= 0) {
        clearInterval(countdownRef.current)
        clearInterval(pollingRef.current)

        closeDrawer()
        router.refresh()

        return
      }

      setTimeLeft(Math.floor(diff / 1000))
    }, 1000)

    return () => clearInterval(countdownRef.current)
  }, [expiresAt])

  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60

  return (
    <>
      {/* overlay */}
      <div
        className={`fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 ${
          drawerOpen ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
        onClick={closeDrawer}
      />

      {/* drawer */}
      <div
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md transform flex-col border-l border-white/10 bg-[#0a0a13] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          drawerOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* header */}
        <div className="flex items-center justify-between px-6 pb-4 pt-6">
          <h2 className="m-0 text-xl font-semibold tracking-tight text-white">QR Payment</h2>

          <button
            onClick={closeDrawer}
            aria-label="Close"
            title="Close"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-gray-400 transition-colors duration-200 hover:border-white/25 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8BBB92]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* content */}
        <div className="flex flex-1 flex-col overflow-y-auto px-6 pb-6">
          {/* qr (stays real white so it scans) */}
          <div className="mx-auto mb-6 mt-2 flex h-72 w-72 max-w-full items-center justify-center rounded-2xl bg-[#ffffff]">
            {qr ? (
              <img src={qr} alt="QR Code" className="h-64 w-64 max-w-full object-contain" />
            ) : (
              <span className="flex flex-col items-center gap-3">
                <span className="h-10 w-10 animate-spin rounded-full border-2 border-gray-300 border-t-[#2A835F]" />
                <span className="text-sm text-gray-500">กำลังสร้าง QR Code...</span>
              </span>
            )}
          </div>

          {/* amount + countdown */}
          <div className="border-t border-white/10 pt-6 text-center">
            <div className="text-3xl font-semibold tracking-tight tabular-nums text-white">
              {amount ? formatPrice(amount, 'THB') : '...'}
            </div>

            <div className="mt-2 text-sm font-medium leading-6 tabular-nums text-red-400">
              หมดอายุใน {minutes}:{String(seconds).padStart(2, '0')}
            </div>
          </div>

          {/* order info */}
          <dl className="mt-6 space-y-3 border-t border-white/10 pt-6 text-sm leading-6">
            <div className="flex justify-between gap-4">
              <dt className="text-gray-400">Order ID</dt>
              <dd className="font-medium text-white">{order?.invoice}</dd>
            </div>

            <div className="flex justify-between gap-4">
              <dt className="text-gray-400">Payment Method</dt>
              <dd className="font-medium text-white">{order?.paymentMethod}</dd>
            </div>
          </dl>

          {/* footer */}
          <div className="mt-auto pt-8">
            <button
              onClick={closeDrawer}
              className="inline-flex h-12 w-full items-center justify-center rounded-xl border border-white/15 text-sm font-medium text-gray-200 transition-[border-color,color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/30 hover:text-white active:translate-y-px focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8BBB92]"
            >
              ปิด
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default QrDrawer
