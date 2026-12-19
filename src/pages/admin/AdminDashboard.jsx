import { useQuery } from '@tanstack/react-query'
import { getDashboardStats } from '../../services/adminDashboardService'
import { Link } from 'react-router-dom'

function AdminDashboard() {

  const {
  data: stats,
  isLoading,
  isError,
} = useQuery({
  queryKey: ['adminDashboardStats'],
  queryFn: getDashboardStats,
})

  const sections = [
    {
      title: 'Products',
      description: 'Manage your skincare products and inventory.',
      path: '/admin/products',
    },
    {
      title: 'Users',
      description: 'View and manage customer accounts.',
      path: '/admin/users',
    },
    {
      title: 'Orders',
      description: 'Track and manage customer orders.',
      path: '/admin/orders',
    },
  ]

if (isLoading) return <p>Loading dashboard...</p>

if (isError) return <p>Failed to load dashboard statistics.</p>


  return (
    <div>
      <div>
        <h1 className="text-2xl font-semibold text-[#292725]">
          Welcome to GLOWÉ
        </h1>

        <p className="mt-2 text-sm text-[#8A7565]">
          Manage your store from one place.
        </p>
      </div>

<div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

  <div className="rounded-xl border border-[#E8DFD5] bg-white p-5">
    <p className="text-sm text-[#8A7565]">Total Products</p>
    <h2 className="mt-2 text-2xl font-semibold text-[#292725]">
      {stats.totalProducts}
    </h2>
  </div>

  <div className="rounded-xl border border-[#E8DFD5] bg-white p-5">
    <p className="text-sm text-[#8A7565]">Total Users</p>
    <h2 className="mt-2 text-2xl font-semibold text-[#292725]">
      {stats.totalUsers}
    </h2>
  </div>

  <div className="rounded-xl border border-[#E8DFD5] bg-white p-5">
    <p className="text-sm text-[#8A7565]">Total Orders</p>
    <h2 className="mt-2 text-2xl font-semibold text-[#292725]">
      {stats.totalOrders}
    </h2>
  </div>

  <div className="rounded-xl border border-[#E8DFD5] bg-white p-5">
    <p className="text-sm text-[#8A7565]">Total Revenue</p>
    <h2 className="mt-2 text-2xl font-semibold text-[#292725]">
      ₹{stats.totalRevenue.toLocaleString('en-IN')}
    </h2>
  </div>

</div>

      <div className="mt-8 grid gap-6 md:grid-cols-3">       
        {sections.map((section) => (
          <Link
            key={section.path}
            to={section.path}
            className="rounded-xl border border-[#E8DFD5] bg-white p-6 transition hover:-translate-y-1 hover:shadow-md"
          >
            <h2 className="text-lg font-semibold text-[#292725]">
              {section.title}
            </h2>

            <p className="mt-2 text-sm text-[#8A7565]">
              {section.description}
            </p>

            <p className="mt-5 text-sm font-medium text-[#8A7565]">
              Manage {section.title} →
            </p>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default AdminDashboard