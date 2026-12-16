// CRUD-контролер для моделі. GET-запити віддають HTML-сторінки, решта — JSON.
// Вхідні дані вже перевірені мідлварами.
export function createController(model, field, idParam, views) {
  return {
    getAll(req, res) {
      res.render(views.list, { items: model.findAll() })
    },
    getById(req, res) {
      const item = model.findById(req.params[idParam])
      if (!item) return res.status(404).send('Not Found')
      res.render(views.detail, { item })
    },
    create(req, res) {
      res.status(201).json(model.create(req.body[field]))
    },
    update(req, res) {
      const item = model.update(req.params[idParam], req.body[field])
      if (!item) return res.status(404).send('Not Found')
      res.json(item)
    },
    remove(req, res) {
      if (!model.remove(req.params[idParam])) return res.status(404).send('Not Found')
      res.status(204).end()
    }
  }
}
