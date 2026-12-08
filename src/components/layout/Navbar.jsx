import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../../redux/authSlice'
import {Link} from 'react-router-dom'
import { useState } from 'react'

function Navbar() {
  const dispatch = useDispatch()

  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const user = useSelector((state) => state.auth.user)
  const isAuthenticated = useSelector(
    (state)=>state.auth.isAuthenticated
  )
  const cartItems = useSelector((state) => state.cart.items)

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  )

  const handleLogout = () => {
    localStorage.removeItem('user')
    dispatch(logout())
  }

  return (
    <nav className="relative flex items-center justify-between bg-white px-8 py-4 shadow-sm">

      <Link to='/' className="text-2xl font-semibold tracking-widest">
      GLOWÉ
      </Link> 

      <button
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        className="text-2xl md:hidden"
      >
        {isMenuOpen ? '✕' : '☰'}
      </button>

       <div
        className={`${
          isMenuOpen ? 'flex' : 'hidden'
        } absolute left-0 top-16 z-40 w-full flex-col items-start gap-5 bg-white p-6 shadow-md md:static md:flex md:w-auto md:flex-row md:items-center md:bg-transparent md:p-0 md:shadow-none`}
      >

        <Link to="/"
         className="text-sm hover:text-[#8A7565]"
         onClick={() => setIsMenuOpen(false)}
         >
          Home
        </Link>

        <Link to="/products" 
        className="text-sm hover:text-[#8A7565]" 
        onClick={() => setIsMenuOpen(false)}
        >
          Shop
        </Link>

        <Link to="/wishlist"
        className="text-sm hover:text-[#8A7565]" 
        onClick={() => setIsMenuOpen(false)}
        >Wishlist</Link>

        <Link to="/cart" 
        className="text-sm hover:text-[#8A7565]"
         onClick={() => setIsMenuOpen(false)}
        >
          Cart ({cartCount})
        </Link>

        {isAuthenticated ? (
          <>
           <div className="relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="text-sm hover:text-[#8A7565]"
              >
                Welcome, {user.name} ▼
              </button>

              {isDropdownOpen && (
                <div className="absolute right-0 z-50 mt-3 w-48 rounded-md bg-white py-2 shadow-lg">
                  <Link
                    to="/profile"
                    onClick={() => {
                      setIsDropdownOpen(false)
                      setIsMenuOpen(false)
                    }}
                    className="block px-4 py-2 text-sm hover:bg-[#F8F5F0]"
                  >
                    My Profile</Link>

                  <Link
                    to="/orders"
                    onClick={() => setIsDropdownOpen(false)}
                    className="block px-4 py-2 text-sm hover:bg-[#F8F5F0]"
                  >
                    My Orders
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="block w-full px-4 py-2 text-left text-sm hover:bg-[#F8F5F0]"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>

            <button
              onClick={handleLogout}
              className="rounded-md bg-[#292725] px-4 py-2 text-sm text-white hover:bg-[#8A7565]"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="text-sm hover:text-[#8A7565]">
              Login
            </Link>

            <Link to="/register" className="text-sm hover:text-[#8A7565]">
              Register
            </Link>
          </>
        )}


        </div>    
    </nav>
  )
}

export default Navbar