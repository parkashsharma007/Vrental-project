import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PropertyImageModal from './PropertyImageModal'

function PropertyCard({ property }) {
  const [isHovered, setIsHovered] = useState(false)
  const [showImageModal, setShowImageModal] = useState(false)
  const navigate = useNavigate()

  const handleWishlist = (e) => {
    e.stopPropagation()
    const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]')
    if (!wishlist.find(item => item.title === property.title)) {
      wishlist.push(property)
      localStorage.setItem('wishlist', JSON.stringify(wishlist))
      alert('Added to wishlist!')
    } else {
      alert('Already in wishlist!')
    }
  }

  const handleCardClick = () => {
    navigate(`/property/${property.id || property.title}`)
  }

  const handleImageClick = (e) => {
    e.stopPropagation()
    if (property.image || property.images) {
      setShowImageModal(true)
    }
  }

  return (
    <div 
      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
      onClick={handleCardClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {property.image && (
        <div 
          className="h-48 sm:h-56 md:h-48 overflow-hidden relative group cursor-pointer"
          onClick={handleImageClick}
        >
          <img 
            src={property.image} 
            alt={property.title} 
            className={`w-full h-full object-cover transition-transform duration-300 ${isHovered ? 'scale-110' : 'scale-100'}`}
          />
          <div className={`absolute inset-0 bg-black transition-opacity duration-300 ${isHovered ? 'opacity-20' : 'opacity-0'}`}></div>
          <div className={`absolute top-2 right-2 transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
            <button
              onClick={(e) => {
                e.stopPropagation()
                handleWishlist(e)
              }}
              className="bg-white rounded-full p-2 shadow-lg hover:bg-red-50 transition z-10"
            >
              <svg className="w-5 h-5 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="bg-white bg-opacity-80 rounded-full p-3">
              <svg className="w-8 h-8 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
              </svg>
            </div>
          </div>
        </div>
      )}
      <PropertyImageModal 
        property={property} 
        isOpen={showImageModal} 
        onClose={() => setShowImageModal(false)} 
      />
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-800 mb-2 hover:text-vrental-blue transition">{property.title}</h3>
        {property.description && (
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">{property.description}</p>
        )}
        <div className="space-y-2 mb-3">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="line-clamp-1">{property.location}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <svg className="w-4 h-4 text-yellow-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span>Rating: {property.rating || 0}</span>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="text-xl font-bold text-gray-800">
            ₹{property.price}/month
          </div>
          <button 
            onClick={handleWishlist}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-red-50 hover:border-red-300 hover:text-red-600 transition w-full sm:w-auto justify-center"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            <span className="text-sm sm:text-base">Add To Wishlist</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default PropertyCard

