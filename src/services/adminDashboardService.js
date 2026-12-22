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


const recentOrders = [...orders.data]
  .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  .slice(0, 5)

  
const salesOverview = []

for (let i = 6; i >= 0; i--) {
  const date = new Date()
  date.setDate(date.getDate() - i)

  const dateKey = date.toLocaleDateString('en-CA')

  const dailyRevenue = orders.data
    .filter((order) => {
      const orderDate = new Date(order.createdAt)
        .toLocaleDateString('en-CA')

      return (
        orderDate === dateKey &&
        order.status !== 'cancelled'
      )
    })
    .reduce((total, order) => total + order.total, 0)

  salesOverview.push({
    date: date.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
    }),
    revenue: dailyRevenue,
  })
}



const categorySales = {}

orders.data
  .filter((order) => order.status !== 'cancelled')
  .forEach((order) => {
    order.items.forEach((item) => {
      const category = item.category || 'Other'

      if (!categorySales[category]) {
        categorySales[category] = 0
      }

      categorySales[category] += item.price * item.quantity
    })
  })

const salesByCategory = Object.entries(categorySales).map(
  ([category, revenue]) => ({
    category,
    revenue,
  })
)


  return {
    totalProducts: products.data.length,
    totalUsers: users.data.length,
    totalOrders: orders.data.length,
    totalRevenue,
    recentOrders,
    salesOverview,
    salesByCategory,
  }
}