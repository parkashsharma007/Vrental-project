import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import SearchFilter from '../components/SearchFilter'
import PropertyCard from '../components/PropertyCard'

function SearchPage() {
  const [searchParams] = useSearchParams()
  const [properties] = useState([
    {
      title: 'Shanti Residency, 169',
      description: '1. Extra light charges 2. Mess facility 3. Cleaning facility 4. Laundry facility',
      location: 'Plot no. 169, old Rajeev Gandhi, Kota, RAJASTHAN',
      rating: 4,
      price: 18000,
      image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=300&fit=crop'
    },
    {
      title: 'Suman Villa',
      description: '4000 Sqr Feet Area for Commercial and Semi-Commercial Activity. In Chirawa - Jhunjhunu',
      location: 'Plot No. 52, Hanuman Vatika, Station Road, Chirawa, Jhunjhunu, Rajasthan, 333026',
      rating: 4,
      price: 25000,
      image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=400&h=300&fit=crop'
    },
    {
      title: 'Shree Kesher Residency',
      description: 'Ac rooms with balcony:- 4500/- Ac rooms without balcony:- 4000/- Non ac rooms with balcony:- 4000/- Non ac rooms without balcony:- 3500/-',
      location: '47, RAJEEV GANDHI NAGAR., KOTA, RAJASTHAN, 324005',
      rating: 0,
      price: 4500,
      image: 'https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=400&h=300&fit=crop'
    },
    {
      title: 'BALAJI PG',
      description: 'Single seater room for boys. Facilities 1. Mess fees included 2. Cleaning facilities 3. Laundry facilities',
      location: 'Keshavpura balakund near Balaji temple, Kota, Rajasthan 324009',
      rating: 5,
      price: 7000,
      image: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=400&h=300&fit=crop'
    },
    {
      title: 'Samagra Villa',
      description: 'Park facing accommodation with 24 hours uninterrupted water, light and wifi availability',
      location: 'Vigyan Nagar, Kota, Rajasthan',
      rating: 5,
      price: 6000,
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop'
    },
    {
      title: '812 c shreenath puram',
      description: 'Nearest to RTU, front of park, greenery all around for single and double both',
      location: 'Shreenath Puram, Kota, Rajasthan',
      rating: 4,
      price: 5000,
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop'
    },
    {
      title: 'H.NO.11/21',
      description: 'Two rooms, kitchen & lat-Bath. Light charges extra.',
      location: 'Swami Vivekanand Nagar, Kota, Rajasthan, 324010',
      rating: 5,
      price: 6200,
      image: 'https://images.unsplash.com/photo-1502672260256-1c1ef2d93688?w=400&h=300&fit=crop'
    },
    {
      title: 'kenty flats',
      description: 'flats at best price.',
      location: 'vigyan nagar, kota, kota, RAJASTHAN, 324010',
      rating: 3,
      price: 18000,
      image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400&h=300&fit=crop'
    },
    {
      title: 'lucky house',
      description: 'fully furnished for you.',
      location: 'nya pura, kota, rajasthan, 324010',
      rating: 3,
      price: 25000,
      image: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=400&h=300&fit=crop'
    },
    {
      title: 'ganga niwas',
      description: 'live without disturbance.',
      location: 'kunhadi,, kota, RAJASTHAN, 324010',
      rating: 1,
      price: 15000,
      image: 'https://images.unsplash.com/photo-1560448075-cbc16ba4ae9f?w=400&h=300&fit=crop'
    }
  ])

  const handleSearch = (filters) => {
    console.log('Search filters:', filters)
  }

  const initialType = searchParams.get('type') || 'all'

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <SearchFilter onSearch={handleSearch} />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {properties.map((property, index) => (
            <PropertyCard key={index} property={property} />
          ))}
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default SearchPage

