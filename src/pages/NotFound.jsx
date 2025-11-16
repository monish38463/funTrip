import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import './NotFound.css'

function NotFound() {
  return (
    <div className="not-found-page">
      <Navbar />
      <div className="not-found-content">
        <h1 className="not-found-title">404</h1>
        <h2 className="not-found-subtitle">Page Not Found</h2>
        <p className="not-found-text">
          The page you're looking for doesn't exist.
        </p>
        <Link to="/" className="home-link">
          Go Back Home
        </Link>
      </div>
    </div>
  )
}

export default NotFound


