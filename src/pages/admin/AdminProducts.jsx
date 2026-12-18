import { useQuery ,useInfiniteQuery, useMutation, useQueryClient} from "@tanstack/react-query";
import { getProductsPage ,deleteProduct ,addProduct , updateProduct} from "../../services/productService";
import { useState ,useRef , useEffect } from "react";


function AdminProducts(){
    const [editingProduct, setEditingProduct] = useState(null)
    const [searchTerm, setSearchTerm] = useState('')
    const [selectedCategory, setSelectedCategory] = useState('All') 
    const [showForm,setShowForm]= useState(false)
    const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    originalPrice: '',
    stock: '',
    image: '',
    description: '',
    })

const observerRef= useRef(null)

const {
  data,
  isLoading,
  isError,
  fetchNextPage,
  hasNextPage,
  isFetchingNextPage
} = useInfiniteQuery({
  queryKey: ['adminproducts'],

  queryFn: ({ pageParam }) => getProductsPage(pageParam),

  initialPageParam: 1,

  getNextPageParam: (lastPage) => lastPage.next ?? undefined,
})



useEffect(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      if (
        entries[0].isIntersecting &&
        hasNextPage &&
        !isFetchingNextPage
      ) {
        fetchNextPage()
      }
    },
    {
      threshold: 1,
    }
  )

  if (observerRef.current) {
    observer.observe(observerRef.current)
  }

  return () => observer.disconnect()
}, [hasNextPage, isFetchingNextPage, fetchNextPage])





const products = data?.pages.flatMap(page => page.data) || []

const filteredProducts = products.filter(product =>
  product.name.toLowerCase().includes(searchTerm.toLowerCase())
)

const finalProducts = filteredProducts.filter(product =>
  selectedCategory === 'All' || product.category === selectedCategory
)



const queryClient=useQueryClient()

const addMutation = useMutation({
    mutationFn: addProduct,
    
    onSuccess:()=>{
        queryClient.invalidateQueries({
            queryKey:['adminproducts']
        })
        setShowForm(false)

        setFormData({
            name: '',
            category: '',
            price: '',
            originalPrice: '',
            stock: '',
            image: '',
            description: '',            
        })
    }
})

const updateMutation = useMutation({
    mutationFn: ({id,productData})=> updateProduct(id,productData),

    onSuccess:()=>{
        queryClient.invalidateQueries({
            queryKey:['adminproducts']
        })

        setShowForm(false)
        setEditingProduct(null)

        setFormData({
        name: '',
        category: '',
        price: '',
        originalPrice: '',
        stock: '',
        image: '',
        description: '',
        })
    }
})

const deleteMutation=useMutation({
    mutationFn:deleteProduct,


    onSuccess:()=>{
        queryClient.invalidateQueries({
            queryKey:['adminproducts']
        })
    }
})

const handleChange =(e)=>{
    const {name,value}= e.target 

    setFormData({
        ...formData,
        [name]:value,
    })
}

const handleSubmit =(e)=>{
    e.preventDefault()

    const productData ={
        ...formData,
        price:Number(formData.price),
        originalPrice: Number(formData.originalPrice),
        stock: Number(formData.stock),
        images: [formData.image],       
    }
    delete productData.image

    if (editingProduct) {
    updateMutation.mutate({
        id: editingProduct.id,
        productData
    })
    } else {
    addMutation.mutate(productData)
    }
}


    if(isLoading)return<p>Loading products....</p>

    if(isError) return<p>failed to load products.</p>


return (
  <div className="p-6">
   <div className="flex flex-col sm:flex-row sm:items-center
justify-between gap-4 mb-8">

  <div>
    <h1 className="text-3xl font-semibold text-[#292522]">
      Products
    </h1>

    <p className="text-sm text-[#8B7B70] mt-2">
      Manage your skincare collection
    </p>
  </div>

  <button
    onClick={() => {
      setEditingProduct(null)
      setFormData({
        name: '',
        category: '',
        price: '',
        originalPrice: '',
        stock: '',
        image: '',
        description: '',
      })
      setShowForm(true)
    }}
    className="bg-[#292522] text-white px-5 py-3
    rounded-lg hover:bg-[#8B7768] transition"
  >
    + Add Product
  </button>

</div>


    <div className="my-6">
    <input
        type="text"
        placeholder="Search products..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="border p-3 rounded-lg w-full max-w-md"
    />
   


    <select
    value={selectedCategory}
    onChange={(e) => setSelectedCategory(e.target.value)}
    className="border p-3 rounded-lg mt-3"
    >
    <option value="All">All Categories</option>
    <option value="Cleanser">Cleanser</option>
    <option value="Moisturizer">Moisturizer</option>
    <option value="Serum">Serum</option>
    <option value="Sunscreen">Sunscreen</option>
    </select>

 </div> 

    {showForm && (
    <div className="bg-gray-100 p-5 rounded-lg mt-5">
        <h2 className="text-xl font-semibold mb-4">
        { editingProduct?"editing product":"Add New Product"}
        </h2>
        <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-2 gap-4">


        <input
            type="text"
            name="name"
            placeholder="Product Name"
            value={formData.name}
            onChange={handleChange}
            className="border p-2 rounded"
        />

        <input
            type="text"
            name="category"
            placeholder="Category"
            value={formData.category}
            onChange={handleChange}
            className="border p-2 rounded"
        />

        <input
            type="number"
            name="price"
            placeholder="Price"
            value={formData.price}
            onChange={handleChange}
            className="border p-2 rounded"
        />

        <input
            type="number"
            name="originalPrice"
            placeholder="Original Price"
            value={formData.originalPrice}
            onChange={handleChange}
            className="border p-2 rounded"
        />

        <input
            type="number"
            name="stock"
            placeholder="Stock"
            value={formData.stock}
            onChange={handleChange}
            className="border p-2 rounded"
        />

        <input
            type="text"
            name="image"
            placeholder="Image URL"
            value={formData.image}
            onChange={handleChange}
            className="border p-2 rounded"
        />

        <textarea
            name="description"
            placeholder="Product Description"
            value={formData.description}
            onChange={handleChange}
            className="border p-2 rounded col-span-2"
        />

        <button
        type="submit"
        disabled={addMutation.isPending}
        className="bg-black text-white px-4 py-2 rounded"
        >
        {updateMutation.isPending?'updating...':addMutation.isPending ? 'Adding...': editingProduct?'update product': 'Add Product'}
        </button>       


        
        </div>
        </form>

        <button
        onClick={() => setShowForm(false)}
        className="text-red-600 mt-3"
        >
        Close
        </button>
    </div>
    )}

    <div className="bg-white border border-[#E8E0D9] rounded-xl
        overflow-hidden mt-6">
        <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead className="bg-[#F5F1EC] text-[#6B5B50]">
          <tr className="bg-gray-100 text-left">
            <th className="px-6 py-4 text-sm font-semibold whitespace-nowrap">Image</th>
            <th className="px-6 py-4 text-sm font-semibold whitespace-nowrap">Product</th>
            <th className="px-6 py-4 text-sm font-semibold whitespace-nowrap">Category</th>
            <th className="px-6 py-4 text-sm font-semibold whitespace-nowrap">Price</th>
            <th className="px-6 py-4 text-sm font-semibold whitespace-nowrap">Stock</th>
            <th className="px-6 py-4 text-sm font-semibold whitespace-nowrap">Actions</th>
          </tr>
        </thead>

        <tbody>
            {finalProducts.length === 0 && (
            <tr>
                <td colSpan="6" className="text-center p-6 text-gray-500">
                No products found.
                </td>
            </tr>
            )}
          {finalProducts.map(product => (
            <tr key={product.id} className="border-t border-[#EEE8E2] hover:bg-[#FAF8F5] transition-colors">
              <td className="px-6 py-4 text-sm text-[#403A35] whitespace-nowrap">
                <img
                  src={product.images?.[0]?.replace('/public','')}
                  alt={product.name}
                  className="w-12 h-12 object-cover rounded"
                />
              </td>

              <td className="px-6 py-4 text-m text-[#403A35] whitespace-nowrap">{product.name}</td>
              <td className="px-6 py-4 text-sm text-[#403A35] whitespace-nowrap">{product.category}</td>
              <td className="px-6 py-4 text-sm text-[#403A35] whitespace-nowrap">₹{product.price}</td>
              <td className="px-6 py-4 text-sm text-[#403A35] whitespace-nowrap">{product.stock}</td>

              <td className="px-6 py-4 text-sm text-[#403A35] whitespace-nowrap">

              <div className="flex items-center gap-2">
  
                <button
                className="px-3 py-1.5 text-sm font-medium
                text-[#806B5B] bg-[#F5F0EB] rounded-md
                hover:bg-[#E9DED4] transition"
                onClick={() => {
                    setEditingProduct(product)

                    setFormData({
                    name: product.name,
                    category: product.category,
                    price: product.price,
                    originalPrice: product.originalPrice,
                    stock: product.stock,
                    image: product.images?.[0] || '',
                    description: product.description,
                    })

                    setShowForm(true)
                }}
                >
                Edit
                </button>

                <button 
                className="px-3 py-1.5 text-sm font-medium
                text-[#B45D50] bg-[#FBEFEC] rounded-md
                hover:bg-[#F5DEDA] transition"
                onClick={()=>{
                    if (window.confirm('Are you sure you want to delete this product?')) {
                        deleteMutation.mutate(product.id)
                    }
                }}
                >
                  Delete
                </button>
            </div>

              </td>
            </tr>

          ))}


        </tbody>
      </table>
      </div>
{hasNextPage && (
  <div className="flex justify-center mt-6">
    <div
    ref={observerRef}
    className="text-center mt-6 p-4"
    >
    {isFetchingNextPage && <p>Loading more products...</p>}

    {!hasNextPage && (
        <p>You have reached the end of the products.</p>
    )}
    </div>
  </div>
)}
{!hasNextPage && (
  <p className="text-center text-gray-500 mt-6">
    You have reached the end of the products.
  </p>
)}

    </div>
  </div>
)

}
export default AdminProducts