import { useState } from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createOrder } from "../services/orderService";
import { getCart, saveCart } from "../services/cartService";

function Checkout(){

    const queryClient = useQueryClient()

    const [address,setAddress]=useState({
        street:'',
        city:'',
        state:'',
        pinCode:'',
    })

    const [error , setError]=useState('')
    const user = useSelector((state)=>state.auth.user)

const { data: cart, isLoading, isError } = useQuery({
    queryKey: ['cart', user?.id],
    queryFn: () => getCart(user.id),
    enabled: !!user?.id,
})

const cartItems = cart?.items || []

    const navigate=useNavigate()

    const orderMutation =useMutation({
        mutationFn:createOrder,

        onSuccess: async () => {
        await saveCart({
            userId: user.id,
            items: [],
        })
        queryClient.setQueryData(['cart', user.id], {
            ...cart,
            items: [],
        })

        navigate('/orders')
        },

        onError:()=>{
            setError('Failed to place your order.Please try again.')
        }
    })

    const hanldlePlaceOrder=()=>{
        if (
            !address.street.trim()||
            !address.city.trim() ||
            !address.state.trim() ||
            !address.pinCode.trim()
        ){
            setError('please fill in all shipping address feilds.')
            return
        }
        setError('')

        const orderData ={
            userId :user.id,
            items: cartItems,
            total:totalPrice,
            address:address,
            status:'placed',
            createdAt: new Date().toISOString(),
        }

        orderMutation.mutate(orderData)

    }

    const handleAddressChange=(e)=>{
        const{name,value}=e.target

        setAddress((prevaddress)=>({
        ...prevaddress,
        [name]:value,
        }))
    }
if (isLoading) {
    return <p className="py-16 text-center">Loading checkout...</p>
}

if (isError) {
    return <p className="py-16 text-center text-red-600">
        Unable to load your cart.
    </p>
}
  

    const totalPrice= cartItems.reduce(
        (total,item)=>total + item.price * item.quantity,
        0
    )
    if (cartItems.length === 0) {
  return (
    <main className="px-6 py-16 text-center">
      <h1 className="text-3xl font-semibold">Your Cart Is Empty</h1>

      <p className="mt-4 text-[#8A7565]">
        Add some products before proceeding to checkout.
      </p>

      <Link
        to="/products"
        className="mt-6 inline-block rounded-md bg-[#292725] px-6 py-3 text-white"
      >
        Continue Shopping
      </Link>
    </main>
  )
}

    return(
        <main className="mx-auto max-w-5xl px-6 py-12">
            <h1 className="text-3xl font-semibold">
                Checkout
            </h1>

            <div className="mt-8 rounded-lg bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold">Shipping Address</h2>

            <div className="mt-5 space-y-4">
                <input
                type="text"
                name="street"
                placeholder="Street Address"
                value={address.street}
                onChange={handleAddressChange}
                className="w-full rounded-md border border-[#D6C8BA] p-3 outline-none"
                />

                <input
                type="text"
                name="city"
                placeholder="City"
                value={address.city}
                onChange={handleAddressChange}
                className="w-full rounded-md border border-[#D6C8BA] p-3 outline-none"
                />

                <input
                type="text"
                name="state"
                placeholder="State"
                value={address.state}
                onChange={handleAddressChange}
                className="w-full rounded-md border border-[#D6C8BA] p-3 outline-none"
                />

                <input
                type="text"
                name="pinCode"
                placeholder="Postal Code"
                value={address.pinCode}
                onChange={handleAddressChange}
                className="w-full rounded-md border border-[#D6C8BA] p-3 outline-none"
                />
            </div>
            </div>           

            <div className="mt-8 rounded-lg bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold">Order Summary</h2>

            <div className="mt-5 space-y-4">
                {cartItems.map((item) => (
                <div key={item.id} className="flex justify-between">
                    <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-[#8A7565]">
                        Quantity: {item.quantity}
                    </p>
                    </div>

                    <p className="font-medium">
                    ₹{item.price * item.quantity}
                    </p>
                </div>
                ))}
            </div>

            <div className="mt-6 border-t border-[#D6C8BA] pt-4">
                <div className="flex justify-between text-lg font-semibold">
                <span>Total</span>
                <span>₹{totalPrice}</span>
                </div>
            </div>
            </div>

            {error && (
              <p className="mb-4 text-m text-red-600">{error}</p>
            )}

            <div className="mt-8 text-right">
               
            <button
                type="button"
                onClick={hanldlePlaceOrder}
                disabled={orderMutation.isPending}
                className="rounded-md bg-[#292725] px-8 py-3 text-white transition hover:bg-[#8A7565]"
            >
                {orderMutation.isPending ? "Placing order...": "Place Order"}
            </button>
            </div>

        </main>
    )
}
export default Checkout