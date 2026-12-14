import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { adminLogout } from '../../redux/adminAuthSlice'

function AdminHeader() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const admin = useSelector(
    (state) => state.adminAuth.admin
  )

  const handleLogout = () => {
    dispatch(adminLogout())
    navigate('/admin/login')
  }

  return (
    <header className="flex items-center justify-between border-b border-[#E8DFD5] bg-white px-8 py-5">

      <div>
        <h2 className="text-xl font-semibold text-[#292725]">
          Admin Dashboard
        </h2>
        <p className="mt-1 text-sm text-[#8A7565]">
          Manage your GLOWÉ store
        </p>
      </div>

      <div className="flex items-center gap-5">

        <span className="text-sm font-medium text-[#292725]">
          {admin?.name || 'Admin'}
        </span>

        <button
          onClick={handleLogout}
          className="rounded-lg bg-[#292725] px-4 py-2 text-sm text-white transition hover:bg-[#8A7565]"
        >
          Logout
        </button>

      </div>

    </header>
  )
}

export default AdminHeader