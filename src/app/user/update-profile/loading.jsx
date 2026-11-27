import { FormSkeleton, HeaderSkeleton } from '@components/user-dashboard/AccountSkeleton'

export default function Loading() {
  return (
    <div>
      <HeaderSkeleton />
      <FormSkeleton photo sections={1} fields={3} />
    </div>
  )
}
