export const findNearbyPlaces = async (req, res) => {
  try {
    const { lat, lng, radius = 5000 } = req.query

    const latitude = parseFloat(lat)
    const longitude = parseFloat(lng)
    const searchRadius = parseInt(radius)

    if (isNaN(latitude) || isNaN(longitude)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid coordinates provided'
      })
    }

    const radiusInMeters = Math.min(searchRadius, 10000)

    const overpassQuery = `
      [out:json][timeout:25];
      (
        node["amenity"~"hospital|clinic|doctors|pharmacy|dentist"](around:${radiusInMeters},${latitude},${longitude});
        way["amenity"~"hospital|clinic|doctors|pharmacy|dentist"](around:${radiusInMeters},${latitude},${longitude});
        relation["amenity"~"hospital|clinic|doctors|pharmacy|dentist"](around:${radiusInMeters},${latitude},${longitude});
      );
      out center;
    `

    const overpassUrl = 'https://overpass-api.de/api/interpreter'
    const response = await fetch(overpassUrl, {
      method: 'POST',
      body: overpassQuery,
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      }
    })

    if (!response.ok) {
      throw new Error(`Overpass API returned ${response.status}`)
    }

    const data = await response.json()

    const places = data.elements
      .filter(element => element.tags && element.tags.name)
      .map(element => {
        const lat = element.lat || element.center?.lat
        const lon = element.lon || element.center?.lon

        const distance = calculateDistance(
          latitude, longitude,
          lat, lon
        )

        return {
          place_id: element.id.toString(),
          name: element.tags.name,
          vicinity: formatAddress(element.tags),
          formatted_address: formatAddress(element.tags),
          geometry: {
            location: {
              lat: lat,
              lng: lon
            }
          },
          rating: null,
          types: [element.tags.amenity],
          business_status: 'OPERATIONAL',
          distance: formatDistance(distance),
          distanceValue: distance,
          phone: element.tags.phone,
          website: element.tags.website,
          opening_hours: element.tags.opening_hours
        }
      })
      .filter(place => place.geometry.location.lat && place.geometry.location.lng)
      .sort((a, b) => a.distanceValue - b.distanceValue)
      .slice(0, 20)

    res.json({
      success: true,
      places: places,
      count: places.length,
      searchParams: {
        location: { lat: latitude, lng: longitude },
        radius: radiusInMeters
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

function formatAddress(tags) {
  const parts = []

  if (tags['addr:street']) {
    let street = tags['addr:street']
    if (tags['addr:housenumber']) {
      street = `${tags['addr:housenumber']} ${street}`
    }
    parts.push(street)
  }

  if (tags['addr:city']) parts.push(tags['addr:city'])
  if (tags['addr:postcode']) parts.push(tags['addr:postcode'])

  return parts.length > 0 ? parts.join(', ') : 'Address not available'
}

function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371
  const dLat = deg2rad(lat2 - lat1)
  const dLon = deg2rad(lon2 - lon1)
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  const distance = R * c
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
