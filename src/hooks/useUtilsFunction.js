import { formatThai } from '@lib/thaiTime'
import { useSetting } from '@context/SettingContext'
//import { useLanguage } from "../context/LanguageContext";

const useUtilsFunction = () => {
  // same language on the server and in the browser (a js-cookie read is empty during SSR -> hydration mismatch)
  const lang = useSetting()?.lang

  //for date and time format
  const showTimeFormat = (data, timeFormat) => {
    return formatThai(data, timeFormat)
  }

  const showDateFormat = (data) => {
    return formatThai(data, 'DD MMM, YYYY, h:mm A')
  }

  const showDateTimeFormat = (data, date, time) => {
    return formatThai(data, `${date} ${time}`)
  }

  //for formatting number

  const getNumber = (value = 0) => {
    return Number(parseFloat(value || 0).toFixed(2))
  }

  const getNumberTwo = (value = 0) => {
    return parseFloat(value || 0).toFixed(2)
  }

  //for translation
  const showingTranslateValue = (data) => {
    // console.log("LANG:", lang);
    if (!data) return ''

    const langKey = lang || 'en'

    return data?.[langKey] || data?.en || data?.th || ''
  }

  const showingImage = (data) => {
    return data !== undefined && data
  }

  const showingUrl = (data) => {
    return data !== undefined ? data : '!#'
  }

  return {
    lang,
    getNumber,
    getNumberTwo,
    showTimeFormat,
    showDateFormat,
    showingImage,
    showingUrl,
    showDateTimeFormat,
    showingTranslateValue,
  }
}

export default useUtilsFunction
