import express from 'express'
import { analyzeSymptoms } from '../controllers/aiController.js'
import { validateSymptoms } from '../middleware/validation.js'

const router = express.Router()

// POST /api/ai - Analyze symptoms using Gemini AI
router.post('/', validateSymptoms, analyzeSymptoms)

export default router