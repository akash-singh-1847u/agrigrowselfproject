import { useEffect, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet'
import L from 'leaflet'
import '../styles/MapComponent.css'

// Fix for default markers
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png'
})

function MapComponent({ 
  center = [19.7515, 75.7139], 
  markers = [], 
  radius = null,
  zoom = 13,
  height = '400px',
  title = 'Location Map'
}) {
  const [userLocation, setUserLocation] = useState(null)
  const [locationError, setLocationError] = useState(null)

  useEffect(() => {
    // Get user's current location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords
          setUserLocation([latitude, longitude])
        },
        (error) => {
          console.log('Location access denied or unavailable:', error)
          setLocationError('Location not available')
        }
      )
    }
  }, [])

  const mapCenter = userLocation || center
  const currentMarker = userLocation ? [
    { 
      position: userLocation, 
      popup: '📍 Your Current Location', 
      color: 'blue' 
    }
  ] : []

  return (
    <div className="map-component">
      <div className="map-header">
        <h4>{title}</h4>
        {locationError && <span className="location-error">⚠️ {locationError}</span>}
        {userLocation && <span className="location-found">✓ Location detected</span>}
      </div>
      <MapContainer center={mapCenter} zoom={zoom} style={{ height, width: '100%' }}>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        
        {/* User's current location */}
        {userLocation && (
          <>
            <Marker position={userLocation}>
              <Popup>📍 Your Location</Popup>
            </Marker>
            {radius && (
              <Circle center={userLocation} radius={radius} color="blue" weight={2} opacity={0.3} />
            )}
          </>
        )}

        {/* Alert markers */}
        {markers.map((marker, idx) => (
          <Marker key={idx} position={marker.position}>
            <Popup>
              <div className="popup-content">
                <strong>{marker.popup}</strong>
                {marker.details && <p>{marker.details}</p>}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
}

export default MapComponent
