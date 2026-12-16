// Базова автентифікація: перевіряє наявність заголовка Authorization.
// WWW-Authenticate змушує браузер показати вікно входу.
export function basicAuth(req, res, next) {
  if (!req.headers['authorization']) {
    res.set('WWW-Authenticate', 'Basic realm="Users"')
    return res.status(401).send('Access denied. No credentials sent.')
  }
  next()
}
