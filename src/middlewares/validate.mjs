// Перевіряє, що поле в тілі запиту — непорожній рядок
const validateField = (field) => (req, res, next) => {
  const value = req.body?.[field]
  if (typeof value !== 'string' || value.trim() === '') {
    return res.status(400).send(`Bad Request: field "${field}" is required`)
  }
  next()
}

export const validateUserInput = validateField('name')
export const validateArticleInput = validateField('title')
