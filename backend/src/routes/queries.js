import express from 'express'
import { saveQuery, getUserQueries } from '../controllers/queriesController.js'
import { validateQuery, validateUserId } from '../middleware/validation.js'

const router = express.Router()

// POST /api/queries - Save user query
router.post('/', validateQuery, saveQuery)

// GET /api/queries/:userId - Get user query history
router.get('/:userId', validateUserId, getUserQueries)

export default router