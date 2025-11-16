import { Link } from 'react-router-dom'
import './DestinationCard.css'

function DestinationCard({ destination }) {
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
    <div className="destination-card">
      <div className="card-image-container">
        <img 
          src={destination.image} 
          alt={destination.title}
          className="card-image"
        />
        <div className="card-category">{destination.category}</div>
      </div>
      <div className="card-content">
        <h3 className="card-title">{destination.title}</h3>
        <div className="card-location">{destination.location}</div>
        <div className="card-rating">
          <div className="stars">{renderStars(destination.rating)}</div>
          <span className="rating-value">{destination.rating}</span>
          <span className="reviews-count">({destination.reviews} reviews)</span>
        </div>
        <p className="card-description">{destination.description}</p>
        <div className="card-footer">
          <span className="card-price">{destination.price}</span>
          <Link to={`/destination/${destination.id}`} className="view-details-btn">
            View Details
          </Link>
        </div>
      </div>
    </div>
  )
}

export default DestinationCard


