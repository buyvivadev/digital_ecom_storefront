import Cookies from 'js-cookie'
import dayjs from 'dayjs'
import { useRouter } from 'next/navigation'
import { useContext, useEffect, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useCart } from 'react-use-cart'
import { useRazorpay, RazorpayOrderOptions } from 'react-razorpay'
import { CardElement, useElements, useStripe } from '@stripe/react-stripe-js'
import { useSession } from 'next-auth/react'

//internal import

import { UserContext } from '@context/UserContext'
import { getAllCoupons } from '@services/CouponServices'
import { notifyError, notifySuccess } from '@utils/toast'
import { addNotification } from '@services/NotificationServices'
import {
  addOrder,
  addRazorpayOrder,
  createOrderByRazorPay,
  createPaymentIntent,
  sendEmailInvoiceToCustomer,
} from '@services/OrderServices'
import { getUserSession } from '@lib/auth-client'
import { useSetting } from '@context/SettingContext'
import useUtilsFunction from './useUtilsFunction'
import { updateShippingAddress } from '@services/ServerActionServices'

const useCheckoutSubmit = ({ shippingAddress }) => {
  const { dispatch } = useContext(UserContext)

  const [error, setError] = useState('')
  const [total, setTotal] = useState('')
  const [couponInfo, setCouponInfo] = useState({})
  const [minimumAmount, setMinimumAmount] = useState(0)
  const [showCard, setShowCard] = useState(false)
  const [shippingCost, setShippingCost] = useState(0)
  const [discountAmount, setDiscountAmount] = useState(0)
  const [discountPercentage, setDiscountPercentage] = useState(0)
  const [isCheckoutSubmit, setIsCheckoutSubmit] = useState(false)
  const [isCouponApplied, setIsCouponApplied] = useState(false)
  const [useExistingAddress, setUseExistingAddress] = useState(false)
  const [isCouponAvailable, setIsCouponAvailable] = useState(false)

  const router = useRouter()
  const stripe = useStripe()
  const elements = useElements()
  const couponRef = useRef('')
  const { error: razorPayError, isLoading, Razorpay } = useRazorpay()
  const { isEmpty, emptyCart, items, cartTotal } = useCart()

  const userInfo = getUserSession()
  const { data: session } = useSession()
  const token = session?.user?.token
  const { globalSetting, storeSetting, storeCustomization, lang } = useSetting()
  const { showDateFormat, showingTranslateValue } = useUtilsFunction()

  const currency = globalSetting?.default_currency || '฿'

  // console.log("storeSetting", storeSetting);

  // console.log("res", data);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    watch,
  } = useForm()

  useEffect(() => {
    if (Cookies.get('couponInfo')) {
      const coupon = JSON.parse(Cookies.get('couponInfo'))
      // console.log('coupon information',coupon)
      setCouponInfo(coupon)
      setDiscountPercentage(coupon.discountType)
      setMinimumAmount(coupon.minimumAmount)
    }
    // Email is no longer pre-filled; it is filled by the "use default shipping address" toggle instead
  }, [isCouponApplied])

  //remove coupon if total value less then minimum amount of coupon
  useEffect(() => {
    if (minimumAmount - discountAmount > total || isEmpty) {
      setDiscountPercentage(0)
      Cookies.remove('couponInfo')
    }
  }, [minimumAmount, total])

  //calculate total and discount value
  //calculate total and discount value
  useEffect(() => {
    const discountProductTotal = items?.reduce(
      (preValue, currentValue) => preValue + currentValue.itemTotal,
      0,
    )

    let totalValue = 0
    const subTotal = parseFloat(cartTotal + Number(shippingCost)).toFixed(2)
    const discountAmount =
      discountPercentage?.type === 'fixed'
        ? discountPercentage?.value
        : discountProductTotal * (discountPercentage?.value / 100)

    const discountAmountTotal = discountAmount ? discountAmount : 0

    totalValue = Number(subTotal) - discountAmountTotal

    setDiscountAmount(discountAmountTotal)

    // console.log("total", totalValue);

    setTotal(totalValue)
  }, [cartTotal, shippingCost, discountPercentage])

  const submitHandler = async (data) => {
    // console.log("data", data);
    // return;
    // TESTING: minimum order amount (200 baht) switched off. Put it back before going live.
    // if (total <= 200) {
    //   notifyError('ยอดรวมทั้งหมดต้องมากกว่า 200 บาท จึงจะสามารถสร้าง QR Code ได้')
    //   return
    // }

    try {
      // dispatch({ type: "SAVE_SHIPPING_ADDRESS", payload: data });
      // Cookies.set("shippingAddress", JSON.stringify(data));
      setIsCheckoutSubmit(true)
      setError('')

      // Digital-only checkout has no personal fields: take them from the signed-in account
      const typedName = [data.firstName, data.lastName].filter(Boolean).join(' ')
      const userDetails = {
        name: typedName || userInfo?.name || userInfo?.email?.split('@')[0] || '',
        contact: data.contact || userInfo?.phone || '',
        email: data.email || userInfo?.email,
        address: data.address,
        area: data.area,
        country: data.country,
        city: data.city,
        zipCode: data.zipCode,
      }

      let orderInfo = {
        user_info: userDetails,
        shippingOption: data.shippingOption,
        paymentMethod: data.paymentMethod,
        status: 'pending',
        cart: items,
        subTotal: cartTotal,
        shippingCost: shippingCost,
        discount: discountAmount,
        total: total,
        coupon: couponInfo || null,
      }

      // Only when the customer ticks "save as default": write it as the default shipping address
      // (PUT updates the first/default address, or creates it). Never blocks placing the order.
      if (data.saveAsDefaultAddress) {
        const addressForm = new FormData()
        addressForm.append('name', userDetails.name)
        addressForm.append('address', userDetails.address || '')
        addressForm.append('contact', userDetails.contact || '')
        addressForm.append('country', userDetails.country || '')
        addressForm.append('city', userDetails.city || '')
        addressForm.append('area', userDetails.area || '')
        addressForm.append('zipCode', userDetails.zipCode || '')
        addressForm.append('userId', userInfo?.id || '')

        const saved = await updateShippingAddress(userInfo, undefined, addressForm).catch((e) => ({
          error: e.message,
        }))
        if (saved?.error || saved?.errors) {
          console.error('Save default shipping address failed:', saved?.error || saved?.errors)
          notifyError(
            lang === 'th'
              ? 'บันทึกที่อยู่หลักไม่สำเร็จ แต่คำสั่งซื้อยังดำเนินการต่อ'
              : 'Could not save the default address, but your order will continue',
          )
        }
      }

      // Handle payment based on method
      switch (data.paymentMethod) {
        case 'Card':
          await handlePaymentWithStripe(orderInfo)
          break
        case 'RazorPay':
          await handlePaymentWithRazorpay(orderInfo)
          break
        case 'Cash':
          await handleCashPayment(orderInfo)
          break
        case 'QRCode': // fin247
          await handlePaymentWithFin247(orderInfo)
          break
        default:
          throw new Error('Invalid payment method selected')
      }
    } catch (error) {
      notifyError(error?.response?.data?.message || error?.message)
      setIsCheckoutSubmit(false)
    }
  }

  // console.log("globalSetting", globalSetting?.email_to_customer);

  const handleOrderSuccess = async (orderResponse, orderInfo) => {
    // console.log("Order successful:", orderResponse, orderInfo);

    try {
      const notificationInfo = {
        orderId: orderResponse?._id,
        message: `${
          orderResponse?.user_info?.name
        } placed an order of ${parseFloat(orderResponse?.total).toFixed(2)}!`,
        image:
          userInfo?.image ||
          'https://res.cloudinary.com/ahossain/image/upload/v1655097002/placeholder_kvepfp.png',
      }

      const updatedData = {
        ...orderResponse,
        date: showDateFormat(orderResponse.createdAt),
        company_info: {
          currency: currency,
          vat_number: globalSetting?.vat_number,
          company: globalSetting?.company_name,
          address: globalSetting?.address,
          phone: globalSetting?.contact,
          email: globalSetting?.email,
          website: globalSetting?.website,
          from_email: globalSetting?.from_email,
        },
      }

      // console.log("notificaiton", notification);
      // if (error) {
      //   console.error("Failed to add notification:", error);
      //   return setIsCheckoutSubmit(false);
      // }
      // return setIsCheckoutSubmit(false);

      if (globalSetting?.email_to_customer) {
        // Trigger email in the background
        sendEmailInvoiceToCustomer(updatedData).catch((emailErr) => {
          console.error('Failed to send email invoice:', emailErr.message)
        })
      }
      // notification api call
      const { notification, error } = await addNotification(notificationInfo)

      // Proceed with order success
      router.push(`/order/${orderResponse?._id}`)
      notifySuccess('Your Order Confirmed! The invoice will be emailed to you shortly.')
      Cookies.remove('couponInfo')
      emptyCart()
      setIsCheckoutSubmit(false)
    } catch (err) {
      console.error('Order success handling error:', err.message)
      throw new Error(err.message)
    }
  }

  //handle cash payment
  // const handleCashPayment = async (orderInfo) => {
  //   try {
  //     const { orderResponse, error } = await addOrder(orderInfo);
  //     console.log("orderResponse", orderResponse, "error", error);
  //     if (error) {
  //       setIsCheckoutSubmit(false);
  //       return notifyError(error);
  //     }

  //     await handleOrderSuccess(orderResponse, orderInfo);
  //   } catch (err) {
  //     console.error("Cash payment error:", err.message);
  //     throw new Error(err.message);
  //   }
  // };
  const handleCashPayment = async (orderInfo) => {
    try {
      // console.log("Cash payment orderInfo:", orderInfo);
      const { orderResponse, error } = await addOrder(orderInfo)
      // console.log("orderResponse:", orderResponse, "error:", error);

      if (error) {
        setIsCheckoutSubmit(false)
        return notifyError(error)
      }

      if (!orderResponse) {
        setIsCheckoutSubmit(false)
        return notifyError('Order response is empty!')
      }

      await handleOrderSuccess(orderResponse, orderInfo)
    } catch (err) {
      // console.error("Cash payment error:", err.message);
      setIsCheckoutSubmit(false)
      notifyError(err.message)
    }
  }

  const handlePaymentWithFin247 = async (orderInfo) => {
    try {
      const { orderResponse, error } = await addOrder(orderInfo)

      if (error) {
        setIsCheckoutSubmit(false)
        return notifyError(error)
      }

      if (!orderResponse?._id) {
        setIsCheckoutSubmit(false)
        return notifyError('Order creation failed!')
      }

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_SOCKET_URL}/api/create-payment`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          orderId: orderResponse._id,
        }),
      })

      if (!res.ok) {
        const errData = await res.json()
        throw new Error(errData.error || 'Payment API failed')
      }

      const paymentData = await res.json()

      const qr = paymentData.qr

      if (!qr) {
        throw new Error('QR code not found from API')
      }

      // clear cart + coupon after order created successfully
      emptyCart()
      Cookies.remove('couponInfo')

      // keep isCheckoutSubmit on: the "creating QR" screen stays up until the QR page takes over
      router.push(`/qrcodepayment?orderId=${orderResponse._id}`)
    } catch (err) {
      setIsCheckoutSubmit(false)
      notifyError(err.message)
    }
  }

  //handle stripe payment
  const handlePaymentWithStripe = async (orderInfo) => {
    try {
      if (!stripe || !elements) {
        throw new Error('Stripe is not initialized')
      }

      const { error, paymentMethod } = await stripe.createPaymentMethod({
        type: 'card',
        card: elements.getElement(CardElement),
      })

      if (error || !paymentMethod) {
        throw new Error(error?.message || 'Stripe payment failed')
      }

      const order = {
        ...orderInfo,
        cardInfo: paymentMethod,
      }

      const { stripeInfo } = await createPaymentIntent(order)
      // console.log("res", stripeInfo, "order", order);
      stripe.confirmCardPayment(stripeInfo?.client_secret, {
        payment_method: {
          card: elements.getElement(CardElement),
        },
      })

      // console.log("stripeInfo", stripeInfo);

      const orderData = { ...orderInfo, cardInfo: stripeInfo }
      const { orderResponse, error: orderError } = await addOrder(orderData)
      if (orderError) {
        setIsCheckoutSubmit(false)
        return notifyError(orderError)
      }
      await handleOrderSuccess(orderResponse, orderInfo)
    } catch (err) {
      // Instead of just throwing the error, rethrow it so that it can be caught by the main submit handler
      throw new Error(err.message) // Ensure the error is propagated properly
    }
  }

  //handle razorpay payment
  const handlePaymentWithRazorpay = async (orderInfo) => {
    try {
      const { amount, id, currency } = await createOrderByRazorPay({
        amount: Math.round(total).toString(),
      })

      const options = {
        key: storeSetting?.razorpay_id,
        amount,
        currency,
        name: globalSetting?.company_name || globalSetting?.shop_name || 'Shop',
        description: 'This is the total cost of your purchase',
        order_id: id,
        handler: async (response) => {
          const razorpayDetails = {
            amount: orderInfo.total,
            razorpayPaymentId: response.razorpay_payment_id,
            razorpayOrderId: response.razorpay_order_id,
            razorpaySignature: response.razorpay_signature,
          }

          const orderData = { ...orderInfo, razorpay: razorpayDetails, car }
          const { orderResponse, error } = await addRazorpayOrder(orderData)
          if (error) {
            setIsCheckoutSubmit(false)
            return notifyError(error)
          }
          await handleOrderSuccess(orderResponse, orderInfo)
        },
        prefill: {
          name: orderInfo?.user_info?.name || 'Customer',
          email: orderInfo?.user_info?.email || 'customer@example.com',
          contact: orderInfo?.user_info?.contact || '0000000000',
        },
        theme: { color: '#2A835F' },
      }

      const rzpay = new Razorpay(options)
      rzpay.open()
    } catch (err) {
      console.error('Razorpay payment error:', err.message)
      throw new Error(err.message)
    }
  }

  const handleShippingCost = (value) => {
    // console.log("handleShippingCost", value);
    setShippingCost(Number(value))
  }

  //handle default shipping address
  const handleDefaultShippingAddress = (value) => {
    setUseExistingAddress(value)

    if (value) {
      const address = Array.isArray(shippingAddress) ? shippingAddress[0] : shippingAddress

      const nameParts = address?.name?.split(' ') || []
      const firstName = nameParts[0] || ''
      const lastName = nameParts.length > 1 ? nameParts[nameParts.length - 1] : ''

      setValue('firstName', firstName)
      setValue('lastName', lastName)

      setValue('address', address?.address || '')
      setValue('contact', address?.contact || '')
      setValue('email', address?.email || userInfo?.email || '')
      setValue('area', address?.area || '')
      setValue('city', address?.city || '')
      setValue('country', address?.country || '')
      setValue('zipCode', address?.zipCode || '')
    } else {
      setValue('firstName', '')
      setValue('lastName', '')
      setValue('address', '')
      setValue('contact', '')
      setValue('email', '')
      setValue('area', '')
      setValue('city', '')
      setValue('country', '')
      setValue('zipCode', '')
    }
  }

  const handleCouponCode = async (e) => {
    e.preventDefault()

    if (!couponRef.current.value) {
      notifyError('Please Input a Coupon Code!')
      return
    }

    if (!token) {
      notifyError('Please login first')
      return
    }

    setIsCouponAvailable(true)

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/coupon/apply`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          couponCode: couponRef.current.value,
          subTotal: cartTotal,
        }),
      })

      const data = await res.json()
      setIsCouponAvailable(false)

      if (!res.ok || !data.valid) {
        notifyError(data.message || 'Invalid coupon')
        return
      }

      notifySuccess(`Your Coupon ${data.couponCode} is Applied!`)

      setIsCouponApplied(true)
      setMinimumAmount(data.minimumAmount)
      setDiscountPercentage(data.discountType)

      dispatch({ type: 'SAVE_COUPON', payload: data })
      Cookies.set('couponInfo', JSON.stringify(data))
    } catch (error) {
      setIsCouponAvailable(false)
      notifyError(error.message)
    }
  }

  // Remove the applied coupon before placing the order. Applying only validates it (usage is
  // counted when the order is created), so clearing it here is enough.
  const handleRemoveCoupon = (e) => {
    e?.preventDefault()
    Cookies.remove('couponInfo')
    setCouponInfo({})
    setDiscountPercentage(0)
    setMinimumAmount(0)
    setIsCouponApplied(false)
    dispatch({ type: 'SAVE_COUPON', payload: {} })
    if (couponRef.current) couponRef.current.value = ''
  }

  return {
    register,
    currency,
    errors,
    showCard,
    setShowCard,
    error,
    stripe,
    couponInfo,
    couponRef,
    total,
    isEmpty,
    items,
    cartTotal,
    handleSubmit,
    submitHandler,
    handleShippingCost,
    handleCouponCode,
    handleRemoveCoupon,
    discountPercentage,
    discountAmount,
    shippingCost,
    isCheckoutSubmit,
    isCouponApplied,
    useExistingAddress,
    isCouponAvailable,
    globalSetting,
    storeSetting,
    storeCustomization,
    showingTranslateValue,
    handleDefaultShippingAddress,
    watch,
  }
}

export default useCheckoutSubmit
