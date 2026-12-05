
import { useSelector } from 'react-redux'

function Cart() {
  const cartItems = useSelector((state) => state.cart.items)

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  if (cartItems.length === 0) {
    return (
      <main className="px-6 py-16 text-center">
        <h1 className="text-3xl font-semibold">Your Cart</h1>
        <p className="mt-4 text-[#8A7565]">
          Your cart is currently empty.
        </p>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="text-3xl font-semibold">Your Cart</h1>

      <div className="mt-8 space-y-6">
        {cartItems.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-5 rounded-lg bg-white p-4 shadow-sm"
          >
            <img
              src={item.images[0]}
              alt={item.name}
              className="h-24 w-24 rounded-md object-cover"
            />

            <div className="flex-1">
              <h2 className="font-medium">{item.name}</h2>
              <p className="mt-2 text-[#8A7565]">
                ₹{item.price}
              </p>
              <p className="mt-1 text-sm">
                Quantity: {item.quantity}
              </p>
            </div>

            <p className="font-semibold">
              ₹{item.price * item.quantity}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-8 border-t border-[#D6C8BA] pt-6 text-right">
        <p className="text-xl font-semibold">
          Total: ₹{totalPrice}
        </p>
      </div>
    </main>
  )
}

export default Cart
