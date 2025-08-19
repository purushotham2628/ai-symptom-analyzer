import { Client } from '@googlemaps/google-maps-services-js'

const client = new Client({})

export const findNearbyPlaces = async (req, res) => {
  try {
    const { lat, lng, radius = 5000, type = 'hospital' } = req.query

    const latitude = parseFloat(lat)
    const longitude = parseFloat(lng)
    const searchRadius = parseInt(radius)

    // Search for healthcare facilities
    const searchTypes = ['hospital', 'doctor', 'pharmacy', 'health']
    const allPlaces = []

    for (const searchType of searchTypes) {
      try {
        const response = await client.placesNearby({
          params: {
            location: { lat: latitude, lng: longitude },
            radius: searchRadius,
            type: searchType,
            key: process.env.MAPS_API_KEY,
          },
        })

        if (response.data.results) {
          allPlaces.push(...response.data.results)
        }
      } catch (typeError) {
        console.warn(`Error searching for ${searchType}:`, typeError.message)
      }
    }

    // Remove duplicates based on place_id
    const uniquePlaces = allPlaces.filter((place, index, self) =>
      index === self.findIndex(p => p.place_id === place.place_id)
    )

    // Sort by rating and distance (rating takes priority)
    const sortedPlaces = uniquePlaces
      .filter(place => place.business_status !== 'CLOSED_PERMANENTLY')
      .sort((a, b) => {
        // First sort by rating (higher is better)
        if (a.rating && b.rating) {
          if (Math.abs(a.rating - b.rating) > 0.5) {
            return b.rating - a.rating
          }
        }
        
        // Then by distance (closer is better)
        const distanceA = calculateDistance(latitude, longitude, 
          a.geometry.location.lat, a.geometry.location.lng)
        const distanceB = calculateDistance(latitude, longitude, 
          b.geometry.location.lat, b.geometry.location.lng)
        
        return distanceA - distanceB
      })
      .slice(0, 20) // Limit to 20 results

    // Add distance information to each place
    const placesWithDistance = sortedPlaces.map(place => {
      const distance = calculateDistance(
        latitude, longitude,
        place.geometry.location.lat, place.geometry.location.lng
      )
      
      return {
        ...place,
        distance: formatDistance(distance)
      }
    })

    res.json({
      success: true,
      places: placesWithDistance,
      count: placesWithDistance.length,
      searchParams: {
        location: { lat: latitude, lng: longitude },
        radius: searchRadius,
        types: searchTypes
      }
    })

  } catch (error) {
    console.error('Places search error:', error)
    
    res.status(500).json({
      success: false,
      error: 'Failed to find nearby places',
      message: process.env.NODE_ENV === 'production' 
        ? 'An error occurred while searching for healthcare providers' 
        : error.message
    })
  }
}

// Helper function to calculate distance between two points
function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371 // Radius of the Earth in kilometers
  const dLat = deg2rad(lat2 - lat1)
  const dLon = deg2rad(lon2 - lon1)
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  const distance = R * c // Distance in kilometers
  return distance
}

function deg2rad(deg) {
  return deg * (Math.PI / 180)
}

function formatDistance(distance) {
  if (distance < 1) {
    return `${Math.round(distance * 1000)}m`
  } else {
    return `${distance.toFixed(1)}km`
  }
}