import { useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { getProducts } from "../services/productService"
import ProductCard from "../components/product/ProductCard"

function Products() {

  const [search,setSearch]=useState("")
  const [category, setCategory] = useState('All')
  const [sort,setSort]= useState("")

const {
    data:products,
    isLoading,
    isError,
    error,
}=useQuery({
    queryKey:['products'],
    queryFn:getProducts,
})

const filteredProducts = products?.filter((product) => {
  const matchesSearch = product.name
    .toLowerCase()
    .includes(search.toLowerCase())

  const matchesCategory =
    category === 'All' || product.category === category

  return matchesSearch && matchesCategory
}) || []

const sortedProducts = [...filteredProducts].sort((a, b) => {
  if (sort === 'low-to-high') {
    return a.price - b.price
  }

  if (sort === 'high-to-low') {
    return b.price - a.price
  }

  return 0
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
      <input
        type="text"
        placeholder="Search skincare products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mt-6 w-full max-w-md rounded-md border border-[#D8CFC5] bg-white px-4 py-3 outline-none focus:border-[#8A7565]"
      />
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="mt-4 w-full max-w-md rounded-md border border-[#D8CFC5] bg-white px-4 py-3"
      >
        <option value="All">All Categories</option>
        <option value="Cleanser">Cleanser</option>
        <option value="Serum">Serum</option>
        <option value="Moisturizer">Moisturizer</option>
        <option value="Sunscreen">Sunscreen</option>
        <option value="Toner">Toner</option>
        <option value="Face Mask">Face Mask</option>
        <option value="Lip Care">Lip Care</option>
        <option value="Body Care">Body Care</option>
      </select>
      {filteredProducts.length === 0 && (
        <p className="mt-8 text-[#8A7565]">
          No products found.
        </p>
      )}

      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        className="mt-4 w-full max-w-md rounded-md border border-[#D8CFC5] bg-white px-4 py-3"
      >
        <option value="">Sort by Price</option>
        <option value="low-to-high">Price: Low to High</option>
        <option value="high-to-low">Price: High to Low</option>
      </select>

     <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {sortedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
        ))}
    </div>
    </main>
  )
}

export default Products