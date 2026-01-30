import { useState } from 'react'
import MapComponent from './MapComponent'
import '../styles/CropCalendar.css'

function CropCalendar({ userLocation }) {
  const [selectedCrop, setSelectedCrop] = useState('wheat')
  const [crops] = useState({
    wheat: {
      name: 'Wheat',
      sowingMonth: 'Oct-Nov',
      harvestMonth: 'Mar-Apr',
      duration: '150-180 days',
      waterNeeds: 'High',
      idealTemp: '15-25°C',
      description: 'Winter crop, requires moderate to high water',
      stages: [
        { stage: 'Sowing', month: 'Oct-Nov', daysLeft: 180, status: 'upcoming', weather: 'Suitable' },
        { stage: 'Germination', month: 'Nov', daysLeft: 165, status: 'upcoming', weather: 'Suitable' },
        { stage: 'Tillering', month: 'Dec-Jan', daysLeft: 120, status: 'upcoming', weather: 'Monitor frost' },
        { stage: 'Flowering', month: 'Feb-Mar', daysLeft: 60, status: 'upcoming', weather: 'Critical' },
        { stage: 'Maturity', month: 'Mar-Apr', daysLeft: 20, status: 'upcoming', weather: 'No rain' },
        { stage: 'Harvesting', month: 'Apr', daysLeft: 0, status: 'upcoming', weather: 'Dry weather' }
      ]
    },
    cotton: {
      name: 'Cotton',
      sowingMonth: 'Apr-May',
      harvestMonth: 'Oct-Nov',
      duration: '180-210 days',
      waterNeeds: 'Very High',
      idealTemp: '21-30°C',
      description: 'Kharif crop, high water and pest management needed',
      stages: [
        { stage: 'Sowing', month: 'Apr-May', daysLeft: 5, status: 'upcoming', weather: 'Warm, 2mm rain' },
        { stage: 'Germination', month: 'May', daysLeft: 20, status: 'upcoming', weather: 'Monsoon start' },
        { stage: 'Vegetative Growth', month: 'Jun-Jul', daysLeft: 50, status: 'upcoming', weather: 'Regular rain' },
        { stage: 'Flowering', month: 'Aug-Sep', daysLeft: 100, status: 'upcoming', weather: 'Monitor pests' },
        { stage: 'Boll Development', month: 'Sep-Oct', daysLeft: 130, status: 'upcoming', weather: 'Dry period' },
        { stage: 'Harvesting', month: 'Oct-Nov', daysLeft: 180, status: 'upcoming', weather: 'Clear weather' }
      ]
    },
    sugarcane: {
      name: 'Sugarcane',
      sowingMonth: 'Sep-Dec',
      harvestMonth: 'Nov-Mar',
      duration: '12-14 months',
      waterNeeds: 'Very High',
      idealTemp: '21-27°C',
      description: 'Long-duration crop, high water requirement',
      stages: [
        { stage: 'Sowing', month: 'Sep-Dec', daysLeft: 1, status: 'active', weather: 'Moist soil' },
        { stage: 'Germination', month: 'Oct-Jan', daysLeft: 20, status: 'upcoming', weather: 'Adequate moisture' },
        { stage: 'Shooting', month: 'Jan-Apr', daysLeft: 80, status: 'upcoming', weather: 'Regular irrigation' },
        { stage: 'Grand Growth', month: 'Apr-Jul', daysLeft: 150, status: 'upcoming', weather: 'Heavy rainfall' },
        { stage: 'Maturation', month: 'Jul-Oct', daysLeft: 250, status: 'upcoming', weather: 'Dry phase' },
        { stage: 'Harvesting', month: 'Nov-Mar', daysLeft: 365, status: 'upcoming', weather: 'Dry weather' }
      ]
    }
  })

  const [upcomingTasks] = useState({
    wheat: [
      { id: 1, task: 'Irrigation-1', daysLeft: 30, weatherAdvice: '✓ Suitable after 3 days', priority: 'high' },
      { id: 2, task: 'Fungicide spray for leaf diseases', daysLeft: 15, weatherAdvice: '⚠ Check moisture', priority: 'high' },
      { id: 3, task: 'Potassium fertilizer application', daysLeft: 45, weatherAdvice: '✓ Good timing', priority: 'medium' },
      { id: 4, task: 'Harvest & Threshing', daysLeft: 120, weatherAdvice: '❌ Too early', priority: 'low' }
    ],
    cotton: [
      { id: 1, task: 'Pesticide spray - Armyworm', daysLeft: 2, weatherAdvice: '⚠ Rain expected', priority: 'high' },
      { id: 2, task: 'Irrigation', daysLeft: 5, weatherAdvice: '❌ Monsoon rain expected', priority: 'high' },
      { id: 3, task: 'Desucker & pruning', daysLeft: 20, weatherAdvice: '✓ Suitable', priority: 'medium' },
      { id: 4, task: 'Picking', daysLeft: 90, weatherAdvice: '⏳ Start soon', priority: 'low' }
    ],
    sugarcane: [
      { id: 1, task: 'Heavy irrigation', daysLeft: 1, weatherAdvice: '✓ Current drought', priority: 'high' },
      { id: 2, task: 'Weed management', daysLeft: 10, weatherAdvice: '✓ Best time', priority: 'high' },
      { id: 3, task: 'Mulching', daysLeft: 25, weatherAdvice: '✓ Conserves moisture', priority: 'medium' },
      { id: 4, task: 'Harvest', daysLeft: 200, weatherAdvice: '⏳ Plan ahead', priority: 'low' }
    ]
  })

  const currentCrop = crops[selectedCrop]
  const tasks = upcomingTasks[selectedCrop]

  return (
    <div className="crop-calendar">
      <div className="calendar-header">
        <h2>📅 Localized Crop Calendar</h2>
        <p>Weather-adjusted planting and harvesting schedules for {userLocation.village}</p>
      </div>

      <div className="calendar-content">
        {/* Crop Selector */}
        <div className="crop-selector">
          <h3>🌾 Select Your Crop</h3>
          <div className="crop-buttons">
            {Object.keys(crops).map(cropKey => (
              <button
                key={cropKey}
                className={`crop-btn ${selectedCrop === cropKey ? 'active' : ''}`}
                onClick={() => setSelectedCrop(cropKey)}
              >
                {crops[cropKey].name}
              </button>
            ))}
          </div>
        </div>

        {/* Current Crop Info */}
        <div className="crop-info-section">
          <div className="crop-card-main">
            <h2>{currentCrop.name}</h2>
            <p className="crop-description">{currentCrop.description}</p>

            <div className="crop-specs">
              <div className="spec">
                <span className="label">📅 Sowing Period:</span>
                <span className="value">{currentCrop.sowingMonth}</span>
              </div>
              <div className="spec">
                <span className="label">🌾 Harvest Period:</span>
                <span className="value">{currentCrop.harvestMonth}</span>
              </div>
              <div className="spec">
                <span className="label">⏳ Duration:</span>
                <span className="value">{currentCrop.duration}</span>
              </div>
              <div className="spec">
                <span className="label">💧 Water Needs:</span>
                <span className="value">{currentCrop.waterNeeds}</span>
              </div>
              <div className="spec">
                <span className="label">🌡️ Ideal Temperature:</span>
                <span className="value">{currentCrop.idealTemp}</span>
              </div>
            </div>
          </div>

          {/* Growth Stages */}
          <div className="growth-stages">
            <h3>📈 Growth Stages & Milestones</h3>
            <div className="stages-timeline">
              {currentCrop.stages.map((stage, idx) => (
                <div key={idx} className={`stage-item stage-${stage.status}`}>
                  <div className="stage-marker"></div>
                  <div className="stage-content">
                    <h4>{stage.stage}</h4>
                    <p className="stage-month">📆 {stage.month}</p>
                    <p className="stage-days">⏱️ {stage.daysLeft} days from now</p>
                    <p className="stage-weather">🌤️ {stage.weather}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Upcoming Tasks & Alerts */}
        <div className="tasks-alerts-section">
          <h3>✅ Your Upcoming Farm Tasks</h3>
          <div className="tasks-container">
            {tasks.map(task => (
              <div key={task.id} className={`task-item task-priority-${task.priority}`}>
                <div className="task-header">
                  <span className="task-name">{task.task}</span>
                  <span className={`priority-badge priority-${task.priority}`}>
                    {task.priority.toUpperCase()}
                  </span>
                </div>
                <div className="task-details">
                  <span className="task-timing">
                    ⏳ In {task.daysLeft} day{task.daysLeft !== 1 ? 's' : ''}
                  </span>
                  <span className="weather-advice">{task.weatherAdvice}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Weather-Based Recommendations */}
        <div className="recommendations-section">
          <h3>💡 Smart Recommendations</h3>
          <div className="recommendations-grid">
            <div className="rec-card rec-positive">
              <span className="rec-icon">✓</span>
              <h4>Best Days for Spraying</h4>
              <p>Next 2 days (5-8 AM) before rain arrives. Wind speed optimal.</p>
            </div>
            <div className="rec-card rec-warning">
              <span className="rec-icon">⚠</span>
              <h4>Irrigation Alert</h4>
              <p>Heavy rain expected tomorrow. Delay irrigation by 24 hours.</p>
            </div>
            <div className="rec-card rec-positive">
              <span className="rec-icon">✓</span>
              <h4>Harvesting Outlook</h4>
              <p>Crop will be harvest-ready in {currentCrop.stages[currentCrop.stages.length - 1].daysLeft} days. Plan accordingly.</p>
            </div>
            <div className="rec-card rec-info">
              <span className="rec-icon">ℹ</span>
              <h4>Pest Monitoring</h4>
              <p>Armyworm risk: Medium. Scout fields every 3 days. Early sprays recommended.</p>
            </div>
          </div>
        </div>

        {/* Soil & Environment */}
        <div className="soil-environment">
          <h3>🌍 Soil & Environmental Conditions</h3>
          <div className="conditions-grid">
            <div className="condition-card">
              <h4>💧 Soil Moisture</h4>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: '72%' }}></div>
              </div>
              <span className="condition-value">72% - Good</span>
            </div>
            <div className="condition-card">
              <h4>🌡️ Soil Temperature</h4>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: '65%', backgroundColor: '#ff9800' }}></div>
              </div>
              <span className="condition-value">24°C - Optimal</span>
            </div>
            <div className="condition-card">
              <h4>🪨 Soil pH</h4>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: '58%', backgroundColor: '#4caf50' }}></div>
              </div>
              <span className="condition-value">6.8 - Perfect Range</span>
            </div>
            <div className="condition-card">
              <h4>🌱 Soil Health</h4>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: '80%', backgroundColor: '#4caf50' }}></div>
              </div>
              <span className="condition-value">Excellent</span>
            </div>
          </div>
        </div>

        {/* Farm Location Map */}
        <div className="farm-location-section">
          <h3>🗺️ Farm Location & Planning Map</h3>
          <p className="farm-location-desc">View your farm's location and plan crop areas with weather data</p>
          <MapComponent 
            center={[userLocation.lat, userLocation.lng]}
            markers={[
              {
                position: [userLocation.lat + 0.005, userLocation.lng + 0.005],
                popup: 'Field 1 - Wheat',
                details: '8.5 Ha • Ready for sowing'
              },
              {
                position: [userLocation.lat - 0.003, userLocation.lng + 0.008],
                popup: 'Field 2 - Cotton',
                details: '6.2 Ha • Pest risk: Medium'
              },
              {
                position: [userLocation.lat + 0.002, userLocation.lng - 0.006],
                popup: 'Field 3 - Sugarcane',
                details: '5 Ha • Irrigation needed'
              }
            ]}
            radius={2000}
            zoom={14}
            height="500px"
            title="Farm Planning Map"
          />
        </div>
      </div>
    </div>
  )
}

export default CropCalendar
