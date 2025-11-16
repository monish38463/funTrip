import { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import SearchBar from '../components/SearchBar'
import AdvancedSearch from '../components/AdvancedSearch'
import BenefitsSection from '../components/BenefitsSection'
import CategoryCard from '../components/CategoryCard'
import DestinationList from '../components/DestinationList'
import SectionHeader from '../components/SectionHeader'
import './Home.css'

const categories = [
  { name: 'All', icon: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=100&h=100&fit=crop' },
  { name: 'Outdoors', icon: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=100&h=100&fit=crop' },
  { name: 'Food', icon: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=100&h=100&fit=crop' },
  { name: 'Culture', icon: 'https://images.unsplash.com/photo-1539650116574-75c0c6d73a6e?w=100&h=100&fit=crop' },
  { name: 'Water', icon: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=100&h=100&fit=crop' },
  { name: 'Adventure', icon: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=100&h=100&fit=crop' },
  { name: 'Nature', icon: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=100&h=100&fit=crop' }
]

function Home() {
  const [destinations, setDestinations] = useState([])
  const [filteredDestinations, setFilteredDestinations] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [sortBy, setSortBy] = useState('rating')

  // Load destinations data
  useEffect(() => {
    fetch('/data/destinations.json')
      .then(res => res.json())
      .then(data => {
        setDestinations(data)
        setFilteredDestinations(data)
      })
      .catch(err => console.error('Error loading destinations:', err))
  }, [])

  // Filter and sort destinations
  useEffect(() => {
    let filtered = [...destinations]

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(d => d.category === selectedCategory)
    }

    // Filter by search term
    if (searchTerm) {
      const term = searchTerm.toLowerCase()
      filtered = filtered.filter(d => 
        d.title.toLowerCase().includes(term) ||
        d.location.toLowerCase().includes(term) ||
        d.description.toLowerCase().includes(term)
      )
    }

    // Sort destinations
    if (sortBy === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating)
    } else if (sortBy === 'reviews') {
      filtered.sort((a, b) => b.reviews - a.reviews)
    }

    setFilteredDestinations(filtered)
  }, [destinations, searchTerm, selectedCategory, sortBy])

  // Get destinations for different sections
  const getNearYouDestinations = () => {
    return filteredDestinations.slice(0, 4)
  }

  const getWeekendGetaways = () => {
    return filteredDestinations.filter(d => 
      d.category === 'Nature' || d.category === 'Outdoors'
    ).slice(0, 4)
  }

  const getPopularPlaces = () => {
    return [...filteredDestinations]
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 4)
  }

  const handleAdvancedSearch = (searchData) => {
    if (searchData.destination) {
      setSearchTerm(searchData.destination)
    }
  }

  return (
    <div className="home">
      <Navbar />
      
      <div id="top">
        <AdvancedSearch onSearch={handleAdvancedSearch} />
      </div>

      <BenefitsSection />

      <div className="home-content">
        <div id="discover" className="categories-section">
          <div className="categories-container">
            {categories.map(cat => (
              <CategoryCard
                key={cat.name}
                category={cat.name}
                icon={cat.icon}
                isActive={selectedCategory === cat.name}
                onClick={() => setSelectedCategory(cat.name)}
              />
            ))}
          </div>
        </div>

        <div className="sort-section">
          <label htmlFor="sort-select">Sort by: </label>
          <select 
            id="sort-select"
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)}
            className="sort-select"
          >
            <option value="rating">Rating</option>
            <option value="reviews">Reviews</option>
          </select>
        </div>

        {searchTerm || selectedCategory !== 'All' ? (
          <div className="search-results-section">
            <SectionHeader 
              title="Search Results" 
              subtitle={`${filteredDestinations.length} destinations found`}
            />
            <DestinationList destinations={filteredDestinations} />
          </div>
        ) : (
          <>
            <div className="section">
              <SectionHeader 
                title="Explore Near You" 
                subtitle="Can't-miss picks near you"
              />
              <DestinationList destinations={getNearYouDestinations()} />
            </div>

            <div className="section">
              <SectionHeader 
                title="Weekend Getaways" 
                subtitle="Perfect for a short trip"
              />
              <DestinationList destinations={getWeekendGetaways()} />
            </div>

            <div className="section">
              <SectionHeader 
                title="Popular Places" 
                subtitle="Top-rated destinations"
              />
              <DestinationList destinations={getPopularPlaces()} />
            </div>
          </>
        )}

        <div id="about" className="about-section">
          <SectionHeader 
            title="About FunTrips" 
            subtitle="Your gateway to amazing destinations"
          />
          <div className="about-content">
            <p>
              FunTrips is your trusted companion for discovering incredible travel destinations around the world. 
              Whether you're looking for outdoor adventures, cultural experiences, culinary delights, or peaceful getaways, 
              we help you find the perfect place for your next journey.
            </p>
            <p>
              Explore our curated collection of destinations, read reviews from fellow travelers, and plan your next 
              unforgettable adventure with confidence.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home

