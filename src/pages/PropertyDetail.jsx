import { useParams, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PropertyImageModal from '../components/PropertyImageModal'

function PropertyDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [property, setProperty] = useState(null)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [showImageModal, setShowImageModal] = useState(false)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  useEffect(() => {
    const allProperties = [
      {
        id: 'r1',
        title: 'H.NO.11/21',
        type: 'FLAT',
        description: 'Two rooms, kitchen & lat-Bath. Light charges extra.',
        location: 'Swami Vivekanand Nagar, Kota, Rajasthan, 324010',
        rating: 5,
        price: 6200,
        availableFor: 'Boys',
        status: 'Available For Rent',
        facilities: ['Fan', 'Wifi'],
        furniture: ['Bed', 'Chair', 'Study Table'],
        lister: {
          name: 'RAJENDRA SINGH',
          initials: 'RS'
        },
        images: [
          'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop',
          'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800&h=600&fit=crop',
          'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop',
          'https://images.unsplash.com/photo-1502672260256-1c1ef2d93688?w=800&h=600&fit=crop',
          'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=800&h=600&fit=crop'
        ]
      },
      {
        id: 'Somani House',
        title: 'Somani House',
        type: 'ROOM',
        description: 'Only for Vegetarian, also available for family and students. This is a well-maintained property with all modern amenities.',
        location: '29, MANDIDEEP NAGAR, Kota, Rajasthan, 324008',
        rating: 4,
        price: 9000,
        availableFor: 'Boys, Girls, Family',
        status: 'Available For Rent',
        facilities: ['Fan', 'Wifi', 'Water', 'Electricity'],
        furniture: ['Bed', 'Chair', 'Table', 'Wardrobe'],
        lister: {
          name: 'SOMANI',
          initials: 'SM'
        },
        images: [
          'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop',
          'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800&h=600&fit=crop',
          'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop'
        ]
      }
    ]
    
    const found = allProperties.find(p => p.id === id || p.title === id) || allProperties[0]
    setProperty(found)
  }, [id])

  useEffect(() => {
    if (!property?.images || !Array.isArray(property.images) || property.images.length <= 1) return

    let interval
    if (isAutoPlaying) {
      interval = setInterval(() => {
        setCurrentImageIndex((prev) => {
          if (property.images.length === 0) return 0
          return (prev + 1) % property.images.length
        })
      }, 3000)
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [property, isAutoPlaying])

  if (!property) return <div>Loading...</div>

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <button 
          onClick={() => navigate(-1)}
          className="mb-6 flex items-center gap-2 text-vrental-blue hover:text-blue-600 transition"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back
        </button>

        <div className="bg-cyan-400 rounded-lg p-4 sm:p-6">
          <div className="mb-4">
            <button 
              onClick={() => navigate(-1)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg mb-2 hover:bg-blue-700 transition"
            >
              Back Menu
            </button>
            <p className="text-gray-800 font-semibold">Status: {property.status || 'Available For Rent'}</p>
          </div>

          <div className="relative h-64 sm:h-80 md:h-96 rounded-lg overflow-hidden mb-4 bg-white">
            {(property.images?.[currentImageIndex] || property.image || property.images?.[0]) && (
              <img 
                src={property.images?.[currentImageIndex] || property.image || property.images?.[0]} 
                alt={property.title || 'Property'}
                className="w-full h-full object-contain cursor-pointer"
                onClick={() => setShowImageModal(true)}
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/800x600?text=Image+Not+Found'
                }}
              />
            )}
            {property.images?.length > 1 && (
              <>
                <button
                  onClick={() => {
                    setCurrentImageIndex((prev) => (prev > 0 ? prev - 1 : property.images.length - 1))
                    setIsAutoPlaying(false)
                  }}
                  className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 hover:bg-opacity-70 text-white rounded-full p-2 transition z-10"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  onClick={() => {
                    setCurrentImageIndex((prev) => (prev < property.images.length - 1 ? prev + 1 : 0))
                    setIsAutoPlaying(false)
                  }}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 hover:bg-opacity-70 text-white rounded-full p-2 transition z-10"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-50 text-white px-3 py-1 rounded-full text-sm">
                  {currentImageIndex + 1} / {property.images.length}
                </div>
                <button
                  onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                  className="absolute top-4 left-4 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full p-2 transition z-10"
                  title={isAutoPlaying ? 'Pause slideshow' : 'Play slideshow'}
                >
                  {isAutoPlaying ? (
                    <svg className="w-5 h-5 text-gray-800" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5 text-gray-800" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                    </svg>
                  )}
                </button>
              </>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">{property.title}</h2>
                  <p className="text-gray-700">{property.type || 'PROPERTY'}</p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-gray-800">Price: ₹{property.price}/Month</p>
                </div>
              </div>
              
              <p className="text-gray-700 mb-2">Available For: {property.availableFor || 'All'}</p>
              <p className="text-gray-700 mb-4">Location: {property.location}</p>
              
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className={`w-5 h-5 ${i < property.rating ? 'text-yellow-500' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <div className="bg-white rounded-lg p-4 mb-4">
                <h3 className="font-bold text-gray-800 mb-2">Facilities:</h3>
                <div className="space-y-2">
                  {(property.facilities || []).map((facility, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <input type="checkbox" checked readOnly className="w-4 h-4" />
                      <span className="text-gray-700">{facility}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 mb-4">
                <h3 className="font-bold text-gray-800 mb-2">Furniture:</h3>
                <div className="space-y-2">
                  {(property.furniture || []).map((item, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <input type="checkbox" checked readOnly className="w-4 h-4" />
                      <span className="text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-lg p-4">
                <h3 className="font-bold text-gray-800 mb-2">Description:</h3>
                <p className="text-gray-700">{property.description}</p>
              </div>
            </div>

            <div>
              <div className="bg-white rounded-lg p-6 text-center">
                <div className="w-20 h-20 bg-vrental-blue rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                  {property.lister?.initials || 'RS'}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-6">{property.lister?.name || 'RAJENDRA SINGH'}</h3>
                
                <div className="space-y-3 mb-6">
                  <button className="w-full bg-cyan-500 text-white px-6 py-3 rounded-lg hover:bg-cyan-600 transition font-semibold">
                    Call Now
                  </button>
                  <button className="w-full bg-cyan-500 text-white px-6 py-3 rounded-lg hover:bg-cyan-600 transition font-semibold">
                    Share
                  </button>
                  <button className="w-full bg-cyan-500 text-white px-6 py-3 rounded-lg hover:bg-cyan-600 transition font-semibold">
                    Interested
                  </button>
                </div>

                <div>
                  <p className="text-gray-800 font-semibold mb-2">Rate Apartment</p>
                  <div className="flex justify-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-6 h-6 text-gray-300 hover:text-yellow-500 cursor-pointer transition" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <PropertyImageModal 
          property={property} 
          isOpen={showImageModal} 
          onClose={() => setShowImageModal(false)} 
        />
      </div>

      <Footer />
    </div>
  )
}

export default PropertyDetail


