import { useParams } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import SearchFilter from '../components/SearchFilter'
import PropertyCard from '../components/PropertyCard'

function CategoryPage() {
  const { category } = useParams()
  
  const allProperties = {
    room: [
      {
        id: 'r1',
        title: 'Somani House',
        description: 'Only for Vegetarian, also available for family and students',
        location: '29, MANDIDEEP NAGAR, Kota, Rajasthan, 324008',
        rating: 4,
        price: 9000,
        image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=300&fit=crop'
      },
      {
        id: 'r2',
        title: 'BALAJI PG',
        description: 'Double seater room for boys. Facilities-1. Mess facility is also available with extra charges 2. Cleaning facilities available. 3. Laundry facilities.',
        location: 'Keshavpura Balakund, near balaji temple, kota, Rajasthan, 324009',
        rating: 4,
        price: 9000,
        image: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=400&h=300&fit=crop'
      },
      {
        id: 'r3',
        title: 'Green house',
        description: 'Perfect place for students',
        location: 'Shyam Nagar, gali no 3, opposite to Akelgarh, Kota, Rajasthan, 324010',
        rating: 4,
        price: 2000,
        image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop'
      },
      {
        id: 'r4',
        title: 'Boss Studio Apartment',
        description: '1 Room Set Available for Rent - Fully Furnished',
        location: 'K 1944, Street 68/4, K block, Mahipalpur, NEW DELHI, DELHI, 110070',
        rating: 4,
        price: 9999,
        image: 'https://images.squarespace-cdn.com/content/v1/56dfd5cc9f7266ed7f04b64d/1585743751085-N2317B7K3I2YBZHPHENO/image-asset.jpeg'
      },
      {
        id: 'r5',
        title: 'Comfort Room',
        description: 'Single room with attached bathroom',
        location: 'Vigyan Nagar, Kota, Rajasthan',
        rating: 5,
        price: 7000,
        image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop'
      },
      {
        id: 'r6',
        title: 'Student Room',
        description: 'Perfect for students near coaching centers',
        location: 'Talwandi, Kota, Rajasthan',
        rating: 4,
        price: 6000,
        image: 'https://www.houzlook.com/assets/images/upload/Rooms/Bed%20Rooms/View_01-20200822103638797.jpg'
      }
    ],
    hostel: [
      {
        id: 'h1',
        title: 'Modern Hostel',
        description: 'Well-maintained hostel with all facilities',
        location: 'Rajeev Gandhi Nagar, Kota, Rajasthan',
        rating: 5,
        price: 8000,
        image: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=400&h=300&fit=crop'
      },
      {
        id: 'h2',
        title: 'Student Hostel',
        description: 'Perfect for students with mess facility',
        location: 'Vigyan Nagar, Kota, Rajasthan',
        rating: 4,
        price: 7000,
        image: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/525325218.jpg?k=0d067d70cd2729dce82c1957e8f1b89685d4f42b3f5f407aa5ec829e7e2e5777&o='
      },
      {
        id: 'h3',
        title: 'Premium Hostel',
        description: 'AC rooms with modern amenities',
        location: 'Mahaveer Nagar, Kota, Rajasthan',
        rating: 5,
        price: 10000,
        image: 'https://i0.wp.com/cuap.ac.in/wp-content/uploads/2025/05/Hostel-Room-scaled.jpg?fit=2560%2C1707&ssl=1'
      },
      {
        id: 'h4',
        title: 'Boys Hostel',
        description: 'Separate hostel for boys with security',
        location: 'Talwandi, Kota, Rajasthan',
        rating: 4,
        price: 7500,
        image: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=400&h=300&fit=crop'
      }
    ],
    pg: [
      {
        id: 'p1',
        title: 'Comfortable PG',
        description: 'Single and double seater rooms available',
        location: 'Mahaveer Nagar, Kota, Rajasthan',
        rating: 4,
        price: 6000,
        image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop'
      },
      {
        id: 'p2',
        title: 'Premium PG',
        description: 'AC rooms with all modern amenities',
        location: 'Talwandi, Kota, Rajasthan',
        rating: 5,
        price: 10000,
        image: 'https://www.orchidhotel.com/static/website/images/sliders/orchid-hotels/hotels/mumbai-vile-parle/home-page/slider/slider1.webp'
      },
      {
        id: 'p3',
        title: 'Girls PG',
        description: 'Safe and secure PG for girls',
        location: 'Vigyan Nagar, Kota, Rajasthan',
        rating: 5,
        price: 9000,
        image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400&h=300&fit=crop'
      },
      {
        id: 'p4',
        title: 'Boys PG',
        description: 'Well-maintained PG for boys',
        location: 'Rajeev Gandhi Nagar, Kota, Rajasthan',
        rating: 4,
        price: 7000,
        image: 'https://5.imimg.com/data5/TX/IK/UM/SELLER-103643985/e458ec9e-3357-45f5-8791-0dd3caf58105-500x500.jpg'
      }
    ],
    flat: [
      {
        id: 'f1',
        title: '2 BHK Flat',
        description: 'Fully furnished flat with modern amenities',
        location: 'Landmark Area, Kota, Rajasthan',
        rating: 5,
        price: 25000,
        image: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=400&h=300&fit=crop'
      },
      {
        id: 'f2',
        title: '1 BHK Flat',
        description: 'Compact and comfortable living space',
        location: 'Vigyan Nagar, Kota, Rajasthan',
        rating: 4,
        price: 18000,
        image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400&h=300&fit=crop'
      },
      {
        id: 'f3',
        title: '3 BHK Flat',
        description: 'Spacious flat perfect for families',
        location: 'Talwandi, Kota, Rajasthan',
        rating: 5,
        price: 35000,
        image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=300&fit=crop'
      },
      {
        id: 'f4',
        title: 'Studio Flat',
        description: 'Modern studio apartment',
        location: 'Mahaveer Nagar, Kota, Rajasthan',
        rating: 4,
        price: 15000,
        image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=400&h=300&fit=crop'
      }
    ],
    'co-living': [
      {
        id: 'c1',
        title: 'Co-Living Space',
        description: 'Shared living with all facilities',
        location: 'RK Puram, Kota, Rajasthan',
        rating: 4,
        price: 12000,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbZM1PUmedYqjbLbCcAZevsbgfnC1UWf5OJg&s'
      },
      {
        id: 'c2',
        title: 'Modern Co-Living',
        description: 'Fully furnished co-living space',
        location: 'Vigyan Nagar, Kota, Rajasthan',
        rating: 5,
        price: 15000,
        image: 'https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=400&h=300&fit=crop'
      },
      {
        id: 'c3',
        title: 'Premium Co-Living',
        description: 'Luxury co-living with all amenities',
        location: 'Talwandi, Kota, Rajasthan',
        rating: 5,
        price: 18000,
        image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop'
      }
    ]
  }

  const categoryTitles = {
    room: 'ROOMS',
    hostel: 'HOSTELS',
    pg: 'PG',
    flat: 'FLATS',
    'co-living': 'CO-LIVING'
  }

  const properties = allProperties[category] || []
  const categoryTitle = categoryTitles[category] || 'PROPERTIES'

  const handleSearch = (filters) => {
    console.log('Search filters:', filters)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-6 text-center">{categoryTitle}</h1>
        <SearchFilter onSearch={handleSearch} />
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default CategoryPage



