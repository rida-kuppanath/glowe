import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ScrollToTop from './components/layout/ScrollToTop'

import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Products from './pages/Products'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Orders from './pages/Orders'
import Wishlist from './pages/Wishlist'
import Profile from './pages/Profile'
import AdminLogin from './pages/admin/AdminLogin'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminProtectedRoute from './routes/AdminProtectedRoute'
import AdminProducts from './pages/admin/AdminProducts'
import AdminUsers from './pages/admin/AdminUsers'
import AdminOrders from './pages/admin/AdminOrders'
import AuthStatusWatcher from './components/common/AuthStatusWatcher'

import AdminProfile from './pages/admin/AdminProfile'

import MainLayout from './layouts/MainLayout'
import AdminLayout from './layouts/AdminLayout'
import ProtectedRoute from './routes/ProtectedRoute'

function App() {
  return (
    <BrowserRouter>
    <ScrollToTop  />
    <AuthStatusWatcher />
      <Routes>
  <Route path="/" element={<MainLayout><Home /></MainLayout>}/>
  <Route path="/login" element={<MainLayout><Login /></MainLayout>}/>
  <Route path="/register" element={<MainLayout><Register /></MainLayout>}/>
  <Route path='/products' element={<MainLayout><Products /></MainLayout>}/>
  <Route path="/products/:id" element={<MainLayout><ProductDetails /></MainLayout>}/> 
  <Route path="/wishlist" element={<MainLayout><Wishlist /></MainLayout>}/> 

<Route element={<ProtectedRoute />}>
  <Route path="/cart" element={<MainLayout><Cart /></MainLayout>} />
  <Route path="/checkout" element={<MainLayout><Checkout /></MainLayout>} />
  <Route path="/orders" element={<MainLayout><Orders /></MainLayout>} />
  <Route path="/profile" element={<MainLayout><Profile /></MainLayout>} />
</Route>

  <Route path="/admin/login" element={<AdminLogin />} />
  <Route element={<AdminProtectedRoute />}>
    <Route path="/admin/dashboard" element={<AdminLayout><AdminDashboard /></AdminLayout>}/>
    <Route path="/admin/products" element={<AdminLayout><AdminProducts /></AdminLayout>} />
    <Route path="/admin/users" element={<AdminLayout><AdminUsers /></AdminLayout>} />
    <Route path="/admin/orders" element={<AdminLayout><AdminOrders /></AdminLayout>} />
    <Route path="/admin/profile" element={<AdminLayout><AdminProfile /></AdminLayout>} />
  </Route>

      </Routes>
    </BrowserRouter>
  )
}

export default App