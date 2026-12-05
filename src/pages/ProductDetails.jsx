import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { getProduct } from '../services/productService'
import { useDispatch } from 'react-redux'
import { addToCart } from '../redux/cartSlice'

function ProductDetails() {
  const { id } = useParams()

  const dispatch = useDispatch()


  const {
    data: product,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['product', id],
    queryFn: () => getProduct (id),
  })



const handleAddToCart = () => {
  dispatch(addToCart(product))
}

  if (isLoading) {
    return <p className="p-10 text-center">Loading product...</p>
  }

  if (isError) {
    return (
      <p className="p-10 text-center text-red-600">
        {error.message}
      </p>
    )
  }



  return (
  <main className="mx-auto max-w-6xl px-6 py-12">
    <div className="grid grid-cols-1 gap-10 md:grid-cols-2">

     
      <div className="overflow-hidden rounded-lg bg-[#F0EBE4]">
        <img
          src={product.images[0]}
          alt={product.name}
          className="h-full w-full object-cover"
        />
      </div>

      
      <div>
        <p className="text-sm uppercase tracking-widest text-[#8A7565]">
          {product.category}
        </p>

        <h1 className="mt-3 text-3xl font-semibold">
          {product.name}
        </h1>

        <p className="mt-3 text-sm text-[#8A7565]">
          ★ {product.rating} ({product.reviewCount} reviews)
        </p>

        <div className="mt-5 flex items-center gap-3">
          <span className="text-2xl font-semibold">
            ₹{product.price}
          </span>

          {product.originalPrice > product.price && (
            <span className="text-lg text-gray-400 line-through">
              ₹{product.originalPrice}
            </span>
          )}
        </div>

        <p className="mt-6 leading-7 text-gray-600">
          {product.description}
        </p>
        
        <div className="mt-8">
        <h2 className="text-lg font-semibold">Key Ingredients</h2>

        <ul className="mt-3 space-y-2 text-sm text-gray-600">
            {product.ingredients.map((ingredient, index) => (
            <li key={index}>• {ingredient}</li>
            ))}
        </ul>
        </div>

       
        <div className="mt-6">
        <h2 className="text-lg font-semibold">Benefits</h2>

        <ul className="mt-3 space-y-2 text-sm text-gray-600">
            {product.benefits.map((benefit, index) => (
            <li key={index}>• {benefit}</li>
            ))}
        </ul>
        </div>

        
        <div className="mt-6">
        <h2 className="text-lg font-semibold">How to Use</h2>

        <p className="mt-3 text-sm leading-6 text-gray-600">
            {product.howToUse}
        </p>
        </div>
        <button
        onClick={handleAddToCart}
        disabled={product.stock === 0}
        className="mt-8 w-full rounded-md bg-[#292725] py-3 text-white transition hover:bg-[#8A7565] disabled:cursor-not-allowed disabled:bg-gray-400"
        >
        {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
        </button>

      </div>

    </div>
  </main>
)
}

export default ProductDetails