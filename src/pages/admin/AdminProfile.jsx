
import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { setAdminCredentials } from '../../redux/adminAuthSlice'
import { useMutation } from '@tanstack/react-query'
import {
  updateAdminProfile,
  changeAdminPassword,
} from '../../services/adminService'

function AdminProfile() {


  const dispatch = useDispatch()

  const admin = useSelector(
    (state) => state.adminAuth.admin
  )

 
  const [isEditing, setIsEditing] = useState(false)

  const [profileData, setProfileData] = useState({
    name: admin?.name || '',
    email: admin?.email || '',
  })


  const [formData, setFormData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })

  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [showPasswordForm, setShowPasswordForm] = useState(false)

 
  const updateMutation = useMutation({
    mutationFn: (updatedData) =>
      updateAdminProfile(admin.id, updatedData),

    onSuccess: (updatedAdmin) => {
      dispatch(setAdminCredentials(updatedAdmin))
      setProfileData({
        name: updatedAdmin.name,
        email: updatedAdmin.email,
      })
      setIsEditing(false)
    },
  })


  const passwordMutation = useMutation({
    mutationFn: changeAdminPassword,

    onSuccess: (updatedAdmin) => {
      dispatch(setAdminCredentials(updatedAdmin))

      setMessage('Password updated successfully!')
      setError('')

      setFormData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      })
      setShowPasswordForm(false)
    },

    onError: (err) => {
      setError(err.message)
      setMessage('')
    },
  })

  return (
    <div className="p-6">

      <h1 className="text-3xl font-semibold text-[#292522]">
        Admin Profile
      </h1>

      <p className="mt-2 text-[#8A7565]">
        Manage your administrator account.
      </p>

  
      <div className="mt-6 bg-white border border-[#E8DFD5] rounded-xl p-6">

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-semibold text-[#292522]">
            Account Information
          </h2>

          {!isEditing && (
            <button
              onClick={() => setIsEditing(true)}
              className="bg-[#292725] text-white px-4 py-2 rounded-lg hover:bg-[#8A7565]"
            >
              Edit Profile
            </button>
          )}
        </div>

        {isEditing ? (
          <form
            onSubmit={(e) => {
              e.preventDefault()
              updateMutation.mutate(profileData)
            }}
            className="space-y-4"
          >

            <div>
              <label className="block text-sm text-[#8A7565] mb-2">
                Name
              </label>

              <input
                type="text"
                value={profileData.name}
                onChange={(e) =>
                  setProfileData({
                    ...profileData,
                    name: e.target.value,
                  })
                }
                required
                className="w-full border border-[#E8DFD5] rounded-lg p-3"
              />
            </div>

            <div>
              <label className="block text-sm text-[#8A7565] mb-2">
                Email
              </label>

              <input
                type="email"
                value={profileData.email}
                onChange={(e) =>
                  setProfileData({
                    ...profileData,
                    email: e.target.value,
                  })
                }
                required
                className="w-full border border-[#E8DFD5] rounded-lg p-3"
              />
            </div>

            {updateMutation.isError && (
              <p className="text-red-600 text-sm">
                {updateMutation.error.message}
              </p>
            )}

            <div className="flex gap-3">

              <button
                type="submit"
                disabled={updateMutation.isPending}
                className="bg-[#292725] text-white px-5 py-2 rounded-lg hover:bg-[#8A7565] disabled:opacity-50"
              >
                {updateMutation.isPending
                  ? 'Saving...'
                  : 'Save Changes'}
              </button>

              <button
                type="button"
                onClick={() => {
                  setProfileData({
                    name: admin?.name || '',
                    email: admin?.email || '',
                  })
                  setIsEditing(false)
                }}
                className="border border-[#E8DFD5] px-5 py-2 rounded-lg"
              >
                Cancel
              </button>

            </div>
          </form>
        ) : (
          <div className="space-y-4">

            <div>
              <p className="text-sm text-[#8A7565]">
                Admin Name
              </p>
              <p className="font-medium text-[#292522]">
                {admin?.name}
              </p>
            </div>

            <div>
              <p className="text-sm text-[#8A7565]">
                Email
              </p>
              <p className="font-medium text-[#292522]">
                {admin?.email}
              </p>
            </div>

          </div>
        )}

      </div>




<div className="mt-6 bg-white border border-[#E8DFD5] rounded-xl p-6">

  <div className="flex justify-between items-center">
    <div>
      <h2 className="text-lg font-semibold text-[#292522]">
        Password & Security
      </h2>
      <p className="text-sm text-[#8A7565] mt-1">
        Keep your administrator account secure.
      </p>
    </div>

    <button
      onClick={() => {
        setShowPasswordForm(true)
        setError('')
        setMessage('')
      }}
      className="bg-[#292725] text-white px-4 py-2 rounded-lg hover:bg-[#8A7565]"
    >
      Change Password
    </button>
  </div>

</div>


{showPasswordForm && (
  <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">

    <div className="bg-white rounded-xl w-full max-w-lg p-6">

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-[#292522]">
          Change Password
        </h2>

        <button
          onClick={() => setShowPasswordForm(false)}
          className="text-gray-500 hover:text-black text-xl"
        >
          ✕
        </button>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault()

          if (formData.newPassword !== formData.confirmPassword) {
            setError('New passwords do not match')
            setMessage('')
            return
          }

          if (formData.currentPassword === formData.newPassword) {
            setError('New password must be different')
            setMessage('')
            return
          }

          setError('')
          setMessage('')

          passwordMutation.mutate({
            id: admin.id,
            currentPassword: formData.currentPassword,
            newPassword: formData.newPassword,
          })
        }}
        className="space-y-4"
      >

        <div>
          <label className="block text-sm text-[#8A7565] mb-2">
            Current Password
          </label>
          <input
            type="password"
            required
            value={formData.currentPassword}
            onChange={(e) =>
              setFormData({
                ...formData,
                currentPassword: e.target.value,
              })
            }
            className="w-full border border-[#E8DFD5] rounded-lg p-3"
          />
        </div>

        <div>
          <label className="block text-sm text-[#8A7565] mb-2">
            New Password
          </label>
          <input
            type="password"
            required
            minLength={6}
            value={formData.newPassword}
            onChange={(e) =>
              setFormData({
                ...formData,
                newPassword: e.target.value,
              })
            }
            className="w-full border border-[#E8DFD5] rounded-lg p-3"
          />
        </div>

        <div>
          <label className="block text-sm text-[#8A7565] mb-2">
            Confirm New Password
          </label>
          <input
            type="password"
            required
            value={formData.confirmPassword}
            onChange={(e) =>
              setFormData({
                ...formData,
                confirmPassword: e.target.value,
              })
            }
            className="w-full border border-[#E8DFD5] rounded-lg p-3"
          />
        </div>

        {error && (
          <p className="text-red-600 text-sm">{error}</p>
        )}

        {message && (
          <p className="text-green-700 text-sm">{message}</p>
        )}

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={passwordMutation.isPending}
            className="flex-1 bg-[#292725] text-white py-3 rounded-lg hover:bg-[#8A7565] disabled:opacity-50"
          >
            {passwordMutation.isPending
              ? 'Updating...'
              : 'Update Password'}
          </button>

          <button
            type="button"
            onClick={() => {
              setShowPasswordForm(false)
              setError('')
              setFormData({
                currentPassword: '',
                newPassword: '',
                confirmPassword: '',
              })
            }}
            className="border border-[#E8DFD5] px-4 rounded-lg"
          >
            Cancel
          </button>
        </div>

      </form>
    </div>
  </div>
)}


    </div>
  )
}

export default AdminProfile
