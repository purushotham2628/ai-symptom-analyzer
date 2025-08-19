import React, { useEffect, useRef } from 'react'

function Map({ doctors, userLocation, onLocationChange }) {
  const mapRef = useRef(null)
  const mapInstanceRef = useRef(null)
  const markersRef = useRef([])

  useEffect(() => {
    // Load Google Maps script if not already loaded
    if (!window.google) {
      const script = document.createElement('script')
      script.src = `https://maps.googleapis.com/maps/api/js?key=${import.meta.env.VITE_MAPS_API_KEY}&libraries=places`
      script.async = true
      script.defer = true
      script.onload = initializeMap
      document.head.appendChild(script)
    } else {
      initializeMap()
    }
  }, [])

  useEffect(() => {
    if (mapInstanceRef.current && doctors) {
      updateMapMarkers()
    }
  }, [doctors])

  const initializeMap = () => {
    if (!mapRef.current || !window.google) return

    const defaultLocation = userLocation || { lat: 40.7128, lng: -74.0060 } // NYC default

    mapInstanceRef.current = new window.google.maps.Map(mapRef.current, {
      center: defaultLocation,
      zoom: 13,
      styles: [
        {
          featureType: 'poi.medical',
          elementType: 'geometry',
          stylers: [{ color: '#ffeaa7' }]
        }
      ]
    })

    // Add user location marker
    if (userLocation) {
      new window.google.maps.Marker({
        position: userLocation,
        map: mapInstanceRef.current,
        title: 'Your Location',
        icon: {
          url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
            <svg width="24" height="24" viewBox="0 0 24 24" fill="#2563eb" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="12" r="8" fill="#2563eb" stroke="white" stroke-width="2"/>
            </svg>
          `),
          scaledSize: new window.google.maps.Size(24, 24)
        }
      })
    }

    updateMapMarkers()
  }

  const updateMapMarkers = () => {
    if (!mapInstanceRef.current || !window.google) return

    // Clear existing markers
    markersRef.current.forEach(marker => marker.setMap(null))
    markersRef.current = []

    if (!doctors || doctors.length === 0) return

    // Add doctor markers
    doctors.forEach((doctor, index) => {
      if (doctor.geometry && doctor.geometry.location) {
        const marker = new window.google.maps.Marker({
          position: {
            lat: doctor.geometry.location.lat,
            lng: doctor.geometry.location.lng
          },
          map: mapInstanceRef.current,
          title: doctor.name,
          icon: {
            url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
              <svg width="24" height="24" viewBox="0 0 24 24" fill="#dc2626" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
            `),
            scaledSize: new window.google.maps.Size(24, 24)
          }
        })

        // Add info window
        const infoWindow = new window.google.maps.InfoWindow({
          content: `
            <div style="padding: 8px; max-width: 200px;">
              <h4 style="margin: 0 0 8px 0; color: #1f2937;">${doctor.name}</h4>
              <p style="margin: 0 0 4px 0; font-size: 14px; color: #6b7280;">${doctor.vicinity || doctor.formatted_address}</p>
              ${doctor.rating ? `<p style="margin: 0; font-size: 14px;">⭐ ${doctor.rating}/5</p>` : ''}
            </div>
          `
        })

        marker.addListener('click', () => {
          infoWindow.open(mapInstanceRef.current, marker)
        })

        markersRef.current.push(marker)
      }
    })

    // Adjust map bounds to show all markers
    if (doctors.length > 0) {
      const bounds = new window.google.maps.LatLngBounds()
      
      if (userLocation) {
        bounds.extend(userLocation)
      }
      
      doctors.forEach(doctor => {
        if (doctor.geometry && doctor.geometry.location) {
          bounds.extend({
            lat: doctor.geometry.location.lat,
            lng: doctor.geometry.location.lng
          })
        }
      })
      
      mapInstanceRef.current.fitBounds(bounds)
    }
  }

  return (
    <div className="map-container">
      <div ref={mapRef} className="map" style={{ width: '100%', height: '400px' }}>
        <div className="map-loading">
          <p>Loading map...</p>
        </div>
      </div>
    </div>
  )
}

export default Map