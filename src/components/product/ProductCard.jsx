function ProductCard({ product }) {
  return (
    <div className="overflow-hidden rounded-lg bg-white shadow-sm">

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

        <p className="mt-2 font-semibold">
          ₹{product.price}
        </p>
      </div>

    </div>
  )
}

export default ProductCard