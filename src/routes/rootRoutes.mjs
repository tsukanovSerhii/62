import { Router } from 'express'
import { logRequests } from '../middlewares/logRequests.mjs'
import { getRoot } from '../controllers/rootController.mjs'

const router = Router()

// Логування запитів до кореневого маршруту
router.get('/', logRequests, getRoot)

export default router
