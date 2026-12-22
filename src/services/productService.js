import axios from 'axios'

const BASE_URL = 'http://localhost:3000'

export const getProducts = async () => {
  const response = await axios.get(`${BASE_URL}/products`)

  return response.data
}
export const getProduct= async(id)=>{
    const response = await axios.get(`${BASE_URL}/products/${id}`)
    
    return response.data
}

export const getProductsPage = async (page = 1) => {
  const response = await axios.get(`${BASE_URL}/products`, {
    params: {
      _page: page,
      _per_page: 8,
    },
  })

  return response.data
}

export const addProduct = async(productData)=>{
  const response = await axios.post(`${BASE_URL}/products`,productData)

  return response.data
}

export const updateProduct = async (id,productData)=>{
  const response =await axios.put(`${BASE_URL}/products/${id}`,productData)

  return response.data
}
export const deleteProduct = async (id) =>{
  const response = await axios.delete(`${BASE_URL}/products/${id}`)

  return response.data
}
export const trashProduct =async(id)=>{
 const response =await axios.patch(`${BASE_URL}/products/${id}`,{
  deleted:true,
 })
 return response.data
}
export const restoreProduct = async (id) => {
  const response = await axios.patch(`${BASE_URL}/products/${id}`, {
    deleted: false,
  })

  return response.data
}