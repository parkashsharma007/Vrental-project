import Header from '../components/Header'
import Footer from '../components/Footer'
import PropertyCard from '../components/PropertyCard'

function Shop() {
  const shopItems = [
    {
      id: 1,
      title: 'Furniture Set',
      description: 'Complete furniture set for your room including bed, table, and chair',
      location: 'Kota, Rajasthan',
      rating: 5,
      price: 15000,
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop'
    },
    {
      id: 2,
      title: 'Home Appliances',
      description: 'Refrigerator, Washing Machine, and other home appliances',
      location: 'Kota, Rajasthan',
      rating: 4,
      price: 25000,
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop'
    },
    {
      id: 3,
      title: 'Kitchen Essentials',
      description: 'Complete kitchen setup with all necessary items',
      location: 'Kota, Rajasthan',
      rating: 4,
      price: 8000,
      image: 'https://www.tridenthotels.com/-/media/trident-hotel/special-offers/home-special-offers-new.webp'
    },
    {
      id: 4,
      title: 'Electronics Bundle',
      description: 'TV, AC, and other electronic items',
      location: 'Kota, Rajasthan',
      rating: 5,
      price: 45000,
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop'
    },
    {
      id: 5,
      title: 'Bedding Set',
      description: 'Comfortable bedding set with mattress, pillows, and sheets',
      location: 'Kota, Rajasthan',
      rating: 4,
      price: 5000,
      image: 'https://r1imghtlak.mmtcdn.com/1f08a593-53cb-4627-99f7-20afc8e35f70.webp'
    },
    {
      id: 6,
      title: 'Study Table Set',
      description: 'Ergonomic study table with chair and lamp',
      location: 'Kota, Rajasthan',
      rating: 5,
      price: 6000,
      image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400&h=300&fit=crop'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">Shop</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {shopItems.map((item) => (
            <PropertyCard key={item.id} property={item} />
          ))}
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default Shop



