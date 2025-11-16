import { Link, useLocation } from 'react-router-dom'
import { useState, useRef, useEffect } from 'react'
import './Navbar.css'

function Navbar() {
  const location = useLocation()
  const [showDropdown, setShowDropdown] = useState(false)
  const dropdownRef = useRef(null)

  const handleNavClick = (e, targetId) => {
    e.preventDefault()
    if (location.pathname !== '/') {
      window.location.href = '/'
      setTimeout(() => {
        scrollToSection(targetId)
      }, 100)
    } else {
      scrollToSection(targetId)
    }
  }

  const scrollToSection = (targetId) => {
    if (targetId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      const element = document.getElementById(targetId)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }
  }

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const handleDiscoverClick = (e) => {
    e.preventDefault()
    setShowDropdown(!showDropdown)
  }

  const handleDropdownItemClick = (e, targetId) => {
    e.preventDefault()
    setShowDropdown(false)
    if (location.pathname !== '/') {
      window.location.href = '/'
      setTimeout(() => {
        scrollToSection(targetId)
      }, 100)
    } else {
      scrollToSection(targetId)
    }
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <img src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=40&h=40&fit=crop" alt="FunTrips" className="logo-icon" />
          <span className="logo-text">FunTrips</span>
        </Link>
        <div className="navbar-links">
          <a href="#top" className="nav-link" onClick={(e) => handleNavClick(e, 'top')}>Home</a>
          <div className="dropdown-container" ref={dropdownRef}>
            <a 
              href="#discover" 
              className={`nav-link ${showDropdown ? 'active' : ''}`}
              onClick={handleDiscoverClick}
              onMouseEnter={() => setShowDropdown(true)}
            >
              Discover
              <svg className="dropdown-arrow" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M2 4l4 4 4-4"/>
              </svg>
            </a>
            {showDropdown && (
              <div 
                className="dropdown-menu"
                onMouseLeave={() => setShowDropdown(false)}
              >
                <div className="dropdown-caret"></div>
                <a 
                  href="#discover" 
                  className="dropdown-item"
                  onClick={(e) => handleDropdownItemClick(e, 'discover')}
                >
                  View all destinations
                </a>
                <a 
                  href="#top" 
                  className="dropdown-item"
                  onClick={(e) => handleDropdownItemClick(e, 'top')}
                >
                  Start exploring
                </a>
                <a 
                  href="#about" 
                  className="dropdown-item"
                  onClick={(e) => handleDropdownItemClick(e, 'about')}
                >
                  Plan your trip
                </a>
              </div>
            )}
          </div>
          <a href="#about" className="nav-link" onClick={(e) => handleNavClick(e, 'about')}>About</a>
        </div>
      </div>
    </nav>
  )
}

export default Navbar

