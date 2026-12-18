import { useState } from 'react'
import { useQuery,useMutation, useQueryClient  } from '@tanstack/react-query'
import { getUsers ,updateUserStatus} from '../../services/adminUserService'

function AdminUsers() {
    const [searchTerm, setSearchTerm] = useState('')
    const [selectedUser, setSelectedUser] = useState(null)

  const { data: users=[], isLoading, isError } = useQuery({
    queryKey: ['adminUsers'],
    queryFn: getUsers,
  })

const queryClient = useQueryClient()

const statusMutation = useMutation({
  mutationFn: ({ id, isBlocked }) =>
    updateUserStatus(id, isBlocked),

  onSuccess: () => {
    queryClient.invalidateQueries({
      queryKey: ['adminUsers'],
    })
  },
})

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
    )

if (isLoading) {
  return (
    <div className="p-6 text-[#8B7B70]">
      Loading users...
    </div>
  )
}

if (isError) {
  return (
    <div className="p-6 text-red-600">
      Unable to load users. Please try again.
    </div>
  )
}

  return (
    <div className="p-6">

      <h1 className="text-2xl font-semibold mb-6">
        User Management
      </h1>

      <div className="mt-6 overflow-x-auto">
        <input
        type="text"
        placeholder="Search users by name or email..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="border border-[#E8E0D9] p-3 rounded-lg w-full max-w-md my-5"
        />
        <table className="w-full text-left">
            <thead className="bg-[#F5F1EC] text-[#6B5B50]">
            <tr>
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Email</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Actions</th>
            </tr>
            </thead>

            <tbody>
            {filteredUsers.map(user => (
                <tr
                key={user.id}
                className="border-b border-[#EEE8E2]"
                >
                <td className="px-6 py-4">{user.name}</td>
                <td className="px-6 py-4">{user.email}</td>
                <td className="px-6 py-4">
                    {user.isBlocked ? 'Blocked' : 'Active'}
                </td>
                <td className="px-6 py-4">
                <div className="flex items-center gap-3">

                    <button
                    onClick={() => setSelectedUser(user)}
                    className="text-[#806B5B] hover:underline"
                    >
                    View Details
                    </button>

                    <button
                    onClick={() =>
                        statusMutation.mutate({
                        id: user.id,
                        isBlocked: !user.isBlocked,
                        })
                    }
                    disabled={statusMutation.isPending}
                    className={`px-3 py-1.5 rounded-md text-sm font-medium ${
                        user.isBlocked
                        ? 'bg-green-50 text-green-700 hover:bg-green-100'
                        : 'bg-red-50 text-red-700 hover:bg-red-100'
                    }`}
                    >
                    {user.isBlocked ? 'Unblock' : 'Block'}
                    </button>

                </div>
                </td>
                </tr>
            ))}

            {filteredUsers.length === 0 && (
            <tr>
                <td
                colSpan="4"
                className="text-center py-8 text-[#8B7B70]"
                >
                No users found.
                </td>
            </tr>
            )}

            </tbody>
        </table>
        </div>
        {selectedUser && (
        <div className="bg-white border border-[#E8E0D9] rounded-xl p-6 mt-6">

            <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">
                User Details
            </h2>

            <button
                onClick={() => setSelectedUser(null)}
                className="text-gray-500 hover:text-black"
            >
                Close
            </button>
            </div>

            <p><strong>Name:</strong> {selectedUser.name}</p>
            <p><strong>Email:</strong> {selectedUser.email}</p>
            <p><strong>User ID:</strong> {selectedUser.id}</p>
            <p>
            <strong>Status:</strong>
            {selectedUser.isBlocked ? ' Blocked' : ' Active'}
            </p>

        </div>
        )}

    </div>
  )
}

export default AdminUsers