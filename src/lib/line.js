// Build the LINE add-friend link (opens the QR code / add-friend page) from the LINE ID set in admin.
// Accepts "@saledee", "saledee" or a full https://line.me/... link.
export const DEFAULT_LINE_ID = '@saledee'

export const getLineInfo = (lineId) => {
  const raw = String(lineId || '').trim() || DEFAULT_LINE_ID

  if (/^https?:\/\//i.test(raw)) {
    const id = raw.split('/').filter(Boolean).pop() || raw
    return { id: decodeURIComponent(id), url: raw }
  }

  const id = raw.startsWith('@') ? raw : `@${raw}`
  return { id, url: `https://line.me/R/ti/p/${encodeURIComponent(id).replace('%40', '@')}` }
}
