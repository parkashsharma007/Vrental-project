import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { getUserFromLocalStorage } from '../utils/auth'

function Profile() {
  const [showDropdown, setShowDropdown] = useState(false)
  const [user, setUser] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const savedUser = getUserFromLocalStorage()
    if (savedUser) {
      setUser(savedUser)
    } else {
      navigate('/login')
    }
  }, [navigate])

  return (
    <div className="min-h-screen bg-pink-50">
      <Header />
      
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="bg-gradient-to-r from-blue-400 to-cyan-500 h-32 flex items-center justify-center">
              <div className="w-24 h-24 bg-vrental-teal rounded-full flex items-center justify-center text-white text-2xl font-bold">
                {user?.name ? user.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() : 'U'}
              </div>
            </div>
            
            <div className="p-6">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">{user?.name || 'User'}</h2>
              <p className="text-gray-600 mb-6"># {user?.userId || ''}</p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span className="text-gray-700">Age</span>
                  <span className="text-gray-500">{user?.age || ''} years</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className="text-gray-700">Profession</span>
                  <span className="text-gray-500">{user?.profession || ''}</span>
                </div>
              </div>
              
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 bg-vrental-blue rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">i</span>
                  </div>
                  <span className="text-gray-700 font-semibold">About</span>
                </div>
                <p className="text-gray-500">{user?.bio || 'No bio provided'}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-cyan-400 to-blue-500 py-8 px-6 rounded-lg mt-8">
            <div className="flex flex-col md:flex-row gap-4 justify-center mb-6">
              <button className="bg-white border-2 border-vrental-blue text-vrental-blue px-6 py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-blue-50 transition">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                Edit Profile
              </button>
              <button className="bg-white border-2 border-vrental-blue text-vrental-blue px-6 py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-blue-50 transition">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                Apartments
              </button>
            </div>
            <h3 className="text-3xl font-bold text-gray-800 text-center">Apartments</h3>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default Profile

