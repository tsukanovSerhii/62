import { randomUUID } from 'node:crypto'

const sessions = new Map()

// Проста сесія в пам'яті на основі cookie "sid"
export function sessionMiddleware(req, res, next) {
  let sid = req.headers.cookie?.match(/(?:^|;\s*)sid=([^;]+)/)?.[1]

  if (!sid || !sessions.has(sid)) {
    sid = randomUUID()
    sessions.set(sid, { views: 0 })
    res.setHeader('Set-Cookie', `sid=${sid}; Path=/; HttpOnly`)
  }

  req.session = sessions.get(sid)
  req.session.views++
  next()
}
