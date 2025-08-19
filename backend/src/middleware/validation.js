// Validation middleware for API endpoints

export const validateSymptoms = (req, res, next) => {
  const { symptoms } = req.body

  if (!symptoms || typeof symptoms !== 'string') {
    return res.status(400).json({
      success: false,
      error: 'Validation error',
      message: 'Symptoms are required and must be a string'
    })
  }

  if (symptoms.trim().length < 3) {
    return res.status(400).json({
      success: false,
      error: 'Validation error',
      message: 'Symptoms must be at least 3 characters long'
    })
  }

  if (symptoms.length > 2000) {
    return res.status(400).json({
      success: false,
      error: 'Validation error',
      message: 'Symptoms must be less than 2000 characters'
    })
  }

  // Optional age validation
  if (req.body.age !== undefined) {
    const age = parseInt(req.body.age)
    if (isNaN(age) || age < 1 || age > 120) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        message: 'Age must be a number between 1 and 120'
      })
    }
  }

  // Optional gender validation
  if (req.body.gender !== undefined) {
    const validGenders = ['male', 'female', 'other']
    if (!validGenders.includes(req.body.gender.toLowerCase())) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        message: 'Gender must be one of: male, female, other'
      })
    }
  }

  next()
}

export const validateLocation = (req, res, next) => {
  const { lat, lng } = req.query

  if (!lat || !lng) {
    return res.status(400).json({
      success: false,
      error: 'Validation error',
      message: 'Latitude and longitude are required'
    })
  }

  const latitude = parseFloat(lat)
  const longitude = parseFloat(lng)

  if (isNaN(latitude) || isNaN(longitude)) {
    return res.status(400).json({
      success: false,
      error: 'Validation error',
      message: 'Latitude and longitude must be valid numbers'
    })
  }

  if (latitude < -90 || latitude > 90) {
    return res.status(400).json({
      success: false,
      error: 'Validation error',
      message: 'Latitude must be between -90 and 90'
    })
  }

  if (longitude < -180 || longitude > 180) {
    return res.status(400).json({
      success: false,
      error: 'Validation error',
      message: 'Longitude must be between -180 and 180'
    })
  }

  // Optional radius validation
  if (req.query.radius !== undefined) {
    const radius = parseInt(req.query.radius)
    if (isNaN(radius) || radius < 100 || radius > 50000) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        message: 'Radius must be a number between 100 and 50000 meters'
      })
    }
  }

  next()
}

export const validateQuery = (req, res, next) => {
  const { userId, symptoms, analysis } = req.body

  if (!userId || typeof userId !== 'string') {
    return res.status(400).json({
      success: false,
      error: 'Validation error',
      message: 'User ID is required and must be a string'
    })
  }

  if (!symptoms || typeof symptoms !== 'string') {
    return res.status(400).json({
      success: false,
      error: 'Validation error',
      message: 'Symptoms are required and must be a string'
    })
  }

  if (!analysis || typeof analysis !== 'object') {
    return res.status(400).json({
      success: false,
      error: 'Validation error',
      message: 'Analysis is required and must be an object'
    })
  }

  // Optional age validation
  if (req.body.age !== undefined) {
    const age = parseInt(req.body.age)
    if (isNaN(age) || age < 1 || age > 120) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        message: 'Age must be a number between 1 and 120'
      })
    }
  }

  // Optional gender validation
  if (req.body.gender !== undefined) {
    const validGenders = ['male', 'female', 'other']
    if (!validGenders.includes(req.body.gender.toLowerCase())) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        message: 'Gender must be one of: male, female, other'
      })
    }
  }

  next()
}

export const validateUserId = (req, res, next) => {
  const { userId } = req.params

  if (!userId || typeof userId !== 'string') {
    return res.status(400).json({
      success: false,
      error: 'Validation error',
      message: 'User ID is required and must be a string'
    })
  }

  if (userId.length < 3 || userId.length > 128) {
    return res.status(400).json({
      success: false,
      error: 'Validation error',
      message: 'User ID must be between 3 and 128 characters'
    })
  }

  next()
}