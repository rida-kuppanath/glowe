import { useQuery } from "@tanstack/react-query"
import { getProducts } from "../services/productService"
import ProductCard from "../components/product/ProductCard"

function Products() {
const {
    data:products,
    isLoading,
    isError,
    error,
}=useQuery({
    queryKey:['products'],
    queryFn:getProducts,
})

if(isLoading){
    return <p className="p-10 text-center">Loading Products...</p>
}
if (isError) {
    return (
      <p className="p-10 text-center text-red-600">
        {error.message}
      </p>
    )
  }

  return (
    <main className="min-h-screen px-8 py-16">
      <h1 className="text-3xl font-semibold">
        Our Products
      </h1>

      <p className="mt-3 text-[#8A7565]">
        Discover skincare made for your skin.
      </p>

     <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
            <ProductCard key={product.id} product={product} />
        ))}
    </div>
    </main>
  )
}

export default Products