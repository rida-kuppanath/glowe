import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { adminLogin } from '../../services/adminService'
import { setAdminCredentials } from '../../redux/adminAuthSlice'

function AdminLogin() {

const dispatch = useDispatch()
const navigate = useNavigate()

const [email, setEmail] = useState('')
const [password, setPassword] = useState('')
const [error, setError] = useState('')
const [isLoading, setIsLoading] = useState(false)

const handleSubmit = async (e) => {
  e.preventDefault()

  try {
    setIsLoading(true)
    setError('')

    const admin = await adminLogin(email, password)

    dispatch(setAdminCredentials(admin))

    navigate('/admin/dashboard')
  } catch (error) {
    setError(error.message)
  } finally {
    setIsLoading(false)
  }
}

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8F5F0] px-4">

      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-sm">

        <h1 className="text-2xl font-semibold text-[#292725] text-center">
          GLOWÉ Admin
        </h1>

        <p className="mt-2 text-center text-sm text-[#8A7565]">
          Sign in to manage your store
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">

          <div>
            <label className="mb-2 block text-sm font-medium">
              Email
            </label>

            <input
              type="email"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              placeholder="Enter admin email"
              className="w-full rounded-lg border border-[#E8DFD5] px-4 py-3 outline-none focus:border-[#8A7565]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full rounded-lg border border-[#E8DFD5] px-4 py-3 outline-none focus:border-[#8A7565]"
            />
          </div>
          {error && (
            <p className="text-sm text-red-600">{error}</p>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full rounded-lg bg-[#292725] py-3 text-white transition hover:bg-[#8A7565]"
          >
            {isLoading ? "Signing in ...":"Sign In"}
          </button>

        </form>

      </div>
    </div>
  )
}

export default AdminLogin





