import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../../redux/authSlice'
import {Link} from 'react-router-dom'
import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { getCart } from '../../services/cartService'

function Navbar() {
  const dispatch = useDispatch()

  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const user = useSelector((state) => state.auth.user)
  const isAuthenticated = useSelector(
    (state)=>state.auth.isAuthenticated
  )
const { data: cart } = useQuery({
  queryKey: ['cart', user?.id],
  queryFn: () => getCart(user.id),
  enabled: !!user?.id,
})

const cartCount = cart?.items?.reduce(
  (total, item) => total + item.quantity,
  0
) || 0

 

  const handleLogout = () => {
    localStorage.removeItem('user')
    dispatch(logout())
  }

  
  return (
    <nav className="sticky top-0 z-50 border-b border-[#E8DFD5] bg-[#F8F5F0]/95 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10">

        {/* Brand */}
        <Link
          to="/"
          onClick={() =>{
            setIsDropdownOpen(false)
            setIsMenuOpen(false)} }
          className="group flex flex-col"
        >
          <span className="font-serif text-3xl font-semibold tracking-[0.18em] text-[#292725] transition group-hover:text-[#8A7565]">
            GLOWÉ
          </span>
          <span className="mt-0.5 text-[9px] tracking-[0.32em] text-[#8A7565]">
            SKINCARE, SIMPLIFIED
          </span>
        </Link>

        {/* Mobile menu button */}
        <button
          onClick={() =>{
            setIsDropdownOpen(false)
            setIsMenuOpen(!isMenuOpen)} }
          className="text-2xl text-[#292725] md:hidden"
          aria-label="Toggle navigation menu"
        >
          {isMenuOpen ? '✕' : '☰'}
        </button>

        {/* Navigation */}
        <div
          className={`${
            isMenuOpen ? 'flex' : 'hidden'
          } absolute left-0 top-full w-full flex-col gap-6 border-b border-[#E8DFD5] bg-[#F8F5F0] px-6 py-7 shadow-md md:static md:flex md:w-auto md:flex-row md:items-center md:gap-8 md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
        >
          <Link to="/"
          onClick={() =>{
            setIsDropdownOpen(false)
            setIsMenuOpen(false)} }
            className="text-sm tracking-wide text-[#292725] transition hover:text-[#8A7565]">
            Home
          </Link>

          <Link to="/products" 
          onClick={() =>{
            setIsDropdownOpen(false)
            setIsMenuOpen(false)} }
            className="text-sm tracking-wide text-[#292725] transition hover:text-[#8A7565]">
            Shop
          </Link>

          {/* Wishlist icon */}
          <Link
            to="/wishlist"
          onClick={() =>{
            setIsDropdownOpen(false)
            setIsMenuOpen(false)} }
            aria-label="Wishlist"
            className="relative text-[#292725] transition hover:text-[#8A7565]"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="21"
              height="21"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
            </svg>
          </Link>

          {/* Shopping bag icon */}
          <Link
            to="/cart"
            onClick={() => setIsMenuOpen(false)}
            aria-label="Shopping bag"
            className="relative text-[#292725] transition hover:text-[#8A7565]"
          >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>

            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#292725] text-[10px] text-white">
                {cartCount}
              </span>
            )}
          </Link>

          {isAuthenticated ? (
            <>
              <div className="relative">

              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="text-[#292725] transition hover:text-[#8A7565]"
                aria-label="My account"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="23"
                  height="23"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="8" r="4" />
                  <path d="M5 21a7 7 0 0 1 14 0" />
                </svg>
              </button>

              {isDropdownOpen && (
                <div className="absolute right-0 z-50 mt-4 w-52 border border-[#E8DFD5] bg-white py-2 shadow-lg">

                  {/* User name */}
                  <div className="border-b border-[#E8DFD5] px-5 py-3">
                    <p className="text-xs text-[#8A7565]">Welcome back</p>
                    <p className="mt-1 font-medium text-[#292725]">
                      {user?.name}
                    </p>
                  </div>

                  <Link
                    to="/profile"
                    onClick={() => {
                      setIsDropdownOpen(false)
                      setIsMenuOpen(false)
                    }}
                    className="block px-5 py-3 text-sm hover:bg-[#F8F5F0]"
                  >
                    My Profile
                  </Link>

                  <Link
                    to="/orders"
                    onClick={() => {
                      setIsDropdownOpen(false)
                      setIsMenuOpen(false)
                    }}
                    className="block px-5 py-3 text-sm hover:bg-[#F8F5F0]"
                  >
                    My Orders
                  </Link>

                  <button
                    onClick={() => {
                      handleLogout()
                      setIsDropdownOpen(false)
                      setIsMenuOpen(false)
                    }}
                    className="w-full border-t border-[#E8DFD5] px-5 py-3 text-left text-sm text-red-700 hover:bg-[#F8F5F0]"
                  >
                    Logout
                  </button>

                </div>
              )}
            </div>

            </>
          ) : (
            <>
              <Link to="/login"
                onClick={() =>{
                  setIsDropdownOpen(false)
                  setIsMenuOpen(false)} }
                className="text-sm tracking-wide text-[#292725] hover:text-[#8A7565]">
                Login
              </Link>

              <Link to="/register" 
                onClick={() =>{
                  setIsDropdownOpen(false)
                  setIsMenuOpen(false)} }
                className="border border-[#292725] px-5 py-2.5 text-xs tracking-widest text-[#292725] transition hover:bg-[#292725] hover:text-white">
                REGISTER
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )

}

export default Navbar