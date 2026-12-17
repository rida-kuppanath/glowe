import { useQuery ,useInfiniteQuery, useMutation, useQueryClient} from "@tanstack/react-query";
import { getProductsPage ,deleteProduct ,addProduct , updateProduct} from "../../services/productService";
import { useState ,useRef , useEffect } from "react";


function AdminProducts(){
    const [editingProduct, setEditingProduct] = useState(null)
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
    <h1 className="text-2xl font-semibold mb-6">
      Product Management
    </h1>

    <button 
    onClick={()=> setShowForm(true)}
    className="bg-black text-white px-4 py-2 rounded">
    + Add Product
    </button>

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

    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="p-3">Image</th>
            <th className="p-3">Product</th>
            <th className="p-3">Category</th>
            <th className="p-3">Price</th>
            <th className="p-3">Stock</th>
            <th className="p-3">Actions</th>
          </tr>
        </thead>

        <tbody>
          {products.map(product => (
            <tr key={product.id} className="border-b">
              <td className="p-3">
                <img
                  src={product.images?.[0]?.replace('/public','')}
                  alt={product.name}
                  className="w-12 h-12 object-cover rounded"
                />
              </td>

              <td className="p-3">{product.name}</td>
              <td className="p-3">{product.category}</td>
              <td className="p-3">₹{product.price}</td>
              <td className="p-3">{product.stock}</td>

              <td className="p-3">
                <button
                className="text-blue-600 mr-3"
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
                className="text-red-600"
                onClick={()=>{
                    if (window.confirm('Are you sure you want to delete this product?')) {
                        deleteMutation.mutate(product.id)
                    }
                }}
                >
                  Delete
                </button>
              </td>
            </tr>

          ))}


        </tbody>
      </table>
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