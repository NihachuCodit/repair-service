# Repair Service App

Веб-приложение для приёма и обработки заявок в ремонтную службу.

## 🚀 Быстрый запуск

### Бэкенд
```bash
cd backend
npm install
npx prisma migrate dev --name init
npm run seed
npm run dev

Сервер: http://localhost:3000


### Фронтенд
cd frontend
npm install
npm run dev

Фронтенд: http://localhost:5173


Тестовые пользователи

Dispatcher (диспетчер)

Master One, Master Two (мастера)


Функционал

Создание заявки (new)

Панель диспетчера: фильтр, назначение мастера (assigned), отмена (canceled)

Панель мастера: "Взять в работу" (in_progress), "Завершить" (done)


Тесты

cd backend

npm test

• createRequest.test.js — создание заявки

• takeRequest.test.js — проверка гонки при взятии заявки