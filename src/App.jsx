import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Products from './pages/Products'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Orders from './pages/Orders'
import Wishlist from './pages/Wishlist'

import MainLayout from './layouts/MainLayout'
import ProtectedRoute from './routes/ProtectedRoute'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <MainLayout>
              <Home />
            </MainLayout>
          }
        />

        <Route
          path="/login"
          element={
            <MainLayout>
              <Login />
            </MainLayout>
          }
        />

        <Route
          path="/register"
          element={
            <MainLayout>
              <Register />
            </MainLayout>
          }
        />

          <Route 
            path='/products'
            element={
            <MainLayout>
            <Products />
            </MainLayout>
          }
          />

         <Route
          path="/products/:id"
          element={
              <MainLayout>
               <ProductDetails />
              </MainLayout>
          }
          /> 

         <Route
            path="/wishlist"
            element={<MainLayout><Wishlist /></MainLayout>}
          /> 

        <Route element={<ProtectedRoute/>}>
           <Route
            path="/cart"
            element={
              <MainLayout>
                 <Cart/>
              </MainLayout>
            }
          />

          <Route
            path="/checkout"
            element={
              <MainLayout>
                <Checkout/>
              </MainLayout>
            }
          />

          <Route
            path="/orders"
            element={
              <MainLayout>
                <Orders/>
              </MainLayout>
            }
          />
        </Route>

      </Routes>
    </BrowserRouter>
  )
}

export default App