import { useState, useRef, useEffect } from 'react'
import './AdvancedSearch.css'

function AdvancedSearch({ onSearch }) {
  const [destination, setDestination] = useState('')
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState({ adults: 2, children: 0, rooms: 1 })
  const [showGuestsDropdown, setShowGuestsDropdown] = useState(false)
  const guestsRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (guestsRef.current && !guestsRef.current.contains(event.target)) {
        setShowGuestsDropdown(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    if (onSearch) {
      onSearch({ destination, checkIn, checkOut, guests })
    }
  }

  const handleGuestsChange = (type, value) => {
    setGuests(prev => ({
      ...prev,
      [type]: Math.max(0, prev[type] + value)
    }))
  }

  // Get today's date in YYYY-MM-DD format
  const today = new Date().toISOString().split('T')[0]

  return (
    <div className="advanced-search-wrapper">
      <div className="advanced-search-hero">
        <h1 className="advanced-hero-title">Find your next stay</h1>
        <p className="advanced-hero-subtitle">Search deals on hotels, homes, and much more...</p>
      </div>
      
      <div className="advanced-search-container">
        <form className="advanced-search-form" onSubmit={handleSearch}>
          <div className="search-field">
            <svg className="field-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
              <polyline points="9 22 9 12 15 12 15 22"></polyline>
            </svg>
            <input
              type="text"
              className="search-field-input"
              placeholder="Where are you going?"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
            />
          </div>

          <div className="search-field">
            <svg className="field-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
            <div className="date-inputs">
              <input
                type="date"
                className="search-field-input date-input"
                placeholder="Check-in date"
                value={checkIn}
                min={today}
                onChange={(e) => setCheckIn(e.target.value)}
              />
              <span className="date-separator">—</span>
              <input
                type="date"
                className="search-field-input date-input"
                placeholder="Check-out date"
                value={checkOut}
                min={checkIn || today}
                onChange={(e) => setCheckOut(e.target.value)}
              />
            </div>
          </div>

          <div className="search-field guests-field" ref={guestsRef} onClick={() => setShowGuestsDropdown(!showGuestsDropdown)}>
            <svg className="field-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
              <circle cx="9" cy="7" r="4"></circle>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
            </svg>
            <div className="guests-display">
              <span>{guests.adults} adults · {guests.children} children · {guests.rooms} room</span>
              <svg className="dropdown-chevron" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M2 4l4 4 4-4"/>
              </svg>
            </div>
            {showGuestsDropdown && (
              <div className="guests-dropdown" onClick={(e) => e.stopPropagation()}>
                <div className="guests-option">
                  <span>Adults</span>
                  <div className="guests-controls">
                    <button type="button" onClick={() => handleGuestsChange('adults', -1)}>-</button>
                    <span>{guests.adults}</span>
                    <button type="button" onClick={() => handleGuestsChange('adults', 1)}>+</button>
                  </div>
                </div>
                <div className="guests-option">
                  <span>Children</span>
                  <div className="guests-controls">
                    <button type="button" onClick={() => handleGuestsChange('children', -1)}>-</button>
                    <span>{guests.children}</span>
                    <button type="button" onClick={() => handleGuestsChange('children', 1)}>+</button>
                  </div>
                </div>
                <div className="guests-option">
                  <span>Rooms</span>
                  <div className="guests-controls">
                    <button type="button" onClick={() => handleGuestsChange('rooms', -1)}>-</button>
                    <span>{guests.rooms}</span>
                    <button type="button" onClick={() => handleGuestsChange('rooms', 1)}>+</button>
                  </div>
                </div>
              </div>
            )}
          </div>

          <button type="submit" className="search-button">
            Search
          </button>
        </form>
      </div>
    </div>
  )
}

export default AdvancedSearch

