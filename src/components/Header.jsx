import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getUserFromLocalStorage } from '../utils/auth'

function Header() {
  const [showDropdown, setShowDropdown] = useState(false)
  const [showMobileMenu, setShowMobileMenu] = useState(false)
  const [userInitials, setUserInitials] = useState('U')

  useEffect(() => {
    const user = getUserFromLocalStorage()
    if (user?.name) {
      const initials = user.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()
      setUserInitials(initials)
    }
  }, [])

  return (
    <header className="bg-white shadow-sm relative">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">V</span>
            </div>
            <span className="text-vrental-blue font-bold text-xl sm:text-2xl">V-RENTAL</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-gray-700 hover:text-vrental-blue transition">Home</Link>
            <Link to="/category/room" className="text-gray-700 hover:text-vrental-blue transition">Rooms</Link>
            <Link to="/category/hostel" className="text-gray-700 hover:text-vrental-blue transition">Hostels</Link>
            <Link to="/category/pg" className="text-gray-700 hover:text-vrental-blue transition">P-G</Link>
            <Link to="/category/flat" className="text-gray-700 hover:text-vrental-blue transition">Flats</Link>
            <Link to="/category/co-living" className="text-gray-700 hover:text-vrental-blue transition">Co-Living</Link>
            <Link to="/shop" className="text-gray-700 hover:text-vrental-blue transition">Shop</Link>
          </nav>

          <div className="flex items-center gap-4">
            <Link to="/wishlist" className="text-gray-700 hover:text-vrental-blue transition">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </Link>
            <div className="relative">
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="w-10 h-10 bg-vrental-blue rounded-full flex items-center justify-center text-white font-semibold hover:bg-blue-600 transition"
              >
                {userInitials}
              </button>
              {showDropdown && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                  <Link to="/profile" className="flex items-center gap-3 px-4 py-2 hover:bg-gray-50 transition">
                    <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    <span className="text-gray-700">Profile</span>
                  </Link>
                  <Link to="/search" className="flex items-center gap-3 px-4 py-2 hover:bg-gray-50 transition">
                    <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                    <span className="text-gray-700">Registration</span>
                  </Link>
                  <Link to="/wishlist" className="flex items-center gap-3 px-4 py-2 hover:bg-gray-50 transition">
                    <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    <span className="text-gray-700">Wishlist</span>
                  </Link>
                  <button 
                    onClick={() => {
                      localStorage.removeItem('user')
                      localStorage.removeItem('wishlist')
                      window.location.href = '/login'
                    }}
                    className="flex items-center gap-3 px-4 py-2 hover:bg-gray-50 transition w-full text-left"
                  >
                    <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                    <span className="text-gray-700">Logout</span>
                  </button>
                </div>
              )}
            </div>
            <button
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className="md:hidden text-gray-700"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
        
        {showMobileMenu && (
          <nav className="md:hidden mt-4 pb-4 border-t pt-4">
            <div className="flex flex-col gap-3">
              <Link to="/" className="text-gray-700 hover:text-vrental-blue transition py-2">Home</Link>
              <Link to="/category/room" className="text-gray-700 hover:text-vrental-blue transition py-2">Rooms</Link>
              <Link to="/category/hostel" className="text-gray-700 hover:text-vrental-blue transition py-2">Hostels</Link>
              <Link to="/category/pg" className="text-gray-700 hover:text-vrental-blue transition py-2">P-G</Link>
              <Link to="/category/flat" className="text-gray-700 hover:text-vrental-blue transition py-2">Flats</Link>
              <Link to="/category/co-living" className="text-gray-700 hover:text-vrental-blue transition py-2">Co-Living</Link>
              <Link to="/shop" className="text-gray-700 hover:text-vrental-blue transition py-2">Shop</Link>
            </div>
          </nav>
        )}
      </div>
      {showDropdown && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowDropdown(false)}
        />
      )}
    </header>
  )
}

export default Header

