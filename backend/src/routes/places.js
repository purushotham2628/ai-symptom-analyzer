import express from 'express'
import { findNearbyPlaces } from '../controllers/placesController.js'
import { validateLocation } from '../middleware/validation.js'

const router = express.Router()

// GET /api/places - Find nearby healthcare providers
router.get('/', validateLocation, findNearbyPlaces)

export default router