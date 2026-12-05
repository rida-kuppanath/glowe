import {Link} from 'react-router-dom'

function ProductCard({ product }) {
  return (
    <Link
      to={`/products/${product.id}`}
      className="block overflow-hidden rounded-lg bg-white shadow-sm"
    >
      <div className="aspect-square bg-[#F0EBE4]">
        <img
          src={product.images[0]}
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