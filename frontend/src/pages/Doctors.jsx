import React, { useState, useEffect } from 'react'
import DoctorList from '../components/DoctorList'
import Map from '../components/Map'
import ApiService from '../services/api'

function Doctors() {
  const [doctors, setDoctors] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [userLocation, setUserLocation] = useState(null)
  const [searchRadius, setSearchRadius] = useState(5000)
  const [viewMode, setViewMode] = useState('list') // 'list' or 'map'

  useEffect(() => {
    getCurrentLocation()
  }, [])

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const location = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          }
          setUserLocation(location)
          searchNearbyDoctors(location.lat, location.lng)
        },
        (error) => {
          console.error('Error getting location:', error)
          setError('Unable to get your location. Please enable location services.')
          // Use default location (NYC)
          const defaultLocation = { lat: 40.7128, lng: -74.0060 }
          setUserLocation(defaultLocation)
          searchNearbyDoctors(defaultLocation.lat, defaultLocation.lng)
        }
      )
    } else {
      setError('Geolocation is not supported by this browser.')
    }
  }

  const searchNearbyDoctors = async (lat, lng, radius = searchRadius) => {
    setLoading(true)
    setError(null)
    
    try {
      const result = await ApiService.findNearbyDoctors(lat, lng, radius)
      setDoctors(result.places || [])
    } catch (err) {
      setError('Failed to find nearby doctors. Please try again.')
      console.error('Doctor search error:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleRadiusChange = (newRadius) => {
    setSearchRadius(newRadius)
    if (userLocation) {
      searchNearbyDoctors(userLocation.lat, userLocation.lng, newRadius)
    }
  }

  const handleRefresh = () => {
    if (userLocation) {
      searchNearbyDoctors(userLocation.lat, userLocation.lng, searchRadius)
    } else {
      getCurrentLocation()
    }
  }

  return (
    <div className="page">
      <div className="container">
        <div className="doctors-header">
          <h1>Find Healthcare Providers</h1>
          <p>Locate nearby hospitals, clinics, and medical professionals</p>
        </div>

        <div className="search-controls">
          <div className="control-group">
            <label htmlFor="radius">Search Radius:</label>
            <select
              id="radius"
              value={searchRadius}
              onChange={(e) => handleRadiusChange(Number(e.target.value))}
              className="form-select"
            >
              <option value={1000}>1 km</option>
              <option value={2000}>2 km</option>
              <option value={5000}>5 km</option>
              <option value={10000}>10 km</option>
              <option value={25000}>25 km</option>
            </select>
          </div>

          <div className="view-toggle">
            <button
              className={`btn ${viewMode === 'list' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setViewMode('list')}
            >
              📋 List View
            </button>
            <button
              className={`btn ${viewMode === 'map' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setViewMode('map')}
            >
              🗺️ Map View
            </button>
          </div>

          <button onClick={handleRefresh} className="btn btn-outline" disabled={loading}>
            🔄 Refresh
          </button>
        </div>

        {error && (
          <div className="error-message">
            <p>{error}</p>
          </div>
        )}

        <div className="doctors-content">
          {viewMode === 'list' ? (
            <DoctorList doctors={doctors} loading={loading} error={error} />
          ) : (
            <Map 
              doctors={doctors} 
              userLocation={userLocation}
              onLocationChange={setUserLocation}
            />
          )}
        </div>

        {!loading && doctors.length === 0 && !error && (
          <div className="no-results">
            <h3>No healthcare providers found</h3>
            <p>Try increasing your search radius or check your location settings.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Doctors