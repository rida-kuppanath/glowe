
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

function Profile() {
  const user = useSelector((state) => state.auth.user)

  if (!user) {
    return (
      <main className="min-h-screen px-6 py-16 text-center">
        <h1 className="text-2xl font-semibold">Please log in</h1>
        <Link to="/login" className="mt-4 inline-block underline">
          Go to Login
        </Link>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[#F8F5F0] px-6 py-16">
      <div className="mx-auto max-w-2xl rounded-lg bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-semibold">My Profile</h1>
        <p className="mt-2 text-[#8A7565]">
          View your personal information.
        </p>

        <div className="mt-8 space-y-5">
          <div>
            <p className="text-sm text-[#8A7565]">Full Name</p>
            <p className="mt-1 font-medium">{user.name}</p>
          </div>

          <div>
            <p className="text-sm text-[#8A7565]">Email Address</p>
            <p className="mt-1 font-medium">{user.email}</p>
          </div>

          <div>
            <p className="text-sm text-[#8A7565]">Phone Number</p>
            <p className="mt-1 font-medium">
              {user.phone || 'Not provided'}
            </p>
          </div>

          <div>
            <p className="text-sm text-[#8A7565]">Address</p>
            <p className="mt-1 font-medium">
              {user.address
                ? `${user.address.street || ''}, ${user.address.city || ''}, ${user.address.state || ''}, ${user.address.postalCode || ''}`
                : 'Not provided'}
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Profile
