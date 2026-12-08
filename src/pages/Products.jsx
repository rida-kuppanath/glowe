import { useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { getProducts } from "../services/productService"
import ProductCard from "../components/product/ProductCard"
import { useSearchParams } from 'react-router-dom'

function Products() {

  const [search,setSearch]=useState("")

  const [searchParams, setSearchParams] = useSearchParams()
  const category = searchParams.get('category') || 'All'

  const [sort,setSort]= useState("")

  const [currentPage, setCurrentPage] = useState(1)
  const productsPerPage = 8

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

const totalPages = Math.ceil(sortedProducts.length / productsPerPage)

const startIndex = (currentPage - 1) * productsPerPage

const currentProducts = sortedProducts.slice(
  startIndex,
  startIndex + productsPerPage
)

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
        onChange={(e) => {
            setSearch(e.target.value)
            setCurrentPage(1)
          }}
        className="mt-6 w-full max-w-md rounded-md border border-[#D8CFC5] bg-white px-4 py-3 outline-none focus:border-[#8A7565]"
      />
      <select
        value={category}
        onChange={(e) => {
              setSearchParams(
                e.target.value === 'ALL'
                  ? {}
                  : { category: e.target.value }
              )
            setCurrentPage(1)
          }}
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
        onChange={(e) => {
            setSort(e.target.value)
            setCurrentPage(1)
          }}
        className="mt-4 w-full max-w-md rounded-md border border-[#D8CFC5] bg-white px-4 py-3"
      >
        <option value="">Sort by Price</option>
        <option value="low-to-high">Price: Low to High</option>
        <option value="high-to-low">Price: High to Low</option>
      </select>

     <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {currentProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
        ))}
    </div>
        {totalPages > 1 && (
          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              onClick={() => setCurrentPage((prev) => prev - 1)}
              disabled={currentPage === 1}
              className="rounded-md border px-5 py-2 disabled:opacity-40"
            >
              Previous
            </button>

            <span>
              Page {currentPage} of {totalPages}
            </span>

            <button
              onClick={() => setCurrentPage((prev) => prev + 1)}
              disabled={currentPage === totalPages}
              className="rounded-md border px-5 py-2 disabled:opacity-40"
            >
              Next
            </button>
          </div>
        )}    
    </main>
  )
}

export default Products