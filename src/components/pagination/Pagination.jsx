import React, { useEffect, useState } from 'react'
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi'
import { useSetting } from '@context/SettingContext'

const ease = 'ease-[cubic-bezier(0.22,1,0.36,1)]'

// prev / next: quiet text arrows
export const NavigationButton = ({ onClick, disabled, directionIcon }) => {
  const ariaLabel = directionIcon === 'prev' ? 'Previous' : 'Next'

  const Icon = directionIcon === 'prev' ? FiArrowLeft : FiArrowRight

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-lg text-gray-400 transition-colors duration-200 ${ease} hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8BBB92] disabled:pointer-events-none disabled:opacity-30`}
    >
      <Icon aria-hidden="true" />
    </button>
  )
}

// numbered pill: active = green fill
export const PageButton = function PageButton({ page, isActive, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={isActive ? 'page' : undefined}
      className={`inline-flex h-9 min-w-9 cursor-pointer items-center justify-center rounded-full px-3 text-sm tabular-nums transition-[background-color,color,transform] duration-200 ${ease} active:translate-y-px focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8BBB92] ${
        isActive
          ? 'bg-[#2A835F] font-semibold text-white'
          : 'text-gray-400 hover:bg-white/[0.06] hover:text-white'
      }`}
    >
      {page}
    </button>
  )
}

export const EmptyPageButton = () => (
  <span className="inline-flex h-9 min-w-6 items-center justify-center text-sm text-gray-600">
    ...
  </span>
)

const Pagination = React.forwardRef(function Pagination(props, ref) {
  const { totalResults, resultsPerPage = 10, label, onChange, ...other } = props
  const [pages, setPages] = useState([])
  const [activePage, setActivePage] = useState(1)

  const TOTAL_PAGES = Math.ceil(totalResults / resultsPerPage)
  const FIRST_PAGE = 1
  const LAST_PAGE = TOTAL_PAGES
  const MAX_VISIBLE_PAGES = 7

  const { lang } = useSetting()

  const text = {
    en: { showing: 'Showing', of: 'of' },
    th: { showing: 'แสดง', of: 'จาก' },
  }[lang] || { showing: 'Showing', of: 'of' }

  function handlePreviousClick() {
    setActivePage(activePage - 1)
  }

  function handleNextClick() {
    setActivePage(activePage + 1)
  }

  useEffect(() => {
    // [1], 2, 3, 4, 5, ..., 12 case #1
    // 1, [2], 3, 4, 5, ..., 12
    // 1, 2, [3], 4, 5, ..., 12
    // 1, 2, 3, [4], 5, ..., 12
    // 1, ..., 4, [5], 6, ..., 12 case #2
    // 1, ..., 5, [6], 7, ..., 12
    // 1, ..., 6, [7], 8, ..., 12
    // 1, ..., 7, [8], 9, ..., 12
    // 1, ..., 8, [9], 10, 11, 12 case #3
    // 1, ..., 8, 9, [10], 11, 12
    // 1, ..., 8, 9, 10, [11], 12
    // 1, ..., 8, 9, 10, 11, [12]
    // [1], 2, 3, 4, 5, ..., 8
    // always show first and last
    // max of 7 pages shown (incl. [...])
    if (TOTAL_PAGES <= MAX_VISIBLE_PAGES) {
      setPages(Array.from({ length: TOTAL_PAGES }).map((_, i) => i + 1))
    } else if (activePage < 5) {
      // #1 active page < 5 -> show first 5
      setPages([1, 2, 3, 4, 5, '...', TOTAL_PAGES])
    } else if (activePage >= 5 && activePage < TOTAL_PAGES - 3) {
      // #2 active page >= 5 && < TOTAL_PAGES - 3
      setPages([1, '...', activePage - 1, activePage, activePage + 1, '...', TOTAL_PAGES])
    } else {
      // #3 active page >= TOTAL_PAGES - 3 -> show last
      setPages([
        1,
        '...',
        TOTAL_PAGES - 4,
        TOTAL_PAGES - 3,
        TOTAL_PAGES - 2,
        TOTAL_PAGES - 1,
        TOTAL_PAGES,
      ])
    }
  }, [activePage, TOTAL_PAGES])

  useEffect(() => {
    onChange(activePage)
  }, [activePage])

  return (
    <div className="mt-8 border-t border-white/10 pt-6">
      <div
        className="flex flex-col gap-4 text-sm sm:flex-row sm:items-center sm:justify-between"
        ref={ref}
        {...other}
      >
        {/*
         * This (label) should probably be an option, and not the default
         */}
        <span className="leading-6 tabular-nums text-gray-400">
          {text.showing} {activePage * resultsPerPage - resultsPerPage + 1}-
          {Math.min(activePage * resultsPerPage, totalResults)} {text.of} {totalResults}
        </span>

        <nav aria-label={label}>
          <ul className="inline-flex flex-wrap items-center gap-1">
            <li>
              <NavigationButton
                directionIcon="prev"
                disabled={activePage === FIRST_PAGE}
                onClick={handlePreviousClick}
              />
            </li>
            {pages.map((p, i) => (
              <li key={p.toString() + i}>
                {p === '...' ? (
                  <EmptyPageButton />
                ) : (
                  <PageButton
                    page={p}
                    isActive={p === activePage}
                    onClick={() => setActivePage(+p)}
                  />
                )}
              </li>
            ))}
            <li>
              <NavigationButton
                directionIcon="next"
                disabled={activePage === LAST_PAGE}
                onClick={handleNextClick}
              />
            </li>
          </ul>
        </nav>
      </div>
    </div>
  )
})

export default Pagination
