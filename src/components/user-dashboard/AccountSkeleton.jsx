import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'

// Dark skeleton pieces that mirror the new account layouts (hairline rows, no boxes)
const base = '#14141f'
const highlight = '#232334'

export const Bar = ({ width = '100%', height = 16, circle, className }) => (
  <Skeleton
    width={width}
    height={height}
    circle={circle}
    className={className}
    baseColor={base}
    highlightColor={highlight}
  />
)

export const HeaderSkeleton = () => (
  <div className="mb-8">
    <Bar width={200} height={36} />
    <div className="mt-3 h-0.5 w-10 bg-white/10" />
  </div>
)

// stat strip (dashboard)
export const StatsSkeleton = () => (
  <div className="mb-14 grid grid-cols-2 border-y border-white/10 xl:grid-cols-4">
    {[0, 1, 2, 3].map((i) => (
      <div key={i} className="flex flex-col gap-8 px-3 py-6 sm:px-7 sm:py-7">
        <Bar width={110} height={14} />
        <div className="flex items-end justify-between">
          <Bar width={64} height={40} />
          <Bar width={40} height={40} circle />
        </div>
      </div>
    ))}
  </div>
)

// order rows
export const OrdersSkeleton = ({ rows = 5 }) => (
  <div className="divide-y divide-white/10 border-y border-white/10">
    {Array.from({ length: rows }).map((_, i) => (
      <div key={i} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-6 gap-y-4 py-6">
        <div>
          <Bar width={60} height={12} />
          <Bar width={140} height={26} />
          <Bar width={110} height={14} />
        </div>
        <div className="flex flex-col items-end gap-2">
          <Bar width={90} height={26} />
          <Bar width={100} height={40} className="rounded-xl" />
        </div>
        <div className="col-span-2 grid grid-cols-2 gap-x-6 gap-y-2 md:col-span-1 md:grid-cols-4">
          {[0, 1, 2, 3].map((j) => (
            <Bar key={j} height={32} />
          ))}
        </div>
      </div>
    ))}
  </div>
)

// "label | fields" form rows
// photo: adds the avatar section the profile page has; stacked: one narrow column (password page)
export const FormSkeleton = ({ sections = 1, fields = 4, photo = false, stacked = false }) => (
  <div>
    <div className="divide-y divide-white/10 border-y border-white/10">
      {photo && (
        <div className="grid gap-5 py-8 md:grid-cols-[200px_minmax(0,1fr)] md:gap-10">
          <Bar width={90} height={16} />
          <Bar width={96} height={96} circle />
        </div>
      )}
      {Array.from({ length: sections }).map((_, i) => (
        <div key={i} className="grid gap-5 py-8 md:grid-cols-[200px_minmax(0,1fr)] md:gap-10">
          <Bar width={110} height={16} />
          <div className={stacked ? 'grid max-w-xl gap-6' : 'grid gap-6 sm:grid-cols-2'}>
            {Array.from({ length: fields }).map((_, j) => (
              <div key={j}>
                <Bar width={90} height={14} />
                <Bar height={48} className="mt-2 rounded-xl" />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
    <div className="flex items-center justify-between pt-6">
      <Bar width={60} height={16} />
      <Bar width={140} height={48} className="rounded-xl" />
    </div>
  </div>
)
