import DestinationCard from './DestinationCard'
import './DestinationList.css'

function DestinationList({ destinations }) {
  if (destinations.length === 0) {
    return (
      <div className="no-results">
        <p>No destinations found. Try adjusting your search or filters.</p>
      </div>
    )
  }

  return (
    <div className="destination-list">
      {destinations.map(destination => (
        <DestinationCard key={destination.id} destination={destination} />
      ))}
    </div>
  )
}

export default DestinationList


