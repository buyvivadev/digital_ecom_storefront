'use client'

import { CartProvider } from 'react-use-cart'
import { ToastContainer } from 'react-toastify'
import { Elements } from '@stripe/react-stripe-js'
import { loadStripe } from '@stripe/stripe-js'
import { SessionProvider } from 'next-auth/react'

//internal imports
import { UserProvider } from '@context/UserContext'
import { SidebarProvider } from '@context/SidebarContext'
import { LanguageProvider } from '@context/LanguageContext'
import SessionGuard from '@components/auth/SessionGuard'
import { useOwnerCartStorage } from '@lib/userCartStorage'

let stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_KEY)

const Providers = ({ children, storeSetting, cartOwner = '' }) => {
  stripePromise = loadStripe(storeSetting?.stripe_key || process.env.NEXT_PUBLIC_STRIPE_KEY)

  return (
    <>
      <ToastContainer theme="dark" />
      <SessionProvider refetchInterval={60} refetchOnWindowFocus={true}>
        <SessionGuard />
        <LanguageProvider>
          <SidebarProvider>
            <UserProvider>
              <Elements stripe={stripePromise}>
                <CartProvider
                  // one cart per customer; remounted when the owner changes (login / logout)
                  key={cartOwner || 'guest'}
                  storage={(key, initial) => useOwnerCartStorage(cartOwner, key, initial)}
                >
                  {children}{' '}
                </CartProvider>
              </Elements>
            </UserProvider>
          </SidebarProvider>
        </LanguageProvider>
      </SessionProvider>
    </>
  )
}

export default Providers
