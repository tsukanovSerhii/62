import articleModel from '../models/articleModel.mjs'
import { createController } from './createController.mjs'

// Сторінки статей — EJS
export default createController(articleModel, 'title', 'articleId', {
  list: 'articles/index.ejs',
  detail: 'articles/show.ejs'
})
