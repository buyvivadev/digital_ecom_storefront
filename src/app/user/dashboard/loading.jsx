import { HeaderSkeleton, OrdersSkeleton, StatsSkeleton } from '@components/user-dashboard/AccountSkeleton'

export default function Loading() {
  return (
    <div>
      <HeaderSkeleton />
      <StatsSkeleton />
      <OrdersSkeleton />
    </div>
  )
}
