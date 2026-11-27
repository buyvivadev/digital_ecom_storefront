// internal import
import Sidebar from '@components/user-dashboard/Sidebar'
import { getUserServerSession } from '@lib/auth-server'

export async function generateMetadata() {
  // You can fetch user info or page data here to make metadata dynamic
  const user = await getUserServerSession() // Your own function to fetch user details
  return {
    title: `${user?.name || 'User'} - Dashboard`,
    description: `Welcome back ${user?.name || 'User'}!`,
  }
}

export default async function DashboardLayout({ children }) {
  return (
    <div className="mx-auto max-w-screen-2xl px-4 py-8 sm:px-10 lg:py-12">
      <Sidebar />
      <div className="min-w-0 pt-8 lg:pt-10">{children}</div>
    </div>
  )
}
