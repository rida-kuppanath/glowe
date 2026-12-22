import { NavLink } from 'react-router-dom'
import AdminHeader from '../components/admin/AdminHeader'

function AdminLayout({ children }) {
  const menuItems = [
    { name: 'Dashboard', path: '/admin/dashboard' },
    { name: 'Products', path: '/admin/products' },
    { name: 'Users', path: '/admin/users' },
    { name: 'Orders', path: '/admin/orders' },
    { name: 'My Profile', path: '/admin/profile' },
  ]

  return (
    <div className="min-h-screen bg-[#F8F5F0]">


      <aside className="fixed left-0 top-0 h-screen w-64 bg-[#292725] p-6 text-white">

        <h1 className="text-2xl font-semibold tracking-[0.2em]">
          GLOWÉ
        </h1>

        <p className="mt-2 text-xs tracking-[0.2em] text-[#C6B5A9]">
          ADMIN PANEL
        </p>

        <nav className="mt-12 space-y-3">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/admin/dashboard'}
              className={({ isActive }) =>
                `block rounded-lg px-4 py-3 text-sm transition ${
                  isActive
                    ? 'bg-[#8A7565] text-white'
                    : 'text-gray-300 hover:bg-white/10'
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

      </aside>

        <main className="ml-64 min-h-screen">

        <AdminHeader />

        <div className="p-8">
            {children}
        </div>

        </main>

    </div>
  )
}

export default AdminLayout