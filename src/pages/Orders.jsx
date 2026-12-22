import {useQuery} from "@tanstack/react-query"
import { useSelector } from "react-redux"
import { getOrders } from "../services/orderService"
import { Link } from 'react-router-dom'

function Orders() {

    const user =useSelector((state)=> state.auth.user)

    const {data:orders,
        isLoading,
        isError,
        error,
    }=useQuery({
        queryKey:['orders'],
        queryFn:getOrders,
    })

    const userOrders= orders?.filter(
        (order)=>order.userId ===user?.id 
    ).sort(
      (a,b)=> new Date(b.createdAt)-new Date(a.createdAt)
    ) || []


if (isLoading) {
  return <p className="p-10 text-center">Loading your orders...</p>
}

if (isError) {
  return (
    <p className="p-10 text-center text-red-600">
      {error.message}
    </p>
  )
}

if (userOrders.length === 0) {
  return (
    <main className="px-6 py-16 text-center">
      <h1 className="text-3xl font-semibold">My Orders</h1>

      <p className="mt-4 text-[#8A7565]">
        You haven't placed any orders yet.
      </p>

      <Link
        to="/products"
        className="mt-6 inline-block rounded-md bg-[#292725] px-6 py-3 text-white"
      >
        Start Shopping
      </Link>
    </main>
  )
}

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="text-3xl font-semibold">My Orders</h1>
      <p className="mt-3 text-[#8A7565]">
        View your order history and track your purchases.
      </p>
            <div className="mt-8 space-y-6">
        {userOrders.map((order) => (
          <div
            key={order.id}
            className="rounded-lg bg-white p-6 shadow-sm"
          >
            <div className="flex justify-between">
              <div>
                <h2 className="text-lg font-semibold">
                  Order #{order.id}
                </h2>

                <p className="text-sm text-[#8A7565]">
                  {new Date(order.createdAt).toLocaleDateString()}
                </p>
              </div>

              <span className="text-sm font-medium">
                {order.status}
              </span>
            </div>

            <div className="mt-5 space-y-3">
              {order.items.map((item) => (
                <div key={item.id} className="flex justify-between">
                  <p>{item.name} × {item.quantity}</p>
                  <p>₹{item.price * item.quantity}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 border-t pt-4 text-right font-semibold">
              Total: ₹{order.total}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-8 text-center">
        <Link
            to="/products"
            className="inline-block rounded-md bg-[#292725] px-6 py-3 text-white transition hover:bg-[#8A7565]"
        >
            Shop More Products
        </Link>
      </div>
    </main>
  )
}

export default Orders