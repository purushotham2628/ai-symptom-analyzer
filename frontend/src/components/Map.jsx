import React, { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Fix for default marker icons in Leaflet
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
})

function Map({ doctors, userLocation }) {
  const mapRef = useRef(null)
  const mapInstanceRef = useRef(null)
  const markersRef = useRef([])

  useEffect(() => {
    initializeMap()

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove()
        mapInstanceRef.current = null
      }
    }
  }, [])

  useEffect(() => {
    if (mapInstanceRef.current && doctors) {
      updateMapMarkers()
    }
  }, [doctors, userLocation])

  const initializeMap = () => {
    if (!mapRef.current || mapInstanceRef.current) return

    const defaultLocation = userLocation || { lat: 40.7128, lng: -74.0060 }

    mapInstanceRef.current = L.map(mapRef.current).setView(
      [defaultLocation.lat, defaultLocation.lng],
      13
    )

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(mapInstanceRef.current)

    if (userLocation) {
      const userIcon = L.divIcon({
        className: 'user-location-marker',
        html: '<div style="background-color: #2563eb; width: 20px; height: 20px; border-radius: 50%; border: 3px solid white; box-shadow: 0 0 10px rgba(0,0,0,0.3);"></div>',
        iconSize: [20, 20],
        iconAnchor: [10, 10]
      })

      L.marker([userLocation.lat, userLocation.lng], { icon: userIcon })
        .addTo(mapInstanceRef.current)
        .bindPopup('<b>Your Location</b>')
    }

    updateMapMarkers()
  }

  const updateMapMarkers = () => {
    if (!mapInstanceRef.current) return

    markersRef.current.forEach(marker => marker.remove())
    markersRef.current = []

    if (!doctors || doctors.length === 0) return

    const bounds = L.latLngBounds()

    if (userLocation) {
      bounds.extend([userLocation.lat, userLocation.lng])
    }

    doctors.forEach((doctor) => {
      if (doctor.geometry && doctor.geometry.location) {
        const { lat, lng } = doctor.geometry.location

        const doctorIcon = L.divIcon({
          className: 'doctor-marker',
          html: '<div style="background-color: #dc2626; width: 30px; height: 30px; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); border: 2px solid white; box-shadow: 0 2px 5px rgba(0,0,0,0.3);"><div style="transform: rotate(45deg); margin: 7px 0 0 7px; color: white; font-size: 16px;">+</div></div>',
          iconSize: [30, 30],
          iconAnchor: [15, 30],
          popupAnchor: [0, -30]
        })

        const marker = L.marker([lat, lng], { icon: doctorIcon })
          .addTo(mapInstanceRef.current)
          .bindPopup(`
            <div style="min-width: 200px;">
              <h4 style="margin: 0 0 8px 0; color: #1f2937; font-size: 14px; font-weight: 600;">${doctor.name}</h4>
              <p style="margin: 0 0 4px 0; font-size: 12px; color: #6b7280;">${doctor.vicinity || doctor.formatted_address || 'Address not available'}</p>
              ${doctor.rating ? `<p style="margin: 0 0 4px 0; font-size: 12px;">⭐ ${doctor.rating}/5</p>` : ''}
              ${doctor.distance ? `<p style="margin: 0; font-size: 12px; color: #2563eb;">📍 ${doctor.distance}</p>` : ''}
            </div>
          `)

        markersRef.current.push(marker)
        bounds.extend([lat, lng])
      }
    })

    if (bounds.isValid()) {
      mapInstanceRef.current.fitBounds(bounds, { padding: [50, 50] })
    }
  }

  return (
    <div className="map-container">
      <div
        ref={mapRef}
        className="map"
        style={{
          width: '100%',
          height: '400px',
          borderRadius: '8px',
          overflow: 'hidden',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }}
      />
    </div>
  )
}

export default Map
