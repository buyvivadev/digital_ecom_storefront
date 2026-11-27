'use client'

import { useEffect, useRef, useState } from 'react'
import { PDFDownloadLink } from '@react-pdf/renderer'
import { Check, Download, Loader2 } from 'lucide-react'

import { useSetting } from '@context/SettingContext'

// Download button that always says what it is doing, so it never looks frozen:
//   preparing the file  ->  ready  ->  (click) downloading...  ->  downloaded  ->  ready again
const PdfDownloadButton = ({ document, fileName, className = '' }) => {
  const { lang } = useSetting()
  const th = lang !== 'en'
  const [phase, setPhase] = useState('idle') // idle | downloading | done
  const timers = useRef([])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const t = th
    ? { preparing: 'กำลังเตรียมไฟล์...', ready: 'ดาวน์โหลด PDF', downloading: 'กำลังดาวน์โหลด...', done: 'ดาวน์โหลดแล้ว' }
    : { preparing: 'Preparing file...', ready: 'Download PDF', downloading: 'Downloading...', done: 'Downloaded' }

  const onClick = () => {
    setPhase('downloading')
    timers.current.push(setTimeout(() => setPhase('done'), 2200))
    timers.current.push(setTimeout(() => setPhase('idle'), 5200))
  }

  return (
    <PDFDownloadLink document={document} fileName={fileName} onClick={onClick}>
      {({ loading }) => {
        const busy = loading || phase === 'downloading'
        return (
          <span
            aria-live="polite"
            aria-busy={busy}
            className={`inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl px-6 text-sm font-medium transition-colors duration-200 sm:w-auto ${
              loading ? 'pointer-events-none cursor-wait opacity-70' : 'cursor-pointer'
            } ${className}`}
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                {t.preparing}
              </>
            ) : phase === 'downloading' ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                {t.downloading}
              </>
            ) : phase === 'done' ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                {t.done}
              </>
            ) : (
              <>
                {t.ready}
                <Download className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </span>
        )
      }}
    </PDFDownloadLink>
  )
}

export default PdfDownloadButton
