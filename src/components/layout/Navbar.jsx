import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../../redux/authSlice'
import {Link} from 'react-router-dom'

function Navbar() {
  const dispatch = useDispatch()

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
    <nav className="flex items-center justify-between bg-white px-8 py-4 shadow-sm">

      <Link to='/' className="text-2xl font-semibold tracking-widest">
      GLOWÉ
      </Link>  

       <div className="flex items-center gap-6">

        <Link to="/" className="text-sm hover:text-[#8A7565]">
          Home
        </Link>

        <Link to="/products" className="text-sm hover:text-[#8A7565]">
          Shop
        </Link>

        <Link to="/wishlist">Wishlist</Link>

        <Link to="/cart" className="text-sm hover:text-[#8A7565]">
          Cart ({cartCount})
        </Link>

        {isAuthenticated ? (
          <>
            <span className="text-sm">
              Welcome, {user.name}
            </span>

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