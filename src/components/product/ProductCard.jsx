import {Link} from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { setWishlistItems } from '../../redux/wishlistSlice'
import { useEffect } from 'react'
import { useQuery, useMutation,useQueryClient } from '@tanstack/react-query'
import { getWishlist,saveWishlist } from '../../services/wishlistService'

function ProductCard({ product }) {

  const dispatch = useDispatch()

  const queryClient = useQueryClient()

  const user = useSelector((state) => state.auth.user)

  const { data: wishlist } = useQuery({
    queryKey: ['wishlist', user?.id],
    queryFn: () => getWishlist(user.id),
    enabled: !!user?.id,
  })

  useEffect(() => {
    if (wishlist) {
      dispatch(setWishlistItems(wishlist.items || []))
    }
  }, [wishlist, dispatch])


  const saveWishlistMutation = useMutation({
  mutationFn: (updatedItems) =>
    saveWishlist({
      userId: user.id,
      items: updatedItems,
    }),

  onSuccess: (data) => {
    dispatch(setWishlistItems(data.items))
    queryClient.setQueryData(['wishlist', user.id], data)
  },
})


const wishlistItems = useSelector((state) => state.wishlist.items)

const isWishlisted = wishlistItems.some(
  (item) => item.id === product.id
)

const handleWishlist = (e) => {
  e.preventDefault()
  e.stopPropagation()

  let updatedItems

  if (isWishlisted) {
    updatedItems = wishlistItems.filter(
      (item) => item.id !== product.id
    )
  } else {
    updatedItems = [...wishlistItems, product]
  }

  saveWishlistMutation.mutate(updatedItems)
}

  return (
    <Link
      to={`/products/${product.id}`}
      className="relative block overflow-hidden rounded-lg bg-white shadow-sm"
    >
      <button
        onClick={handleWishlist}
        disabled={saveWishlistMutation.isPending}
        className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm transition hover:scale-110"
      >
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill={isWishlisted ? '#8A7565' : 'none'}
            stroke="#8A7565"
            strokeWidth="1.8"
            className="h-5 w-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z"
            />
          </svg>
      </button>

      <div className="aspect-square bg-[#F0EBE4]">
        <img
          src={product.images?.[0]}
          alt={product.name}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="p-4">
        <p className="text-xs uppercase tracking-wider text-[#8A7565]">
          {product.category}
        </p>

        <h3 className="mt-2 text-lg font-medium">
          {product.name}
        </h3>

        <p className="mt-2 text-sm text-[#8A7565]">
          ★ {product.rating} ({product.reviewCount} reviews)
        </p>


        <div className="mt-2 flex items-center gap-2">
          <span className="font-semibold">
            ₹{product.price}
          </span>

          {product.originalPrice > product.price && (
            <span className="text-sm text-gray-400 line-through">
              ₹{product.originalPrice}
            </span>
          )}
        </div>

       
        <p className={`mt-3 text-xs font-medium ${
          product.stock > 0 ? 'text-green-700' : 'text-red-600'
        }`}>
          {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
        </p>
      </div>

    </Link>
  )
}

export default ProductCard