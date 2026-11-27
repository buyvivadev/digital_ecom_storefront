'use client'

import { useState } from 'react'

// Per-customer cart storage for react-use-cart.
// - a logged-in customer's cart lives under its own localStorage key, so logging out and back in
//   (even from another account in the same browser) brings back the right cart
// - the guest cart keeps the old key ("react-use-cart"); when a guest logs in, the items they put in
//   the cart before logging in are merged into their own cart
const GUEST_KEY = 'react-use-cart'

export const cartKeyFor = (owner) => (owner ? `${GUEST_KEY}:user:${owner}` : GUEST_KEY)

const parse = (raw) => {
  try {
    return raw ? JSON.parse(raw) : null
  } catch (e) {
    return null
  }
}

// the library does not recalculate totals when it loads a saved cart, so do it here
const withItems = (base, items) => {
  const fixed = items.map((item) => ({
    ...item,
    quantity: Number(item.quantity) || 1,
    itemTotal: (Number(item.price) || 0) * (Number(item.quantity) || 1),
  }))
  return {
    ...base,
    items: fixed,
    isEmpty: fixed.length === 0,
    totalItems: fixed.reduce((sum, i) => sum + i.quantity, 0),
    totalUniqueItems: fixed.length,
    cartTotal: fixed.reduce((sum, i) => sum + i.itemTotal, 0),
  }
}

const readInitial = (owner, initialValue) => {
  if (typeof window === 'undefined') return initialValue
  try {
    const key = cartKeyFor(owner)
    const own = window.localStorage.getItem(key)

    if (owner) {
      // first load after login: fold the guest cart into this customer's cart, then clear the guest one
      const guest = parse(window.localStorage.getItem(GUEST_KEY))
      if (guest?.items?.length) {
        const base = parse(own) || parse(initialValue) || {}
        const merged = [...(base.items || [])]
        for (const item of guest.items) {
          const same = merged.find((m) => m.id === item.id)
          if (same) same.quantity = (Number(same.quantity) || 1) + (Number(item.quantity) || 1)
          else merged.push({ ...item })
        }
        window.localStorage.removeItem(GUEST_KEY)
        return JSON.stringify(withItems(base, merged))
      }
    }
    return own || initialValue
  } catch (e) {
    return initialValue
  }
}

// react-use-cart's `storage` prop: same contract as its own useLocalStorage, with our key
export const useOwnerCartStorage = (owner, _libraryKey, initialValue) => {
  const [stored, setStored] = useState(() => readInitial(owner, initialValue))

  const setValue = (value) => {
    try {
      const next = value instanceof Function ? value(stored) : value
      setStored(next)
      window.localStorage.setItem(cartKeyFor(owner), next)
    } catch (e) {
      console.log(e)
    }
  }

  return [stored, setValue]
}
