// Неіснуючі маршрути (404)
export function notFoundHandler(req, res) {
  res.status(404).send('Not Found')
}

// Глобальна обробка помилок (500)
export function errorHandler(err, req, res, next) {
  console.error(err.stack)
  res.status(500).send('Internal Server Error')
}
