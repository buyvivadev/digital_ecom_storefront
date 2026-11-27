// Show every date/time in Thailand time (Asia/Bangkok), no matter the browser's or the server's
// timezone. Only for DISPLAY: compare/count down with the original Date values, never with these strings.
import dayjs from 'dayjs'
import utc from 'dayjs/plugin/utc'
import timezone from 'dayjs/plugin/timezone'

dayjs.extend(utc)
dayjs.extend(timezone)

export const TH_TZ = 'Asia/Bangkok'

// dayjs(value).tz(...) keeps the instant and only changes how it is shown.
// (dayjs.tz(value, TH_TZ) would instead re-interpret the digits and shift the instant — don't use it.)
export const formatThai = (value, format = 'DD/MM/YYYY') => {
  if (value === null || value === undefined || value === '') return ''
  const date = dayjs(value)
  return date.isValid() ? date.tz(TH_TZ).format(format) : ''
}

export default formatThai
