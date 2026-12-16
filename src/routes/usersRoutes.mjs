import { Router } from 'express'
import { basicAuth } from '../middlewares/basicAuth.mjs'
import { validateUserInput } from '../middlewares/validate.mjs'
import controller from '../controllers/usersController.mjs'

const router = Router()

// Автентифікація для всіх маршрутів /users
router.use(basicAuth)

router.route('/').get(controller.getAll).post(validateUserInput, controller.create)

router
  .route('/:userId')
  .get(controller.getById)
  .put(validateUserInput, controller.update)
  .delete(controller.remove)

export default router
