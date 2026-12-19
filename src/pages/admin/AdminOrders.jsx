import { useState } from 'react'
import { useQuery , useMutation, useQueryClient } from '@tanstack/react-query'
import { getOrders, updateOrderStatus } from '../../services/adminOrderService'

function AdminOrders() {
    const [selectedOrder, setSelectedOrder] = useState(null)

  const { data: orders = [], isLoading, isError } = useQuery({
    queryKey: ['adminOrders'],
    queryFn: getOrders,
  })

  const queryClient = useQueryClient()

const statusMutation = useMutation({
  mutationFn: ({ id, status }) => updateOrderStatus(id, status),

  onSuccess: () => {
    queryClient.invalidateQueries({
      queryKey: ['adminOrders'],
    })
  },
})

  if (isLoading) return <p>Loading orders...</p>
  if (isError) return <p>Failed to load orders.</p>

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold">Orders</h1>
      <p className="text-sm text-gray-500 mb-6">
        Manage customer orders
      </p>

      <div className="bg-white rounded-xl border border-[#E8DFD5] overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-[#F8F5F0] text-[#8A7565]">
            <tr>
              <th className="p-4">Order ID</th>
              <th className="p-4">User ID</th>
              <th className="p-4">Products</th>
              <th className="p-4">Total</th>
              <th className="p-4">Date</th>
              <th className="p-4">Status</th>
              <th className="p-4">Action</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-t border-[#E8DFD5]">
                <td className="p-4">{order.id}</td>
                <td className="p-4">{order.userId}</td>
                <td className="p-4">
                  {order.items.map((item) => item.name).join(', ')}
                </td>
                <td className="p-4">₹{order.total}</td>
                <td className="p-4">
                  {new Date(order.createdAt).toLocaleDateString()}
                </td>
                <td className="p-4">
                  <select
                    value={order.status}
                    onChange={(e) =>
                      statusMutation.mutate({
                        id: order.id,
                        status: e.target.value,
                      })
                    }
                    disabled={statusMutation.isPending}
                    className="border border-[#E8DFD5] rounded-lg px-2 py-1 bg-white"
                  >
                    <option value="placed">Placed</option>
                    <option value="processing">Processing</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </td>
                <td className="p-4">
                <button
                    onClick={() => setSelectedOrder(order)}
                    className="text-[#8A7565] font-medium hover:underline"
                >
                    View Details
                </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
         </div>
        {selectedOrder && (
            <div className="mt-6 bg-white border border-[#E8DFD5] rounded-xl p-6">
                <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold">Order Details</h2>

                <button
                    onClick={() => setSelectedOrder(null)}
                    className="text-sm text-[#8A7565] hover:underline"
                >
                    Close
                </button>
                </div>

                <p><strong>Order ID:</strong> {selectedOrder.id}</p>
                <p><strong>User ID:</strong> {selectedOrder.userId}</p>
                <p><strong>Total:</strong> ₹{selectedOrder.total}</p>
                <p><strong>Status:</strong> {selectedOrder.status}</p>

                <h3 className="font-semibold mt-4 mb-2">Products</h3>

                {selectedOrder.items.map((item) => (
                <div key={item.id} className="flex justify-between py-2 border-b">
                    <span>{item.name} × {item.quantity}</span>
                    <span>₹{item.price * item.quantity}</span>
                </div>
                ))}

                <h3 className="font-semibold mt-4 mb-2">Delivery Address</h3>

                <p>{selectedOrder.address.street}</p>
                <p>
                {selectedOrder.address.city}, {selectedOrder.address.state}
                </p>
                <p>{selectedOrder.address.pinCode}</p>
            </div>
            )}
     
    </div>
  )
}

export default AdminOrders