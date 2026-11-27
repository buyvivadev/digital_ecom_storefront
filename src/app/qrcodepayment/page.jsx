'use client'

import { formatPrice } from '@lib/formatPrice'
import React, { useEffect, useState, useRef } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useCart } from 'react-use-cart'

const Fin247PaymentPage = () => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { emptyCart } = useCart()

  const orderId = searchParams.get('orderId')

  const [qr, setQr] = useState(null)
  const [amount, setAmount] = useState(null)
  const [invoice, setInvoice] = useState(null)
  const [status, setStatus] = useState('pending')

  const [expiresAt, setExpiresAt] = useState(null)
  const [timeLeft, setTimeLeft] = useState(0)

  const isFetchingRef = useRef(false)
  const intervalRef = useRef(null)
  const countdownRef = useRef(null)
  const isDoneRef = useRef(false)

  const fetchPayment = async () => {
    if (isFetchingRef.current || isDoneRef.current) return
    isFetchingRef.current = true

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_SOCKET_URL}/api/payment/${orderId}`)

      const data = await res.json()

      setQr(data.qr)
      setAmount(data.amount)
      setInvoice(data.invoice)
      setStatus(data.status)
      setExpiresAt(data.expiresAt)

      if (data.status === 'expired') {
        isDoneRef.current = true
        clearInterval(intervalRef.current)
        clearInterval(countdownRef.current)
        router.push('/user/dashboard')
        return
      }

      if (data.status === 'paid') {
        isDoneRef.current = true
        clearInterval(intervalRef.current)
        clearInterval(countdownRef.current)

        emptyCart()
        router.push(`/payment-success?invoice=${data.invoice || ''}`)
      }
    } catch (err) {
      console.error(err)
    } finally {
      isFetchingRef.current = false
    }
  }

  // init fetch + polling
  useEffect(() => {
    if (!orderId) return

    fetchPayment()

    intervalRef.current = setInterval(fetchPayment, 5000)

    return () => {
      clearInterval(intervalRef.current)
    }
  }, [orderId])

  // countdown sync backend expiresAt
  useEffect(() => {
    if (!expiresAt) return

    countdownRef.current = setInterval(() => {
      const diff = new Date(expiresAt) - new Date()

      if (diff <= 0) {
        clearInterval(countdownRef.current)
        clearInterval(intervalRef.current)

        router.push('/user-dashboard')
        return
      }

      setTimeLeft(Math.floor(diff / 1000))
    }, 1000)

    return () => clearInterval(countdownRef.current)
  }, [expiresAt])

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl border border-gray-100">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#12544F] to-[#2A835F] px-6 py-5 text-white">
          <h1 className="text-2xl font-bold tracking-tight">QR PromptPay</h1>
          <p className="mt-1 text-sm text-gray-300">Scan QR Code to complete your payment</p>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8">
          {/* QR Box */}
          <div className="mb-6 flex justify-center">
            <div className="rounded-2xl border border-white/20 bg-[#ffffff] p-4 shadow-inner">
              {qr ? (
                <img src={qr} alt="QR Code" className="h-64 w-64 rounded-xl object-contain" />
              ) : (
                <div className="flex h-64 w-64 flex-col items-center justify-center gap-3">
                  <span className="h-10 w-10 animate-spin rounded-full border-2 border-gray-300 border-t-[#2A835F]" />
                  <p className="text-sm text-gray-500">กำลังสร้าง QR Code...</p>
                </div>
              )}
            </div>
          </div>

          {/* Amount */}
          <div className="mb-6 rounded-2xl bg-gray-50 border border-gray-100 px-5 py-4">
            <p className="text-sm text-gray-500 mb-1">Total Amount</p>

            <div className="flex items-end justify-center gap-2">
              <span className="text-3xl font-extrabold text-gray-900">
                {amount ? formatPrice(amount, 'THB') : '...'}
              </span>
            </div>

            {/* <p className="text-xs text-gray-400 mt-2 text-center">Order ID: {orderId}</p> */}
            <p className="text-xs text-gray-400 mt-2 text-center">
              Order No: #{invoice || '...'}
            </p>
          </div>
          {/* Buttons */}
          <div className="space-y-3">
            <button
              onClick={() => router.push('/')}
              className="w-full rounded-xl bg-gray-900 py-3 text-sm font-semibold text-white transition hover:bg-black active:scale-[0.99]"
            >
              กลับหน้าหลัก
            </button>

            <button
              onClick={() => router.push('/user/dashboard')}
              className="w-full rounded-xl border border-gray-200 bg-white py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
            >
              ดูรายการสั่งซื้อ
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Fin247PaymentPage
