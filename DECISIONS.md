# DECISIONS.md

1. **Backend**: Node.js + Express 5 + Prisma (SQLite)  
   - Простая настройка, поддержка миграций и атомарных операций для гонки.

2. **Frontend**: Vue 3 + Composition API + Vue Router  
   - Pinia не использовался — минимальный функционал через composables и props.  
   - Чистая структура: `pages`, `components`, `composables`.

3. **Database**: SQLite через Prisma  
   - Легковесно, достаточно для тестового задания  
   - Seed и миграции для тестовых пользователей и заявок.

4. **Race condition**: защищено через `updateMany` с условием на `status`  
   - Только один мастер может взять заявку одновременно  
   - Второй получает 409 Conflict

5. **Testing**: Jest + Supertest  
   - Проверка создания заявки и гонки  
   - Поддержка ESM для `import/export`

6. **Frontend styling**: минимальные стили для аккуратного UI  
   - Выравнивание, отступы, цвета статусов

7. **Project structure**:
backend/
src/
app.js
server.js
prismaClient.js
tests/
createRequest.test.js
takeRequest.test.js
package.json
jest.config.cjs
frontend/
src/
pages/
components/
composables/
router/
package.json