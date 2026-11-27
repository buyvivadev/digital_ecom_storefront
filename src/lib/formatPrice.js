// Display-only money formatter (Thai style): 140 -> "฿140", 1400 -> "฿1,400", 140000 -> "฿140,000".
// Decimals are hidden for whole amounts; a real fraction (e.g. a % coupon) is kept as 2 decimals
// ("฿1,234.50") so the shown amount never differs from what the customer actually pays.
// Never use the returned string in calculations or send it to the API.

const CURRENCY_SYMBOLS = {
  THB: '฿',
}

export const formatPrice = (value, currency) => {
  const num = Number(value)
  const amount = Number.isFinite(num) ? Math.round(num * 100) / 100 : 0
  const symbol = CURRENCY_SYMBOLS[currency] || currency || '฿'
  const hasFraction = !Number.isInteger(amount)

  const digits = Math.abs(amount).toLocaleString('en-US', {
    minimumFractionDigits: hasFraction ? 2 : 0,
    maximumFractionDigits: hasFraction ? 2 : 0,
  })

  return `${amount < 0 ? '-' : ''}${symbol}${digits}`
}

export default formatPrice
