import { useParams, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import './DestinationDetails.css'

function DestinationDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [destination, setDestination] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Load destinations data
    fetch('/data/destinations.json')
      .then(res => res.json())
      .then(data => {
        const found = data.find(d => d.id === parseInt(id))
        setDestination(found)
        setLoading(false)
      })
      .catch(err => {
        console.error('Error loading destination:', err)
        setLoading(false)
      })
  }, [id])

  if (loading) {
    return <div className="loading">Loading...</div>
  }

  if (!destination) {
    return (
      <div className="not-found-container">
        <h2>Destination not found</h2>
        <button onClick={() => navigate('/')} className="back-button">
          Go Home
        </button>
      </div>
    )
  }

  // Helper function to render stars
  const renderStars = (rating) => {
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 >= 0.5
    const stars = []
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="star filled">★</span>)
    }
    
    if (hasHalfStar) {
      stars.push(<span key="half" className="star half">★</span>)
    }
    
    const emptyStars = 5 - Math.ceil(rating)
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<span key={`empty-${i}`} className="star">★</span>)
    }
    
    return stars
  }

  return (
    <div className="destination-details">
      <div className="details-banner">
        <img src={destination.banner} alt={destination.title} />
        <button onClick={() => navigate('/')} className="back-button">
          ← Back
        </button>
      </div>
      
      <div className="details-container">
        <div className="details-header">
          <div>
            <h1 className="details-title">{destination.title}</h1>
            <div className="details-location">{destination.location}</div>
            <div className="details-rating">
              <div className="stars">{renderStars(destination.rating)}</div>
              <span className="rating-value">{destination.rating}</span>
              <span className="reviews-count">({destination.reviews} reviews)</span>
            </div>
          </div>
          <div className="details-price">{destination.price}</div>
        </div>

        <div className="details-content">
          <div className="details-main">
            <div className="details-section">
              <h3>About</h3>
              <p>{destination.description}</p>
            </div>

            <div className="details-section">
              <h3>Highlights</h3>
              <ul className="highlights-list">
                {destination.highlights.map((highlight, index) => (
                  <li key={index}>{highlight}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="details-sidebar">
            <div className="info-card">
              <h4>Quick Info</h4>
              <div className="info-item">
                <strong>Category:</strong> {destination.category}
              </div>
              <div className="info-item">
                <strong>Location:</strong> {destination.location}
              </div>
              <div className="info-item">
                <strong>Rating:</strong> {destination.rating} / 5.0
              </div>
            </div>
          </div>
        </div>

        <div className="details-gallery">
          <h3>Gallery</h3>
          <div className="gallery-grid">
            {destination.gallery.map((image, index) => (
              <img 
                key={index} 
                src={image} 
                alt={`${destination.title} ${index + 1}`}
                className="gallery-image"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default DestinationDetails


