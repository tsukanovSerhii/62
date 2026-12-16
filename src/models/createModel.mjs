// Модель колекції, що зберігається у Map
export function createModel(field, seed = []) {
  const store = new Map(seed)
  let nextId = store.size + 1
  const toDto = (id, item) => ({ id, [field]: item[field] })

  return {
    findAll: () => [...store].map(([id, item]) => toDto(id, item)),
    findById: (id) => (store.has(id) ? toDto(id, store.get(id)) : null),
    create: (value) => {
      const id = String(nextId++)
      store.set(id, { [field]: value })
      return toDto(id, store.get(id))
    },
    update: (id, value) => {
      if (!store.has(id)) return null
      store.set(id, { [field]: value })
      return toDto(id, store.get(id))
    },
    remove: (id) => store.delete(id)
  }
}
