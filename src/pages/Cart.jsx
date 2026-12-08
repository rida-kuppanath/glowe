
import { useDispatch, useSelector } from 'react-redux'
import {addToCart, decreaseQuantity,removeFromCart, clearCart} from '../redux/cartSlice'
import { Link } from 'react-router-dom'

function Cart() {
  const cartItems = useSelector((state) => state.cart.items)

  const dispatch = useDispatch()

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

      <button
        onClick={() => dispatch(clearCart())}
        className="mt-4 text-sm text-red-600 hover:text-red-800"
        >
        Clear Cart
        </button>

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
            <div className="mt-3 flex items-center gap-3">
            <button
                onClick={() => dispatch(decreaseQuantity(item.id))}
                className="rounded border px-3 py-1"
            >
                −
            </button>

            <span>{item.quantity}</span>

            <button
                onClick={() => dispatch(addToCart(item))}
                disabled={item.quantity >= item.stock}
                className="rounded border px-3 py-1 disabled:cursor-not-allowed disabled:opacity-40"
            >
                +
            </button>
            </div>

            <button
            onClick={() => dispatch(removeFromCart(item.id))}
            className="mt-3 text-sm text-red-600 hover:text-red-800"
            >
            Remove
            </button>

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
      <Link
        to="/checkout"
        className="mt-6 inline-block rounded-md bg-[#292725] px-6 py-3 text-white transition hover:bg-[#8A7565]"
      >
        Proceed to Checkout
      </Link>
    </main>
  )
}

export default Cart
