import userModel from '../models/userModel.mjs'
import { createController } from './createController.mjs'

// Сторінки користувачів — PUG
export default createController(userModel, 'name', 'userId', {
  list: 'users/index.pug',
  detail: 'users/show.pug'
})
