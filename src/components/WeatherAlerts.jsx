import { useMemo, useState } from 'react'
import MapComponent from './MapComponent'
import '../styles/WeatherAlerts.css'

function WeatherAlerts({ userLocation }) {
  const alerts = useMemo(() => {
    const baseLat = userLocation.lat ?? 19.7515
    const baseLng = userLocation.lng ?? 75.7139

    return [
      {
        id: 1,
        type: 'rain',
        title: 'Heavy Rain Alert',
        message: '45mm rainfall expected',
        location: `${userLocation.village}, 2km radius`,
        time: 'Next 6 hours',
        severity: 'high',
        recommendation: 'Postpone irrigation and spray activities',
        coordinates: { lat: baseLat + 0.012, lng: baseLng - 0.006 },
        details: {
          startTime: '2:00 PM',
          endTime: '8:00 PM',
          probability: '85%',
          intensity: 'Heavy'
        }
      },
      {
        id: 2,
        type: 'frost',
        title: 'Frost Warning',
        message: 'Temperature drop expected',
        location: 'Northern fields',
        time: 'Tonight 2-6 AM',
        severity: 'medium',
        recommendation: 'Cover sensitive crops with mulch or cloth',
        coordinates: { lat: baseLat + 0.018, lng: baseLng + 0.01 },
        details: {
          minTemp: '2°C',
          duration: '4 hours',
          risk: 'Moderate',
          crops: 'Cotton, Tomato'
        }
      },
      {
        id: 3,
        type: 'pest',
        title: 'Pest Alert - Armyworm',
        message: 'Armyworm infestation detected',
        location: 'Field 3, 1.2km away',
        time: 'Reported 1 hour ago',
        severity: 'high',
        recommendation: 'Spray recommended pesticides (Spinosad 45% SC)',
        coordinates: { lat: baseLat - 0.008, lng: baseLng + 0.014 },
        details: {
          pesticide: 'Spinosad 45% SC @ 800ml per acre',
          sprayWindow: '5:00 AM - 8:00 AM',
          coverage: 'Complete foliage coverage',
          waterQuality: 'Soft water required'
        }
      },
      {
        id: 4,
        type: 'heat',
        title: 'Heat Wave Warning',
        message: 'Extreme heat expected',
        location: 'Entire region',
        time: 'Next 3 days',
        severity: 'medium',
        recommendation: 'Increase irrigation frequency for heat-sensitive crops',
        coordinates: { lat: baseLat - 0.016, lng: baseLng - 0.012 },
        details: {
          maxTemp: '38°C',
          duration: '3 days',
          crops: 'Sugarcane, Corn',
          waterNeeded: '+20-30% irrigation'
        }
      },
      {
        id: 5,
        type: 'spray',
        title: 'Perfect Spray Window',
        message: 'Ideal conditions for pesticide spray',
        location: 'All fields',
        time: 'Tomorrow 5:00 AM - 8:00 AM',
        severity: 'low',
        recommendation: 'Execute planned spray schedule',
        coordinates: { lat: baseLat + 0.004, lng: baseLng - 0.002 },
        details: {
          windSpeed: '3-5 km/h',
          humidity: '70-75%',
          temperature: '15-20°C',
          rainfall: '0% chance'
        }
      }
    ]
  }, [userLocation.lat, userLocation.lng, userLocation.village])

  const [selectedAlert, setSelectedAlert] = useState(null)
  const [forecast] = useState([
    { time: '6 AM', temp: '18°C', condition: '☁️ Cloudy', rain: '5mm' },
    { time: '9 AM', temp: '22°C', condition: '🌧️ Rainy', rain: '15mm' },
    { time: '12 PM', temp: '28°C', condition: '🌧️ Rainy', rain: '20mm' },
    { time: '3 PM', temp: '25°C', condition: '⛅ Partly Cloudy', rain: '5mm' },
    { time: '6 PM', temp: '22°C', condition: '☁️ Cloudy', rain: '0mm' },
    { time: '9 PM', temp: '18°C', condition: '🌙 Clear', rain: '0mm' }
  ])

  const getSeverityColor = (severity) => {
    switch(severity) {
      case 'high': return '#ff4444'
      case 'medium': return '#ff9800'
      case 'low': return '#4caf50'
      default: return '#2196f3'
    }
  }

  return (
    <div className="weather-alerts">
      <div className="alerts-header">
        <h2>⛅ Ultra-Local Weather Alerts</h2>
        <p>Real-time, village-level weather intelligence for {userLocation.village}</p>
      </div>

      <div className="alerts-container">
        {/* Alerts List */}
        <div className="alerts-main">
          <div className="alerts-list">
            {alerts.map(alert => (
              <div 
                key={alert.id} 
                className={`alert-card alert-${alert.severity} ${selectedAlert?.id === alert.id ? 'selected' : ''}`}
                onClick={() => setSelectedAlert(alert)}
              >
                <div className="alert-card-header">
                  <div className="alert-icon">
                    {alert.type === 'rain' && '🌧️'}
                    {alert.type === 'frost' && '❄️'}
                    {alert.type === 'pest' && '🐛'}
                    {alert.type === 'heat' && '🔥'}
                    {alert.type === 'spray' && '✅'}
                  </div>
                  <div className="alert-title-section">
                    <h3>{alert.title}</h3>
                    <p className="alert-subtitle">{alert.message}</p>
                  </div>
                  <span className={`severity-badge severity-${alert.severity}`}>
                    {alert.severity.toUpperCase()}
                  </span>
                </div>
                
                <div className="alert-card-body">
                  <div className="alert-meta">
                    <span>📍 {alert.location}</span>
                    <span>⏱️ {alert.time}</span>
                  </div>
                  <p className="alert-recommendation">
                    <strong>Action:</strong> {alert.recommendation}
                  </p>
                </div>

                <div className="alert-expand-hint">
                  {selectedAlert?.id === alert.id ? '▲ Click to collapse' : '▼ Click for details'}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Selected Alert Details */}
        {selectedAlert && (
          <div className="alert-details-panel">
            <div className="details-header">
              <h3>📊 Alert Details</h3>
              <button className="close-btn" onClick={() => setSelectedAlert(null)}>✕</button>
            </div>

            <div className="details-content">
              <h4>{selectedAlert.title}</h4>
              <p className="detail-message">{selectedAlert.message}</p>

              <div className="details-grid">
                {Object.entries(selectedAlert.details).map(([key, value]) => (
                  <div key={key} className="detail-row">
                    <span className="detail-label">
                      {key.replace(/([A-Z])/g, ' $1').trim()}:
                    </span>
                    <span className="detail-value">{value}</span>
                  </div>
                ))}
              </div>

              <div className="recommendation-box">
                <h5>📋 Recommended Actions:</h5>
                <ul>
                  {selectedAlert.type === 'rain' && (
                    <>
                      <li>✓ Postpone all irrigation activities</li>
                      <li>✓ Delay pesticide/herbicide spraying</li>
                      <li>✓ Check field drainage for waterlogging</li>
                      <li>✓ Monitor soil condition post-rain</li>
                    </>
                  )}
                  {selectedAlert.type === 'frost' && (
                    <>
                      <li>✓ Cover frost-sensitive crops</li>
                      <li>✓ Avoid harvesting tonight</li>
                      <li>✓ Ensure proper crop coverage</li>
                      <li>✓ Check irrigation systems for freezing</li>
                    </>
                  )}
                  {selectedAlert.type === 'pest' && (
                    <>
                      <li>✓ Prepare pesticide spray</li>
                      <li>✓ Scout entire field for infestation</li>
                      <li>✓ Report to other farmers in network</li>
                      <li>✓ Document spray application</li>
                    </>
                  )}
                  {selectedAlert.type === 'heat' && (
                    <>
                      <li>✓ Increase irrigation by 20-30%</li>
                      <li>✓ Water in early morning/evening</li>
                      <li>✓ Consider mulching for moisture</li>
                      <li>✓ Monitor crop stress levels</li>
                    </>
                  )}
                  {selectedAlert.type === 'spray' && (
                    <>
                      <li>✓ Execute planned spray schedule</li>
                      <li>✓ Use soft water if available</li>
                      <li>✓ Complete coverage on all foliage</li>
                      <li>✓ Don't delay - window is short</li>
                    </>
                  )}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Hourly Forecast */}
      <div className="forecast-section">
        <h3>📈 6-Hour Forecast for {userLocation.village}</h3>
        <div className="forecast-grid">
          {forecast.map((f, idx) => (
            <div key={idx} className="forecast-card">
              <p className="forecast-time">{f.time}</p>
              <p className="forecast-condition">{f.condition}</p>
              <p className="forecast-temp">{f.temp}</p>
              <p className="forecast-rain">💧 {f.rain}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Weather Alerts Map */}
      <div className="map-section-wrapper">
        <h3>📍 Alert Locations Map</h3>
        <MapComponent 
          center={[userLocation.lat, userLocation.lng]}
          markers={alerts.map(alert => ({
            position: [alert.coordinates.lat, alert.coordinates.lng],
            popup: alert.title,
            details: alert.location,
            severity: alert.severity
          }))}
          radius={5000}
          zoom={13}
          height="450px"
          title="Weather Alerts in Your Area"
        />
      </div>
    </div>
  )
}

export default WeatherAlerts
