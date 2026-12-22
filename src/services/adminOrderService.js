import axios from 'axios'

const BASE_URL = 'http://localhost:3000'

export const getOrders = async () => {
  const response = await axios.get(`${BASE_URL}/orders`)
  return response.data
}
export const updateOrderStatus = async (id, status) => {
  const response = await axios.patch(`${BASE_URL}/orders/${id}`, {
    status,
  })

  return response.data
}
export const deleteOrder = async (id) => {
  const response = await axios.delete(`${BASE_URL}/orders/${id}`)
  return response.data
}
