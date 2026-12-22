
import { useState } from 'react'
import { useSelector ,useDispatch} from 'react-redux'
import { Link } from 'react-router-dom'
import { useMutation } from '@tanstack/react-query'
import { updateProfile } from '../services/authService'
import { setCredentials } from '../redux/authSlice'

function Profile() {
  const user = useSelector((state) => state.auth.user)

const dispatch=useDispatch()

  const [showModal, setShowModal] = useState(false)

  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: {
      street: user?.address?.street || '',
      city: user?.address?.city || '',
      state: user?.address?.state || '',
      postalCode: user?.address?.postalCode || '',
    },
  })

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData({
      ...formData,
      [name]: value,
    })
  }

const updateMutation = useMutation({
  mutationFn: (updatedData) =>
    updateProfile(user.id, updatedData),

  onSuccess: (updatedUser) => {
    const { password, ...safeUser } = updatedUser

    dispatch(setCredentials(safeUser))

    localStorage.setItem(
      'user',
      JSON.stringify(safeUser)
    )

    setShowModal(false)
  },
})

const handleSave = () => {
  updateMutation.mutate(formData)
}


  const handleAddressChange = (e) => {
    const { name, value } = e.target

    setFormData({
      ...formData,
      address: {
        ...formData.address,
        [name]: value,
      },
    })
  }

  const handleEdit = () => {
    setFormData({
      name: user.name || '',
      email: user.email || '',
      phone: user.phone || '',
      address: {
        street: user.address?.street || '',
        city: user.address?.city || '',
        state: user.address?.state || '',
        postalCode: user.address?.postalCode || '',
      },
    })

    setShowModal(true)
  }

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

      <div className="mx-auto max-w-5xl rounded-2xl border border-[#E8DFD5] bg-white p-8">

        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">
            Account Information
          </h2>

          <button
            onClick={handleEdit}
            className="rounded-xl bg-[#292725] px-6 py-3 text-white hover:bg-[#8A7565]"
          >
            Edit Profile
          </button>
        </div>

        <div className="mt-10 space-y-7">

          <div>
            <p className="text-[#8A7565]">Full Name</p>
            <p className="mt-1 text-lg font-medium">{user.name}</p>
          </div>

          <div>
            <p className="text-[#8A7565]">Email</p>
            <p className="mt-1 text-lg font-medium">{user.email}</p>
          </div>

          <div>
            <p className="text-[#8A7565]">Phone Number</p>
            <p className="mt-1 text-lg font-medium">
              {user.phone || 'Not provided'}
            </p>
          </div>

          <div>
            <p className="text-[#8A7565]">Address</p>
            <p className="mt-1 text-lg font-medium">
              {user.address
                ? `${user.address.street || ''}, ${user.address.city || ''}, ${user.address.state || ''}, ${user.address.postalCode || ''}`
                : 'Not provided'}
            </p>
          </div>

        </div>
      </div>



      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">

          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-8 shadow-xl">

            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-semibold">
                Edit Profile
              </h2>

              <button
                onClick={() => setShowModal(false)}
                className="text-2xl text-gray-500 hover:text-black"
              >
                &times;
              </button>
            </div>

            <div className="space-y-4">

              <div>
                <label className="text-sm text-[#8A7565]">
                  Full Name
                </label>
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-lg border p-3 outline-none focus:border-[#8A7565]"
                />
              </div>

              <div>
                <label className="text-sm text-[#8A7565]">
                  Email
                </label>
                <input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-lg border p-3 outline-none focus:border-[#8A7565]"
                />
              </div>

              <div>
                <label className="text-sm text-[#8A7565]">
                  Phone Number
                </label>
                <input
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-lg border p-3 outline-none focus:border-[#8A7565]"
                />
              </div>

              <h3 className="font-semibold">Address</h3>

              <input
                name="street"
                placeholder="Street"
                value={formData.address.street}
                onChange={handleAddressChange}
                className="w-full rounded-lg border p-3"
              />

              <input
                name="city"
                placeholder="City"
                value={formData.address.city}
                onChange={handleAddressChange}
                className="w-full rounded-lg border p-3"
              />

              <input
                name="state"
                placeholder="State"
                value={formData.address.state}
                onChange={handleAddressChange}
                className="w-full rounded-lg border p-3"
              />

              <input
                name="postalCode"
                placeholder="Postal Code"
                value={formData.address.postalCode}
                onChange={handleAddressChange}
                className="w-full rounded-lg border p-3"
              />

            </div>

            <div className="mt-7 flex justify-end gap-3">

              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg border px-5 py-2"
              >
                Cancel
              </button>

            <button
              onClick={handleSave}
              disabled={updateMutation.isPending}
              className="rounded-lg bg-[#292725] px-5 py-2 text-white disabled:opacity-50"
            >
              {updateMutation.isPending
                ? 'Saving...'
                : 'Save Changes'}
            </button>

              {updateMutation.isError && (
                <p className="mt-3 text-sm text-red-600">
                  {updateMutation.error.message ||
                    'Failed to update profile'}
                </p>
              )}
            </div>

          </div>
        </div>
      )}

    </main>
  )
}

export default Profile
