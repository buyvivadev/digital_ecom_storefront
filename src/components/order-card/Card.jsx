import React from 'react'

// One figure of the dashboard strip: label, big number, small icon (no boxes, the parent draws the lines)
const Card = ({ title, Icon, quantity }) => {
  return (
    <div className="flex h-full flex-col justify-between gap-8 px-3 py-6 sm:px-7 sm:py-7">
      <p className="text-sm leading-6 text-gray-400">{title}</p>
      <div className="flex items-end justify-between gap-3">
        <p className="text-4xl font-semibold leading-none tracking-tight tabular-nums text-white sm:text-5xl">
          {quantity ?? 0}
        </p>
        <span
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 text-xl text-[#8BBB92]"
          aria-hidden="true"
        >
          <Icon />
        </span>
      </div>
    </div>
  )
}

export default Card
