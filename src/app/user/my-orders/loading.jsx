import { HeaderSkeleton, OrdersSkeleton } from '@components/user-dashboard/AccountSkeleton'

export default function Loading() {
  return (
    <div>
      <HeaderSkeleton />
      <OrdersSkeleton rows={6} />
    </div>
  )
}
