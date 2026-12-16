import express from 'express'
import path from 'node:path'
import { sessionMiddleware } from './middlewares/session.mjs'
import { notFoundHandler, errorHandler } from './middlewares/errorHandlers.mjs'
import rootRoutes from './routes/rootRoutes.mjs'
import usersRoutes from './routes/usersRoutes.mjs'
import articlesRoutes from './routes/articlesRoutes.mjs'

const PORT = process.env.PORT || 3000
const app = express()

// Шаблони: users — PUG, articles — EJS (рушій обирається за розширенням файлу)
app.set('views', path.join(import.meta.dirname, 'views'))

app.use(express.static(path.join(import.meta.dirname, 'public')))
app.use(express.json())
app.use(sessionMiddleware)

app.use('/', rootRoutes)
app.use('/users', usersRoutes)
app.use('/articles', articlesRoutes)

// Обробники помилок — після всіх маршрутів
app.use(notFoundHandler)
app.use(errorHandler)

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`)
})
