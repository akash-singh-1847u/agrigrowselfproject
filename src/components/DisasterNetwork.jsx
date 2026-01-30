import { useState } from 'react'
import '../styles/DisasterNetwork.css'

function DisasterNetwork({ userLocation }) {
  const [reports] = useState([
    {
      id: 1,
      type: 'flood',
      title: 'Flash Flooding',
      description: 'Severe waterlogging in southern fields',
      location: 'Khaspur village, 2km south',
      farmer: 'Rajesh Kumar',
      phone: '7823456789',
      affectedArea: '12 Ha',
      crops: ['Wheat', 'Rice'],
      timestamp: '30 min ago',
      severity: 'critical',
      status: 'active',
      coordinates: { lat: 19.73, lng: 75.71 },
      images: 3,
      comments: 15
    },
    {
      id: 2,
      type: 'pest',
      title: 'Armyworm Infestation',
      description: 'Large scale armyworm attack on cotton fields',
      location: 'Kampur region, 1.5km east',
      farmer: 'Priya Singh',
      phone: '9876543210',
      affectedArea: '8.5 Ha',
      crops: ['Cotton'],
      timestamp: '1 hour ago',
      severity: 'high',
      status: 'active',
      coordinates: { lat: 19.755, lng: 75.73 },
      images: 5,
      comments: 23,
      remedy: 'Spinosad 45% SC spray recommended'
    },
    {
      id: 3,
      type: 'hail',
      title: 'Hailstorm Damage',
      description: 'Heavy hail damaged crops extensively',
      location: 'Bhepur, 4km north',
      farmer: 'Amit Patel',
      phone: '8765432109',
      affectedArea: '6 Ha',
      crops: ['Corn', 'Sugarcane'],
      timestamp: '2 hours ago',
      severity: 'high',
      status: 'resolved',
      coordinates: { lat: 19.77, lng: 75.71 },
      images: 7,
      comments: 8
    },
    {
      id: 4,
      type: 'drought',
      title: 'Water Scarcity Alert',
      description: 'Well water level critically low',
      location: 'Northwestern sector',
      farmer: 'Farmer Cooperative',
      phone: '9123456789',
      affectedArea: '25 Ha',
      crops: ['Sugarcane', 'Cotton'],
      timestamp: '4 hours ago',
      severity: 'medium',
      status: 'active',
      coordinates: { lat: 19.745, lng: 75.70 },
      images: 2,
      comments: 19
    }
  ])

  const [advisories] = useState([
    {
      id: 1,
      title: 'Flood Management Advisory',
      from: 'Agricultural Department',
      severity: 'critical',
      message: 'Waterlogged fields detected in southern region. Avoid irrigation. Ensure proper drainage. Check standing crops for rot.'
    },
    {
      id: 2,
      title: 'Pest Control Recommendation',
      from: 'Expert Network',
      severity: 'high',
      message: 'Armyworm outbreak confirmed. Immediate spray required. Use Spinosad 45% or Chlorantraniliprole. Spray 5-8 AM for best results.'
    },
    {
      id: 3,
      title: 'Crop Insurance Claim',
      from: 'Crop Insurance Authority',
      severity: 'medium',
      message: 'Hail-damaged crops may be eligible for insurance. Submit photos and damage assessment within 48 hours for claims.'
    }
  ])

  const [selectedReport, setSelectedReport] = useState(null)
  const [showReportModal, setShowReportModal] = useState(false)
  const [formData, setFormData] = useState({
    type: 'pest',
    title: '',
    description: '',
    crops: []
  })

  const getSeverityIcon = (severity) => {
    switch(severity) {
      case 'critical': return '🔴'
      case 'high': return '🟠'
      case 'medium': return '🟡'
      case 'low': return '🟢'
      default: return '⚪'
    }
  }

  const getTypeIcon = (type) => {
    switch(type) {
      case 'flood': return '🌊'
      case 'pest': return '🐛'
      case 'hail': return '❄️'
      case 'drought': return '🏜️'
      case 'disease': return '🦠'
      case 'storm': return '⛈️'
      default: return '⚠️'
    }
  }

  const handleReportSubmit = (e) => {
    e.preventDefault()
    // Handle form submission
    setShowReportModal(false)
    setFormData({ type: 'pest', title: '', description: '', crops: [] })
  }

  return (
    <div className="disaster-network">
      <div className="network-header">
        <h2>🚨 Disaster Reporting Network</h2>
        <p>Real-time incident reporting and farmer-to-farmer advisories</p>
      </div>

      <div className="network-controls">
        <button 
          className="btn-report-incident"
          onClick={() => setShowReportModal(true)}
        >
          + Report Incident
        </button>
      </div>

      <div className="network-content">
        {/* Map Section */}
        <div className="map-section">
          <h3>📍 Affected Areas Map</h3>
          <div className="map-container">
            <div className="map-placeholder">
              <div className="map-background">
                <div className="center-marker" title="Your Location">📍</div>
                
                {reports.map(report => (
                  <div
                    key={report.id}
                    className={`map-pin severity-${report.severity}`}
                    title={report.title}
                    onClick={() => setSelectedReport(report)}
                    style={{
                      left: `${50 + (report.coordinates.lng - 75.71) * 1000}px`,
                      top: `${50 + (report.coordinates.lat - 19.745) * 1000}px`
                    }}
                  >
                    {getTypeIcon(report.type)}
                  </div>
                ))}
              </div>
              <div className="map-legend">
                <p>🟢 5km+ away | 🟡 5-2km | 🟠 2-1km | 🔴 &lt;1km (Critical)</p>
              </div>
            </div>
          </div>
        </div>

        {/* Reports & Advisories Grid */}
        <div className="reports-advisories-grid">
          {/* Active Reports */}
          <div className="reports-section">
            <h3>📋 Active Incident Reports</h3>
            <div className="reports-list">
              {reports.map(report => (
                <div
                  key={report.id}
                  className={`report-card severity-${report.severity} ${selectedReport?.id === report.id ? 'selected' : ''}`}
                  onClick={() => setSelectedReport(report)}
                >
                  <div className="report-header">
                    <span className="report-icon">{getTypeIcon(report.type)}</span>
                    <div className="report-title-section">
                      <h4>{report.title}</h4>
                      <p className="report-location">📍 {report.location}</p>
                    </div>
                    <span className="severity-badge">{getSeverityIcon(report.severity)}</span>
                  </div>

                  <p className="report-description">{report.description}</p>

                  <div className="report-meta">
                    <span className="report-time">⏱️ {report.timestamp}</span>
                    <span className="report-area">📏 {report.affectedArea}</span>
                    <span className="status-badge">{report.status.toUpperCase()}</span>
                  </div>

                  <div className="report-engagement">
                    <span>📷 {report.images} photos</span>
                    <span>💬 {report.comments} comments</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Advisory Panel */}
          <div className="advisories-section">
            <h3>📢 Critical Advisories</h3>
            <div className="advisories-list">
              {advisories.map(advisory => (
                <div key={advisory.id} className={`advisory-card severity-${advisory.severity}`}>
                  <div className="advisory-header">
                    <h4>{advisory.title}</h4>
                    <span className="from-badge">{advisory.from}</span>
                  </div>
                  <p className="advisory-message">{advisory.message}</p>
                  <button className="advisory-action-btn">
                    Learn More →
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Selected Report Details */}
        {selectedReport && (
          <div className="report-details-panel">
            <div className="details-header">
              <h3>
                {getTypeIcon(selectedReport.type)} {selectedReport.title}
              </h3>
              <button 
                className="close-btn"
                onClick={() => setSelectedReport(null)}
              >
                ✕
              </button>
            </div>

            <div className="details-content">
              <div className="details-grid">
                <div className="detail-box">
                  <label>📍 Location</label>
                  <p>{selectedReport.location}</p>
                </div>
                <div className="detail-box">
                  <label>👨‍🌾 Reported By</label>
                  <p>{selectedReport.farmer}</p>
                </div>
                <div className="detail-box">
                  <label>📞 Contact</label>
                  <p>{selectedReport.phone}</p>
                </div>
                <div className="detail-box">
                  <label>📏 Affected Area</label>
                  <p>{selectedReport.affectedArea}</p>
                </div>
                <div className="detail-box">
                  <label>🌾 Crops Affected</label>
                  <div className="crop-tags">
                    {selectedReport.crops.map((crop, idx) => (
                      <span key={idx} className="crop-tag">{crop}</span>
                    ))}
                  </div>
                </div>
                <div className="detail-box">
                  <label>⏱️ Reported</label>
                  <p>{selectedReport.timestamp}</p>
                </div>
              </div>

              <div className="details-description">
                <h4>📝 Details</h4>
                <p>{selectedReport.description}</p>
              </div>

              {selectedReport.remedy && (
                <div className="remedy-box">
                  <h4>✅ Recommended Solution</h4>
                  <p>{selectedReport.remedy}</p>
                </div>
              )}

              <div className="action-buttons">
                <button className="btn-primary">📞 Contact Farmer</button>
                <button className="btn-secondary">💬 Add Comment</button>
                <button className="btn-secondary">📸 View Photos</button>
                <button className="btn-secondary">🔔 Share Alert</button>
              </div>

              <div className="engagement-section">
                <h4>💬 Community Comments ({selectedReport.comments})</h4>
                <div className="comments-placeholder">
                  <p>Comments section - Farmers sharing solutions and experiences</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Report Modal */}
      {showReportModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Report Incident</h3>
              <button 
                className="close-btn"
                onClick={() => setShowReportModal(false)}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleReportSubmit}>
              <div className="form-group">
                <label>Incident Type</label>
                <select 
                  value={formData.type}
                  onChange={(e) => setFormData({...formData, type: e.target.value})}
                >
                  <option value="pest">🐛 Pest Infestation</option>
                  <option value="disease">🦠 Crop Disease</option>
                  <option value="flood">🌊 Flooding</option>
                  <option value="drought">🏜️ Water Scarcity</option>
                  <option value="hail">❄️ Hailstorm</option>
                  <option value="storm">⛈️ Storm Damage</option>
                </select>
              </div>

              <div className="form-group">
                <label>Title</label>
                <input 
                  type="text"
                  placeholder="Brief title of the incident"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  required
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea 
                  placeholder="Describe the incident in detail..."
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  rows="4"
                  required
                ></textarea>
              </div>

              <div className="form-group">
                <label>Affected Crops</label>
                <div className="crop-checkboxes">
                  {['Wheat', 'Cotton', 'Sugarcane', 'Rice', 'Corn'].map(crop => (
                    <label key={crop} className="checkbox">
                      <input type="checkbox" value={crop} />
                      {crop}
                    </label>
                  ))}
                </div>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn-primary">
                  Submit Report
                </button>
                <button 
                  type="button" 
                  className="btn-secondary"
                  onClick={() => setShowReportModal(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Network Statistics */}
      <div className="network-stats">
        <h3>📊 Network Statistics</h3>
        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-label">Active Reports</span>
            <span className="stat-number">4</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Farmers in Network</span>
            <span className="stat-number">1,245</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Advisories Sent</span>
            <span className="stat-number">12</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Network Response Time</span>
            <span className="stat-number">&lt;5 min</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DisasterNetwork
