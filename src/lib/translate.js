export function showingTranslateValue(data, lang = 'en') {
  if (!data) return ''
  if (typeof data === 'string') return data
  return data?.[lang] || data?.en || data?.th || ''
}
