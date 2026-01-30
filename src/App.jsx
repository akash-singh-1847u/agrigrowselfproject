import { useState, useEffect } from 'react'
import './App.css'
import Dashboard from './components/Dashboard'
import WeatherAlerts from './components/WeatherAlerts'
import CropCalendar from './components/CropCalendar'
import DisasterNetwork from './components/DisasterNetwork'

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard')
  const [userLocation, setUserLocation] = useState({
    village: 'Kampur',
    region: 'Maharashtra',
    lat: 19.7515,
    lng: 75.7139
  })
  const [loadingLocation, setLoadingLocation] = useState(true)

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords
          
          // Reverse geocoding to get city/district name
          fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`)
            .then(response => response.json())
            .then(data => {
              const address = data.address || {}
              const village = address.village || address.town || address.city || 'Current Location'
              const region = address.state || address.district || 'India'
              
              setUserLocation(prev => ({
                ...prev,
                village: village,
                region: region,
                lat: latitude,
                lng: longitude
              }))
              setLoadingLocation(false)
            })
            .catch(error => {
              console.log('Reverse geocoding error:', error)
              setUserLocation(prev => ({
                ...prev,
                lat: latitude,
                lng: longitude
              }))
              setLoadingLocation(false)
            })
        },
        (error) => {
          console.log('Location access denied, using default:', error)
          setLoadingLocation(false)
        }
      )
    } else {
      setLoadingLocation(false)
    }
  }, [])

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard userLocation={userLocation} setCurrentPage={setCurrentPage} setUserLocation={setUserLocation} />
      case 'weather':
        return <WeatherAlerts userLocation={userLocation} />
      case 'calendar':
        return <CropCalendar userLocation={userLocation} />
      case 'disasters':
        return <DisasterNetwork userLocation={userLocation} />
      default:
        return <Dashboard userLocation={userLocation} setCurrentPage={setCurrentPage} setUserLocation={setUserLocation} />
    }
  }

  const getLocationName = () => {
    return `${userLocation.village}, ${userLocation.region}`
  }

  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">
            <span className="logo-icon">🌾</span>
            <h1>CropWise</h1>
          </div>
          <ul className="nav-links">
            <li>
              <button 
                className={`nav-btn ${currentPage === 'dashboard' ? 'active' : ''}`}
                onClick={() => setCurrentPage('dashboard')}
              >
                Dashboard
              </button>
            </li>
            <li>
              <button 
                className={`nav-btn ${currentPage === 'weather' ? 'active' : ''}`}
                onClick={() => setCurrentPage('weather')}
              >
                ⛅ Weather Alerts
              </button>
            </li>
            <li>
              <button 
                className={`nav-btn ${currentPage === 'calendar' ? 'active' : ''}`}
                onClick={() => setCurrentPage('calendar')}
              >
                📅 Crop Calendar
              </button>
            </li>
            <li>
              <button 
                className={`nav-btn ${currentPage === 'disasters' ? 'active' : ''}`}
                onClick={() => setCurrentPage('disasters')}
              >
                🚨 Disaster Reports
              </button>
            </li>
          </ul>
          <div className="location-display">
            <span>📍 {getLocationName()}</span>
            {!loadingLocation && userLocation.lat !== 19.7515 && (
              <span className="location-status">✓ Live Location</span>
            )}
            {loadingLocation && <span className="location-status">⏳ Detecting...</span>}
          </div>
        </div>
      </nav>

      <main className="main-content">
        {renderPage()}
      </main>

      <footer className="footer">
        <p>CropWise © 2024 - Hyperlocal Crop Planning System for Indian Farmers</p>
      </footer>
    </div>
  )
}

export default App
