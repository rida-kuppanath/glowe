import { useState } from 'react'
import { useQuery , useMutation, useQueryClient } from '@tanstack/react-query'
import { getOrders, updateOrderStatus ,deleteOrder} from '../../services/adminOrderService'

function AdminOrders() {
    const [selectedOrder, setSelectedOrder] = useState(null)
    const [search,setsearch] = useState("All")
    const [currentPage,setCurrentPage]=useState(1)
    const ordersPerPage =5



  const { data: orders = [], isLoading, isError } = useQuery({
    queryKey: ['adminOrders'],
    queryFn: getOrders,
  })

  const sortedOrders = [...orders].sort((a,b)=>new Date(b.createdAt)- new Date(a.createdAt))

  const queryClient = useQueryClient()

const statusMutation = useMutation({
  mutationFn: ({ id, status }) => updateOrderStatus(id, status),

  onSuccess: () => {
    queryClient.invalidateQueries({
      queryKey: ['adminOrders'],
    })
  },
})

const searched =search === 'All'?sortedOrders:sortedOrders.filter((order)=>order.status=== search)

const totalPages=Math.ceil(searched.length/ordersPerPage)
const startIndex=(currentPage-1)* ordersPerPage

const paginateOrders=searched.slice(
  startIndex,
  startIndex+ordersPerPage
)


const deleteMutation = useMutation({
  mutationFn: deleteOrder,

  onSuccess: () => {
    queryClient.invalidateQueries({
      queryKey: ['adminOrders'],
    })
    setSelectedOrder(null)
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

 <div>
<select
value={search}
onChange={(e)=>{setsearch(e.target.value)
  setCurrentage(1)
}
}
  className="border border-[#E8DFD5] rounded-lg px-3 py-2 mb-4 bg-white"
>
<option value="All">All Orders</option>
<option value="placed">placed</option>
<option value="processing">processing</option>
<option value="shipped">shipped</option>
<option value="delivered">delivered</option>
<option value="cancelled">cancelled</option>

</select>
 

</div>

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
            {paginateOrders.map((order) => (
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
                <td className="p-4 whitespace-nowrap">
                  <div className="flex items-center gap-3">
                <button
                    onClick={() => setSelectedOrder(order)}
                    className="text-[#8A7565] font-medium hover:underline"
                >
                    View Details
                </button>
                <button
                  onClick={() => {
                    if (window.confirm('Are you sure you want to permanently delete this order?')) {
                      deleteMutation.mutate(order.id)
                    }
                  }}
                  disabled={deleteMutation.isPending}
                  className="text-red-600 font-medium hover:underline ml-3"
                >
                  Delete
                </button>
                </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
         </div>
         <div className="flex justify-between items-center mt-5">

  <p className="text-sm text-gray-500">
    Page {currentPage} of {totalPages || 1}
  </p>

  <div className="flex gap-2">

    <button
      onClick={() => setCurrentPage((prev) => prev - 1)}
      disabled={currentPage === 1}
      className="px-4 py-2 border rounded-lg disabled:opacity-40"
    >
      Previous
    </button>

    <button
      onClick={() => setCurrentPage((prev) => prev + 1)}
      disabled={currentPage === totalPages || totalPages === 0}
      className="px-4 py-2 border rounded-lg disabled:opacity-40"
    >
      Next
    </button>

  </div>
</div>
        
        {selectedOrder && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl w-full max-w-lg p-6 max-h-[90vh] overflow-y-auto">

              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-[#292522]">
                  Order Details
                </h2>

                <button
                  onClick={() => setSelectedOrder(null)}
                  className="text-gray-500 hover:text-black text-xl"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4">

                <div>
                  <p className="text-sm text-[#8B7B70]">Order ID</p>
                  <p className="font-medium text-[#292522]">{selectedOrder.id}</p>
                </div>

                <div>
                  <p className="text-sm text-[#8B7B70]">User ID</p>
                  <p className="text-[#292522]">{selectedOrder.userId}</p>
                </div>

                <div>
                  <p className="text-sm text-[#8B7B70]">Total Amount</p>
                  <p className="font-medium text-[#292522]">₹{selectedOrder.total}</p>
                </div>

                <div>
                  <p className="text-sm text-[#8B7B70]">Order Status</p>
                  <p className="text-[#292522] capitalize">{selectedOrder.status}</p>
                </div>
                <div>

                </div>

                <div>
                  <p className="text-sm text-[#8B7B70]">Products</p>

                  <div className="bg-[#F8F5F0] rounded-lg p-4 space-y-3">
                    {selectedOrder.items.map((item) => (
                      <div key={item.id} className="flex justify-between gap-4">
                        <span className="text-[#292522]">
                          {item.name} × {item.quantity}
                        </span>
                        <span className="text-[#292522]">
                          ₹{item.price * item.quantity}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-sm text-[#8B7B70]">Delivery Address</p>
                  <div className="bg-[#F8F5F0] rounded-lg p-4 text-[#292522]">
                    <p>{selectedOrder.address.street}</p>
                    <p>
                      {selectedOrder.address.city}, {selectedOrder.address.state}
                    </p>
                    <p>{selectedOrder.address.pinCode}</p>
                  </div>
                </div>

              </div>

              <button
                onClick={() => setSelectedOrder(null)}
                className="mt-6 w-full bg-[#292725] text-white py-3 rounded-lg hover:bg-[#8A7565] transition"
              >
                Close
              </button>

            </div>
          </div>
        )}

     
    </div>
  )
}

export default AdminOrders