import Query from '../models/Query.js'

export const saveQuery = async (req, res) => {
  try {
    const { userId, symptoms, age, gender, analysis, timestamp } = req.body

    const query = new Query({
      userId,
      symptoms,
      age,
      gender,
      analysis,
      timestamp: timestamp ? new Date(timestamp) : new Date()
    })

    const savedQuery = await query.save()

    res.status(201).json({
      success: true,
      message: 'Query saved successfully',
      queryId: savedQuery._id,
      timestamp: savedQuery.timestamp
    })

  } catch (error) {
    console.error('Save query error:', error)
    
    res.status(500).json({
      success: false,
      error: 'Failed to save query',
      message: process.env.NODE_ENV === 'production' 
        ? 'An error occurred while saving your query' 
        : error.message
    })
  }
}

export const getUserQueries = async (req, res) => {
  try {
    const { userId } = req.params
    const { limit = 10, page = 1 } = req.query

    const limitNum = parseInt(limit)
    const pageNum = parseInt(page)
    const skip = (pageNum - 1) * limitNum

    const queries = await Query.find({ userId })
      .sort({ timestamp: -1 })
      .limit(limitNum)
      .skip(skip)
      .select('-__v')

    const totalQueries = await Query.countDocuments({ userId })
    const totalPages = Math.ceil(totalQueries / limitNum)

    res.json({
      success: true,
      queries,
      pagination: {
        currentPage: pageNum,
        totalPages,
        totalQueries,
        hasNextPage: pageNum < totalPages,
        hasPrevPage: pageNum > 1
      }
    })

  } catch (error) {
    console.error('Get user queries error:', error)
    
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve queries',
      message: process.env.NODE_ENV === 'production' 
        ? 'An error occurred while retrieving your query history' 
        : error.message
    })
  }
}