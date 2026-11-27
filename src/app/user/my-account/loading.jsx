import { Bar, HeaderSkeleton } from '@components/user-dashboard/AccountSkeleton'

export default function Loading() {
  return (
    <div>
      <HeaderSkeleton />
      <div className="divide-y divide-white/10 border-y border-white/10">
        <div className="grid gap-4 py-8 md:grid-cols-[200px_minmax(0,1fr)] md:gap-10">
          <Bar width={90} height={16} />
          <div className="flex items-center gap-5">
            <Bar width={80} height={80} circle />
            <div>
              <Bar width={180} height={22} />
              <Bar width={220} height={14} />
            </div>
          </div>
        </div>
        <div className="grid gap-4 py-8 md:grid-cols-[200px_minmax(0,1fr)] md:gap-10">
          <Bar width={110} height={16} />
          <div>
            <Bar width={160} height={20} />
            <Bar width="70%" height={14} />
            <Bar width="60%" height={14} />
            <Bar width="50%" height={14} />
          </div>
        </div>
      </div>
    </div>
  )
}
