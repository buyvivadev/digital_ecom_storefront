import { FormSkeleton, HeaderSkeleton } from '@components/user-dashboard/AccountSkeleton'

export default function Loading() {
  return (
    <div>
      <HeaderSkeleton />
      <FormSkeleton sections={1} fields={7} />
    </div>
  )
}
