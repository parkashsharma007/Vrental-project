import Header from '../components/Header'
import Footer from '../components/Footer'
import PropertyCard from '../components/PropertyCard'

function Home() {
  const rooms = [
    {
      title: 'Somani House',
      description: 'Only for Vegetarian, also available for family and students',
      location: '29, MANDIDEEP NAGAR, Kota, Rajasthan, 324008',
      rating: 4,
      price: 9000,
      image: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae',
      
    },
    {
      title: 'BALAJI PG',
      description: 'Double seater room for boys. Mess + Cleaning + Laundry available.',
      location: 'Keshavpura Balakund, near balaji temple, kota, Rajasthan, 324009',
      rating: 4,
      price: 9000,
      image: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c',
      
    },
    {
      title: 'Green house',
      description: 'Perfect place for students',
      location: 'Shyam Nagar, gali no 3, opposite to Akelgarh, Kota, Rajasthan, 324010',
      rating: 4,
      price: 2000,
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c',
    },
    {
      title: 'Boss Studio Apartment',
      description: '1 Room Set Available for Rent - Fully Furnished',
      location: 'K block, Mahipalpur, NEW DELHI, 110070',
      rating: 4,
      price: 9999,
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSj49j7vTzbD_axqPng8u7NqXCbp_osgsBsAg&s',    }
  ]

  const hostels = [
    {
      title: 'Modern Hostel',
      description: 'Well-maintained hostel with all facilities',
      location: 'Rajeev Gandhi Nagar, Kota, Rajasthan',
      rating: 5,
      price: 8000,
      image: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae'
    },
    {
      title: 'Student Hostel',
      description: 'Perfect for students with mess facility',
      location: 'Vigyan Nagar, Kota, Rajasthan',
      rating: 4,
      price: 7000,
      image: 'https://www.shutterstock.com/image-photo/modern-cozy-hotel-room-featuring-260nw-2532171663.jpg'
    }
  ]

  const pgs = [
    {
      title: 'Comfortable PG',
      description: 'Single and double seater rooms available',
      location: 'Mahaveer Nagar, Kota, Rajasthan',
      rating: 4,
      price: 6000,
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b'
    },
    {
      title: 'Premium PG',
      description: 'AC rooms with all modern amenities',
      location: 'Talwandi, Kota, Rajasthan',
      rating: 5,
      price: 10000,
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c'
    }
  ]

  const flats = [
    {
      title: '2 BHK Flat',
      description: 'Fully furnished flat with modern amenities',
      location: 'Landmark Area, Kota, Rajasthan',
      rating: 5,
      price: 25000,
      image: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd'
    },
    {
      title: '1 BHK Flat',
      description: 'Compact and comfortable living space',
      location: 'Vigyan Nagar, Kota, Rajasthan',
      rating: 4,
      price: 18000,
      image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af'
    }
  ]

  const coLiving = [
    {
      title: 'Co-Living Space',
      description: 'Shared living with all facilities',
      location: 'RK Puram, Kota, Rajasthan',
      rating: 4,
      price: 12000,
      image: 'https://plus.unsplash.com/premium_photo-1661964071015-d97428970584?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aG90ZWx8ZW58MHx8MHx8fDA%3D',
     
    }
  ]

  const features = [
    {
      icon: '🏠',
      title: 'Diverse Property Listings',
      description: 'Find rooms, hostels, PGs, flats, and co-living spaces all in one place'
    },
    {
      icon: '📍',
      title: 'Prime Locations',
      description: 'Properties in the best locations across the city'
    },
    {
      icon: '📶',
      title: 'Modern Amenities',
      description: 'WiFi, electricity, water, and cleaning facilities included'
    },
    {
      icon: '🛡️',
      title: 'Enhanced Security',
      description: 'Safe and secure properties with 24/7 security'
    },
    {
      icon: '📄',
      title: 'Flexible Lease Options',
      description: 'Choose from monthly, quarterly, or yearly lease options'
    },
    {
      icon: '✅',
      title: 'Hassle-Free Booking',
      description: 'Easy booking process with instant confirmation'
    }
  ]

  const testimonials = [
    {
      quote: 'I was worried about security, but I found a well-guarded apartment thanks to this platform, highly recommended for students in Kota!',
      name: 'Amit Verma',
      location: 'Rajeev Gandhi Nagar, Kota'
    },
    {
      quote: 'Great experience! Found my perfect PG within a day. The platform is very user-friendly.',
      name: 'Priya Sharma',
      location: 'Vigyan Nagar, Kota'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <section className="bg-gradient-to-r from-blue-500 to-cyan-500 py-12 sm:py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="flex justify-center">
              <div className="relative">
                <div className="w-48 h-48 sm:w-64 sm:h-64 bg-white rounded-full flex items-center justify-center shadow-2xl">
                  <div className="w-36 h-36 sm:w-48 sm:h-48 bg-blue-100 rounded-full flex items-center justify-center">
                    <div className="w-24 h-24 sm:w-32 sm:h-32 bg-pink-200 rounded-lg transform rotate-12 flex items-center justify-center">
                      <svg className="w-16 h-16 sm:w-20 sm:h-20 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">RENT IT, LIVE IT, LOVE IT</h1>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold text-gray-800">ROOM</h2>
            <a href="/category/room" className="text-vrental-blue hover:text-blue-600 transition">See all →</a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {rooms.map((room, index) => (
              <PropertyCard key={index} property={{...room, id: `r${index + 1}`}} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold text-gray-800">HOSTEL</h2>
            <a href="/category/hostel" className="text-vrental-blue hover:text-blue-600 transition">See all →</a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {hostels.map((hostel, index) => (
              <PropertyCard key={index} property={{...hostel, id: `h${index + 1}`}} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold text-gray-800">PG</h2>
            <a href="/category/pg" className="text-vrental-blue hover:text-blue-600 transition">See all →</a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pgs.map((pg, index) => (
              <PropertyCard key={index} property={{...pg, id: `p${index + 1}`}} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold text-gray-800">FLAT</h2>
            <a href="/category/flat" className="text-vrental-blue hover:text-blue-600 transition">See all →</a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {flats.map((flat, index) => (
              <PropertyCard key={index} property={{...flat, id: `f${index + 1}`}} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold text-gray-800">CO-LIVING</h2>
            <a href="/category/co-living" className="text-vrental-blue hover:text-blue-600 transition">See all →</a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {coLiving.map((space, index) => (
              <PropertyCard key={index} property={{...space, id: `c${index + 1}`}} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Our Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-6 text-center hover:shadow-lg transition-shadow">
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">What Our Users Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-md">
                <div className="text-6xl text-gray-300 mb-4">"</div>
                <p className="text-gray-700 mb-4">{testimonial.quote}</p>
                <div>
                  <p className="font-bold text-gray-800">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Home
