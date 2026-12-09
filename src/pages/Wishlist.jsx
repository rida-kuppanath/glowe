import { useSelector,useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
import ProductCard from '../components/product/ProductCard'
import { useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { getWishlist } from '../services/wishlistService'
import { setWishlistItems } from '../redux/wishlistSlice'

function Wishlist() {
    const wishlistItems = useSelector((state) => state.wishlist.items)
    const dispatch = useDispatch()

  const user = useSelector((state) => state.auth.user)

  const { data, isLoading, isError } = useQuery({
    queryKey: ['wishlist', user?.id],
    queryFn: () => getWishlist(user.id),
    enabled: !!user?.id,
  })

  useEffect(() => {
    if (data) {
      dispatch(setWishlistItems(data.items || []))
    }
  }, [data, dispatch])

  if (isLoading) {
  return <p className="py-16 text-center">Loading wishlist...</p>
}

if (isError) {
  return <p className="py-16 text-center text-red-600">
    Unable to load wishlist.
  </p>
}


  return (
    <main className="min-h-screen px-8 py-16">
      <h1 className="text-3xl font-semibold">
        My Wishlist
      </h1>

      <p className="mt-3 text-[#8A7565]">
        Your saved skincare favourites.
      </p>

      {wishlistItems.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-[#8A7565]">
            Your wishlist is empty.
          </p>

          <Link
            to="/products"
            className="mt-6 inline-block rounded-md bg-[#292725] px-6 py-3 text-white"
          >
            Explore Products
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {wishlistItems.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  )
}

export default Wishlist