import React from 'react'

function DoctorList({ doctors, loading, error }) {
  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Finding nearby healthcare providers...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="error-container">
        <h3>Error Loading Doctors</h3>
        <p>{error}</p>
      </div>
    )
  }

  if (!doctors || doctors.length === 0) {
    return (
      <div className="no-results">
        <h3>No healthcare providers found</h3>
        <p>Try expanding your search radius or check your location settings.</p>
      </div>
    )
  }

  const getRating = (rating) => {
    if (!rating) return 'No rating'
    return '⭐'.repeat(Math.floor(rating)) + ` ${rating}/5`
  }

  return (
    <div className="doctor-list">
      <h3>Nearby Healthcare Providers ({doctors.length} found)</h3>
      <div className="doctors-grid">
        {doctors.map((doctor, index) => (
          <div key={index} className="doctor-card">
            <div className="doctor-header">
              <h4>{doctor.name}</h4>
              <div className="doctor-rating">
                {getRating(doctor.rating)}
              </div>
            </div>
            
            <div className="doctor-info">
              <p className="doctor-address">
                📍 {doctor.vicinity || doctor.formatted_address}
              </p>
              
              {doctor.types && (
                <div className="doctor-types">
                  {doctor.types
                    .filter(type => !type.includes('establishment') && !type.includes('point_of_interest'))
                    .slice(0, 3)
                    .map((type, i) => (
                      <span key={i} className="type-tag">
                        {type.replace(/_/g, ' ')}
                      </span>
                    ))
                  }
                </div>
              )}

              {doctor.opening_hours && (
                <div className="opening-hours">
                  <span className={`status ${doctor.opening_hours.open_now ? 'open' : 'closed'}`}>
                    {doctor.opening_hours.open_now ? '🟢 Open Now' : '🔴 Closed'}
                  </span>
                </div>
              )}

              {doctor.distance && (
                <p className="distance">
                  📏 {doctor.distance} away
                </p>
              )}
            </div>

            <div className="doctor-actions">
              {doctor.place_id && (
                <button 
                  onClick={() => window.open(`https://www.google.com/maps/place/?q=place_id:${doctor.place_id}`, '_blank')}
                  className="btn btn-outline btn-small"
                >
                  View on Maps
                </button>
              )}
              
              {doctor.formatted_phone_number && (
                <a 
                  href={`tel:${doctor.formatted_phone_number}`}
                  className="btn btn-primary btn-small"
                >
                  📞 Call
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default DoctorList