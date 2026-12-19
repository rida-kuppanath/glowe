import axios from 'axios'

const BASE_URL = 'http://localhost:3000'

export const getDashboardStats = async () => {
  const [products, users, orders] = await Promise.all([
    axios.get(`${BASE_URL}/products`),
    axios.get(`${BASE_URL}/users`),
    axios.get(`${BASE_URL}/orders`),
  ])

  const totalRevenue = orders.data
    .filter((order) => order.status !== 'cancelled')
    .reduce((total, order) => total + order.total, 0)

  return {
    totalProducts: products.data.length,
    totalUsers: users.data.length,
    totalOrders: orders.data.length,
    totalRevenue,
  }
}