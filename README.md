# ДЗ #3 Express.js — шаблонізатори PUG та EJS

Express-сервер з архітектурою MVC. Сторінки користувачів рендеряться через **PUG**, сторінки статей через **EJS**, стилі лежать у спільному CSS-файлі. Мідлвари з ДЗ #2 збережені.

## Встановлення та запуск

```bash
npm install
npm start        # http://localhost:3000
npm run dev      # з автоперезапуском (nodemon)
```

Порт за замовчуванням `3000`. Його можна змінити змінною середовища `PORT`.

## Структура

```
src/
├── server.mjs        # налаштування views, статики, мідлварів і маршрутів
├── models/           # дані в пам'яті (Map)
├── controllers/      # GET рендерить сторінки, POST/PUT/DELETE повертають JSON
├── routes/           # маршрути та їхні мідлвари
├── middlewares/      # логування, автентифікація, валідація, доступ, сесії, помилки
├── views/
│   ├── users/        # PUG: layout.pug, index.pug, show.pug
│   ├── articles/     # EJS: index.ejs, show.ejs
│   └── partials/     # EJS: header.ejs, footer.ejs
└── public/
    └── styles.css    # спільні стилі сторінок
```

Шаблонізатор обирається за розширенням файлу шаблону: `.pug` для користувачів, `.ejs` для статей.

## Маршрути

### Сторінки (HTML)

| Маршрут | Шаблонізатор | Шаблон | Що показує |
|---|---|---|---|
| `GET /users` | PUG | `users/index.pug` | Список користувачів з посиланнями на сторінки деталей |
| `GET /users/:userId` | PUG | `users/show.pug` | Деталі користувача, `404`, якщо його не знайдено |
| `GET /articles` | EJS | `articles/index.ejs` | Список статей з посиланнями на сторінки деталей |
| `GET /articles/:articleId` | EJS | `articles/show.ejs` | Деталі статті, `404`, якщо її не знайдено |
| `GET /` | — | — | Текст `Get root route` |

На кожній сторінці є навігація між розділами «Користувачі» та «Статті».

### API (JSON)

| Метод | Маршрут | Тіло | Відповідь |
|---|---|---|---|
| `POST` | `/users` | `{ "name" }` | `201` `{ id, name }`, `400` |
| `PUT` | `/users/:userId` | `{ "name" }` | `200` `{ id, name }`, `400`, `404` |
| `DELETE` | `/users/:userId` | — | `204`, `404` |
| `POST` | `/articles` | `{ "title" }` | `201` `{ id, title }`, `400`, `403` |
| `PUT` | `/articles/:articleId` | `{ "title" }` | `200` `{ id, title }`, `400`, `403`, `404` |
| `DELETE` | `/articles/:articleId` | — | `204`, `403`, `404` |

## Мідлвари

| Мідлвар | Де підключено | Що робить |
|---|---|---|
| `sessionMiddleware` | усі маршрути | Видає cookie `sid` і створює `req.session`. |
| `logRequests` | `/` | Логує час, метод і URL запиту. |
| `basicAuth` | `/users`, `/users/:userId` | Без заголовка `Authorization` повертає `401` і заголовок `WWW-Authenticate`, тому браузер показує вікно входу. Підходить будь-який логін і пароль. |
| `validateUserInput` | `POST`, `PUT` для users | Поле `name` має бути непорожнім рядком, інакше `400`. |
| `checkArticleAccess` | `/articles`, `/articles/:articleId` | `GET` доступний усім. Для `POST`, `PUT`, `DELETE` потрібен заголовок `X-User-Role: admin` або `editor`, інакше `403`. |
| `validateArticleInput` | `POST`, `PUT` для articles | Поле `title` має бути непорожнім рядком, інакше `400`. |
| `notFoundHandler` | після маршрутів | Неіснуючий маршрут повертає `404 Not Found`. |
| `errorHandler` | останнім | Будь-яка помилка повертає `500 Internal Server Error`. |

## Приклади

Відкрийте в браузері http://localhost:3000/articles або http://localhost:3000/users. На сторінці користувачів браузер попросить логін і пароль, можна ввести будь-які.

```bash
curl -X POST http://localhost:3000/users \
  -H "Authorization: Basic dXNlcjpwYXNz" \
  -H "Content-Type: application/json" \
  -d '{"name": "Олена"}'

curl -X POST http://localhost:3000/articles \
  -H "X-User-Role: editor" \
  -H "Content-Type: application/json" \
  -d '{"title": "Мідлвари в Express"}'
```
