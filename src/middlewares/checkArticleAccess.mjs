const EDITOR_ROLES = ['admin', 'editor']

// Читати статті можуть усі, змінювати — лише ролі з EDITOR_ROLES (заголовок X-User-Role)
export function checkArticleAccess(req, res, next) {
  if (req.method === 'GET') return next()

  if (!EDITOR_ROLES.includes(req.headers['x-user-role'])) {
    return res.status(403).send('Forbidden: insufficient permissions')
  }
  next()
}
