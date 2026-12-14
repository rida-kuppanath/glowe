import { Link } from 'react-router-dom'

function AdminDashboard() {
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