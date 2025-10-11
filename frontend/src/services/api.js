const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';


class ApiService {
  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}/api${endpoint}`;

    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    }

    try {
      const response = await fetch(url, config)
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      return await response.json()
    } catch (error) {
      console.error('API request failed:', error)
      throw error
    }
  }

  // Analyze symptoms using AI
  async analyzeSymptoms(symptoms, userId = null) {
    return this.request('/ai', {
      method: 'POST',
      body: JSON.stringify({ symptoms, userId })
    })
  }

  // Find nearby healthcare providers
  async findNearbyDoctors(latitude, longitude, radius = 5000) {
    const params = new URLSearchParams({
      lat: latitude.toString(),
      lng: longitude.toString(),
      radius: radius.toString()
    })
    
    return this.request(`/places?${params}`)
  }

  // Save user query to database
  async saveQuery(queryData) {
    return this.request('/queries', {
      method: 'POST',
      body: JSON.stringify(queryData)
    })
  }

  // Get user query history
  async getUserHistory(userId) {
    return this.request(`/queries/${userId}`)
  }
}

export default new ApiService()