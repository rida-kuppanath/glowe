import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Products from './pages/Products'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'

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
                <h1 className="p-10 text-center text-3xl">Checkout</h1>
              </MainLayout>
            }
          />

          <Route
            path="/orders"
            element={
              <MainLayout>
                <h1 className="p-10 text-center text-3xl">My Orders</h1>
              </MainLayout>
            }
          />
        </Route>

      </Routes>
    </BrowserRouter>
  )
}

export default App