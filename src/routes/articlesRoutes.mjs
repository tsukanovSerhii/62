import { Router } from 'express'
import { checkArticleAccess } from '../middlewares/checkArticleAccess.mjs'
import { validateArticleInput } from '../middlewares/validate.mjs'
import controller from '../controllers/articlesController.mjs'

const router = Router()

// Перевірка прав доступу для всіх маршрутів /articles
router.use(checkArticleAccess)

router.route('/').get(controller.getAll).post(validateArticleInput, controller.create)

router
  .route('/:articleId')
  .get(controller.getById)
  .put(validateArticleInput, controller.update)
  .delete(controller.remove)

export default router
