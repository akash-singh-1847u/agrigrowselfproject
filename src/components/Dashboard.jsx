import { useState } from 'react'
import '../styles/Dashboard.css'

function Dashboard({ userLocation, setCurrentPage, setUserLocation }) {
  const [showLocationModal, setShowLocationModal] = useState(false)
  const [locationForm, setLocationForm] = useState({
    village: userLocation.village,
    region: userLocation.region,
    lat: userLocation.lat,
    lng: userLocation.lng
  })
  const [alerts] = useState([
    {
      id: 1,
      type: 'rain',
      title: 'Heavy Rain Expected',
      message: '45mm rainfall expected in next 6 hours',
      severity: 'high',
      time: '2 hours ago',
      action: 'Delay irrigation, postpone spray activities'
    },
    {
      id: 2,
      type: 'frost',
      title: 'Frost Warning',
      message: 'Temperature may drop to 2°C tonight',
      severity: 'medium',
      time: '4 hours ago',
      action: 'Cover sensitive crops, avoid harvesting'
    },
    {
      id: 3,
      type: 'pest',
      title: 'Pest Alert - 2km radius',
      message: 'Armyworm detected in nearby fields',
      severity: 'high',
      time: '1 hour ago',
      action: 'Spray recommended pesticides'
    }
  ])

  const [upcomingTasks] = useState([
    { id: 1, crop: 'Wheat', task: 'Harvesting', daysLeft: 5, weather: '✓ Suitable' },
    { id: 2, crop: 'Cotton', task: 'Pest Spray', daysLeft: 2, weather: '⚠ Check weather' },
    { id: 3, crop: 'Sugarcane', task: 'Irrigation', daysLeft: 1, weather: '❌ Rain expected' }
  ])

  const weatherStats = {
    temp: 28,
    humidity: 65,
    rainfall: 12,
    windSpeed: 15,
    soilMoisture: 72
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>Welcome to CropWise</h2>
        <p>Your hyperlocal crop planning companion</p>
        <button 
          className="location-btn"
          onClick={() => setShowLocationModal(true)}
          title="Change location"
        >
          📍 Change Location
        </button>
      </div>

      <div className="dashboard-grid">
        {/* Location & Current Weather */}
        <section className="card weather-card">
          <h3>📍 Current Conditions</h3>
          <div className="location-info">
            <div className="main-location">
              <p className="village">{userLocation.village}</p>
              <p className="region">{userLocation.region}</p>
            </div>
          </div>
          
          <div className="weather-stats">
            <div className="stat">
              <span className="label">Temperature</span>
              <span className="value">{weatherStats.temp}°C</span>
            </div>
            <div className="stat">
              <span className="label">Humidity</span>
              <span className="value">{weatherStats.humidity}%</span>
            </div>
            <div className="stat">
              <span className="label">Soil Moisture</span>
              <span className="value">{weatherStats.soilMoisture}%</span>
            </div>
            <div className="stat">
              <span className="label">Wind Speed</span>
              <span className="value">{weatherStats.windSpeed} km/h</span>
            </div>
          </div>

          <button 
            className="btn-primary"
            onClick={() => setCurrentPage('weather')}
          >
            View Detailed Alerts →
          </button>
        </section>

        {/* Critical Alerts */}
        <section className="card alerts-card">
          <h3>🚨 Critical Alerts</h3>
          <div className="alerts-list">
            {alerts.slice(0, 2).map(alert => (
              <div key={alert.id} className={`alert-item alert-${alert.severity}`}>
                <div className="alert-header">
                  <span className="alert-title">{alert.title}</span>
                  <span className="alert-time">{alert.time}</span>
                </div>
                <p className="alert-message">{alert.message}</p>
                <p className="alert-action">✓ {alert.action}</p>
              </div>
            ))}
          </div>
          
          <button 
            className="btn-primary"
            onClick={() => setCurrentPage('weather')}
          >
            See All Alerts
          </button>
        </section>

        {/* Upcoming Tasks */}
        <section className="card tasks-card">
          <h3>📋 Upcoming Farm Tasks</h3>
          <div className="tasks-list">
            {upcomingTasks.map(task => (
              <div key={task.id} className="task-item">
                <div className="task-info">
                  <span className="crop-name">{task.crop}</span>
                  <span className="task-name">{task.task}</span>
                </div>
                <div className="task-meta">
                  <span className="days">In {task.daysLeft}d</span>
                  <span className="weather-status">{task.weather}</span>
                </div>
              </div>
            ))}
          </div>

          <button 
            className="btn-primary"
            onClick={() => setCurrentPage('calendar')}
          >
            View Full Calendar
          </button>
        </section>

        {/* Quick Stats */}
        <section className="card stats-card">
          <h3>📊 Farm Overview</h3>
          <div className="quick-stats">
            <div className="stat-box">
              <span className="stat-label">Total Area</span>
              <span className="stat-number">8.5 Ha</span>
            </div>
            <div className="stat-box">
              <span className="stat-label">Active Crops</span>
              <span className="stat-number">3</span>
            </div>
            <div className="stat-box">
              <span className="stat-label">Health Score</span>
              <span className="stat-number">82%</span>
            </div>
            <div className="stat-box">
              <span className="stat-label">Disaster Risk</span>
              <span className="stat-number">Low</span>
            </div>
          </div>
        </section>

        {/* Disaster Network Status */}
        <section className="card disaster-card">
          <h3>🌍 Disaster Network</h3>
          <div className="disaster-info">
            <div className="info-item">
              <span className="icon">📍</span>
              <div>
                <p className="label">Reports in 5km radius</p>
                <p className="value">2 active reports</p>
              </div>
            </div>
            <div className="info-item">
              <span className="icon">👥</span>
              <div>
                <p className="label">Farmers in network</p>
                <p className="value">1,245 nearby</p>
              </div>
            </div>
          </div>

          <button 
            className="btn-primary"
            onClick={() => setCurrentPage('disasters')}
          >
            View Reports & Map
          </button>
        </section>

        {/* Recommendations */}
        <section className="card recommendations-card">
          <h3>💡 AI Recommendations</h3>
          <div className="recommendations">
            <div className="rec-item">
              <span className="rec-icon">⛅</span>
              <p>Ideal spray window: Next 2 hours before rain</p>
            </div>
            <div className="rec-item">
              <span className="rec-icon">💧</span>
              <p>Delay irrigation - heavy rain forecast</p>
            </div>
            <div className="rec-item">
              <span className="rec-icon">🌾</span>
              <p>Harvest wheat in 4-5 days for best yield</p>
            </div>
          </div>
        </section>
      </div>

      {/* Location Modal */}
      {showLocationModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>📍 Set Your Location</h3>
              <button 
                className="close-btn"
                onClick={() => setShowLocationModal(false)}
              >
                ✕
              </button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault()
              setUserLocation({
                village: locationForm.village,
                region: locationForm.region,
                lat: parseFloat(locationForm.lat),
                lng: parseFloat(locationForm.lng)
              })
              setShowLocationModal(false)
            }}>
              <div className="form-group">
                <label>Village/City Name</label>
                <input 
                  type="text"
                  value={locationForm.village}
                  onChange={(e) => setLocationForm({...locationForm, village: e.target.value})}
                  placeholder="e.g., Kampur"
                />
              </div>

              <div className="form-group">
                <label>Region/State</label>
                <input 
                  type="text"
                  value={locationForm.region}
                  onChange={(e) => setLocationForm({...locationForm, region: e.target.value})}
                  placeholder="e.g., Maharashtra"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Latitude</label>
                  <input 
                    type="number"
                    step="0.0001"
                    value={locationForm.lat}
                    onChange={(e) => setLocationForm({...locationForm, lat: e.target.value})}
                    placeholder="Latitude"
                  />
                </div>

                <div className="form-group">
                  <label>Longitude</label>
                  <input 
                    type="number"
                    step="0.0001"
                    value={locationForm.lng}
                    onChange={(e) => setLocationForm({...locationForm, lng: e.target.value})}
                    placeholder="Longitude"
                  />
                </div>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn-primary">
                  Save Location
                </button>
                <button 
                  type="button" 
                  className="btn-secondary"
                  onClick={() => setShowLocationModal(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Dashboard
