import { useState } from 'react'

function SearchFilter({ onSearch }) {
  const [district, setDistrict] = useState('')
  const [propertyType, setPropertyType] = useState('all')
  const [sortBy, setSortBy] = useState('')

  const districts = [
    'Select District',
    'Kota',
    'Jaipur',
    'Udaipur',
    'Jodhpur',
    'Ajmer',
    'Bikaner',
    'Bhilwara',
    'Alwar',
    'Sikar',
    'Pali',
    'Bharatpur',
    'Sri Ganganagar',
    'Tonk',
    'Jhalawar',
    'Barmer',
    'Dausa',
    'Banswara',
    'Jaisalmer',
    'Nagaur',
    'Chittorgarh',
    'Hanumangarh',
    'Karauli',
    'Dholpur',
    'Rajsamand',
    'Bundi',
    'Sawai Madhopur',
    'Dungarpur',
    'Pratapgarh',
    'Sirohi',
    'Jalore',
    'Baran',
    'Churu',
    'Jhunjhunu',
    'Other'
  ]

  const propertyTypes = [
    'All',
    'Room',
    'Hostel',
    'PG',
    'Flat',
    'Co-Living',
    'Shop',
    'Commercial'
  ]

  const sortOptions = [
    'Sort by',
    'Price: Low to High',
    'Price: High to Low',
    'Rating: High to Low',
    'Newest First',
    'Oldest First'
  ]

  const handleSearch = () => {
    onSearch({
      district,
      propertyType,
      sortBy
    })
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Find Your Perfect Apartment</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <select
          value={district}
          onChange={(e) => setDistrict(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-vrental-blue"
        >
          {districts.map((d) => (
            <option key={d} value={d === 'Select District' ? '' : d}>
              {d}
            </option>
          ))}
        </select>

        <select
          value={propertyType}
          onChange={(e) => setPropertyType(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-vrental-blue"
        >
          {propertyTypes.map((type) => (
            <option key={type} value={type.toLowerCase()}>
              {type}
            </option>
          ))}
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-vrental-blue"
        >
          {sortOptions.map((option) => (
            <option key={option} value={option === 'Sort by' ? '' : option}>
              {option}
            </option>
          ))}
        </select>

        <button
          onClick={handleSearch}
          className="bg-vrental-blue text-white px-6 py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-blue-600 transition"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          Search
        </button>
      </div>
    </div>
  )
}

export default SearchFilter



