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