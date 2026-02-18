18.02.2026 13:43

Мне нужно выполнить задание с использованием AI. Вот условия:
Тестовое задание: Веб-сервис “Заявки в ремонтную службу”
Важно: с самого начала проекта создайте файл PROMPTS.md и фиксируйте туда каждый ваш запрос к AI с полным содержанием, датой и временем. Это один из ключевых файлов проверки.
Что нужно сделать
Соберите небольшое веб-приложение для приёма и обработки заявок в ремонтную службу.
Сдача: ссылка на Git-репозиторий (GitHub/GitLab), скриншоты трёх страниц, ссылка на деплой (по желанию).
Важно: проект должен запускаться локально. Покупать VPS/сервер не нужно.

Функционал (обязательный минимум)
Роли (упрощённо): диспетчер и мастер.
… (дальше условия задания)

Давай накидаем архитектуру проекта, какие инструменты могут понадобиться. Предпочитаю писать на Vue Composition API. Я не силён в беке, так что тут всё под твоё усмотрение — минимальный стек.

18.02.2026 13:45

Супер, давай начнём. Напиши порядок моих действий — инициализацию проекта.

18.02.2026 13:52

Ошибка на шаге Установить зависимости npm error code ECONNRESET npm error syscall read npm error errno -4077 npm error network read ECONNRESET npm error network This is a problem related to network connectivity. npm error network In most cases you are behind a proxy or have bad network setti ngs. npm error network npm error network If you are behind a proxy, please make sure that the npm error network 'proxy' config is set properly. See: 'npm help config' npm error A complete log of this run can be found in: C:\Users\doomp\AppData\Loc al\npm-cache\_logs\2026-02-18T10_51_42_602Z-debug-0.log npm error code ECONNRESET npm error syscall read npm error errno ECONNRESET npm error network Invalid response body while trying to fetch https://registry.n pmjs.org/prisma: read ECONNRESET npm error network This is a problem related to network connectivity. npm error network In most cases you are behind a proxy or have bad network setti ngs. npm error network npm error network If you are behind a proxy, please make sure that the npm error network 'proxy' config is set properly. See: 'npm help config' npm error A complete log of this run can be found in: C:\Users\doomp\AppData\Loc al\npm-cache\_logs\2026-02-18T10_51_55_512Z-debug-0.log npm error code ECONNRESET npm error syscall read npm error errno ECONNRESET npm error network Invalid response body while trying to fetch https://registry.n pmjs.org/nodemon: read ECONNRESET npm error network This is a problem related to network connectivity. npm error network In most cases you are behind a proxy or have bad network setti ngs. npm error network npm error network If you are behind a proxy, please make sure that the npm error network 'proxy' config is set properly. See: 'npm help config' npm error A complete log of this run can be found in: C:\Users\doomp\AppData\Loc al\npm-cache\_logs\2026-02-18T10_52_10_746Z-debug-0.log

18.02.2026 13:54

Я использую VPN. express, prisma и pnpm выдают следующую ошибку: npm error code ECONNRESET npm error syscall read npm error errno ECONNRESET npm error network Invalid response body while trying to fetch https://registry.n pmjs.org/pnpm: read ECONNRESET npm error network This is a problem related to network connectivity. npm error network In most cases you are behind a proxy or have bad network setti ngs. npm error network npm error network If you are behind a proxy, please make sure that the npm error network 'proxy' config is set properly. See: 'npm help config' npm error A complete log of this run can be found in: C:\Users\doomp\AppData\Loc al\npm-cache\_logs\2026-02-18T10_59_23_872Z-debug-0.log

18.02.2026 14:04

Проблема была в DNS, теперь всё установил :) Проблема на шаге Создать миграцию: $ npx prisma migrate dev --name init Loaded Prisma config from prisma.config.ts. Prisma schema loaded from prisma\schema.prisma. Error: Prisma schema validation - (get-config wasm) Error code: P1012 error: The datasource property url is no longer supported in schema files. Mov e connection URLs for Migrate to prisma.config.ts and pass either adapter fo r a direct database connection or accelerateUrl for Accelerate to the PrismaC lient constructor. See https://pris.ly/d/config-datasource and https://pris.ly/ d/prisma7-client-config --> prisma\schema.prisma:9 | 8 | provider = "sqlite" 9 | url = env("DATABASE_URL") | Validation Error Count: 1 [Context: getConfig] Prisma CLI Version : 7.4.0

18.02.2026 14:06

Хорошо, миграция прошла. Что дальше?

18.02.2026 14:09

Все команды выдают следующее: $ npx prisma db seed Environment variables loaded from .env Running seed command node prisma/seed.js ... node:internal/modules/cjs/loader:1424 throw err; ^ Error: Cannot find module 'Y:\repair-service-app\backend\prisma\seed.js' at Module._resolveFilename (node:internal/modules/cjs/loader:1421:15) at defaultResolveImpl (node:internal/modules/cjs/loader:1059:19) at resolveForCJSWithHooks (node:internal/modules/cjs/loader:1064:22) at Module._load (node:internal/modules/cjs/loader:1227:37) at TracingChannel.traceSync (node:diagnostics_channel:328:14) at wrapModuleLoad (node:internal/modules/cjs/loader:245:24) at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main :154:5) at node:internal/main/run_main_module:33:47 { code: 'MODULE_NOT_FOUND', requireStack: [] } Node.js v24.13.0 An error occurred while running the seed command: Error: Command failed with exit code 1: node prisma/seed.js

18.02.2026 14:11

Супер, всё работает: $ npx prisma db seed Environment variables loaded from .env Running seed command node prisma/seed.js ... Seed completed The seed command has been executed.

18.02.2026 14:13

Я запустил проект и вот, что я увидел: [{"id":4,"name":"Dispatcher","role":"dispatcher"},{"id":5,"name":"Master One","role":"master"},{"id":6,"name":"Master Two","role":"master"}].

18.02.2026 14:17

Давай закончим с бэком — всё, что мы можем сделать на этом шаге. А потом фронт, на самое сладкое!

18.02.2026 14:18

Я не увидел никаких изменений на сервере localhost'а, при проверке.

18.02.2026 14:21

Просто сверимся на этом этапе. Вот localhots/users: [{"id":4,"name":"Dispatcher","role":"dispatcher"},{"id":5,"name":"Master One","role":"master"},{"id":6,"name":"Master Two","role":"master"}] и requests: Petrov","phone":"987654321","address":"SPB","problemText":"Fridge not working","status":"new","assignedToId":null,"createdAt":"2026-02-18T11:14:01.393Z","updatedAt":"2026-02-18T11:14:01.393Z"}] Всё после запуска тестовых команд.

18.02.2026 14:22

Круто! Давай сделаем фронт. Я думаю, в рамках тестового можно обойтись максимально простой структурой. Без TS. Pinia — как думаешь, стоит ли добавлять? Vue router, скорее всего must have, но технически можем всё вынести в composables.

18.02.2026 14:24

Окей, давай немного подебажим. Если что, я выбрал использовать router на этапе создания npm create vue@latest. Так что index.js для router находится в src/router. Вот ошибка на localhost: [plugin:vite:import-analysis] Failed to resolve import "./pages/CreateRequest.vue" from "src/router/index.js". Does the file exist? Y:/repair-service-app/frontend/src/router/index.js:2:27 1 | import { createRouter, createWebHistory } from 'vue-router'; 2 | import CreateRequest from './pages/CreateRequest.vue'; | ^ 3 | import DispatcherPanel from './pages/DispatcherPanel.vue'; 4 | import MasterPanel from './pages/MasterPanel.vue';

18.02.2026 14:31

Нет, файлы на месте. Вот структура проекта: Mack@Mack MINGW64 /y/repair-service-app/frontend (master) $ ls README.md jsconfig.json package-lock.json public/ vite.config.js index.html node_modules/ package.json src/ Mack@Mack MINGW64 /y/repair-service-app/frontend/src (master) $ ls App.vue assets/ composables/ pages/ views/ api/ components/ main.js router/ Mack@Mack MINGW64 /y/repair-service-app/frontend/src/router (master) $ ls index.js Mack@Mack MINGW64 /y/repair-service-app/frontend/src/pages (master) $ ls CreateRequest.vue DispatcherPanel.vue MasterPanel.vue

18.02.2026 14:35

Вариант 4 помог. Век живи — век учись :) Есть Create Request окно и Input'ы. Что дальше?

18.02.2026 14:38

Хорошо, всё работает. Давай сделаем DispatcherPanel.vue и MasterPanel.vue.

18.02.2026 14:42

Окей, страницы созданы. Новые заявки корректно отображаются в Dispatcher Panel, но переключение Filter by status не работает (работает только в all, при переключении — все заявки исчезают до reload). При assign, задача не снимается (ничего не происходит). В Master Panel не отображаются назначенные мастера Исправь и скнь полные файлы.

18.02.2026 14:47

Хорошо, панель переключается и мастер назначается и статус заявки изменяется в Dispatcher Panel, но не отображается в Master Panel.

18.02.2026 14:49

Хорошо, всё корректно работает. Сыровато, давай добавим минимальных стилей.

18.02.2026 14:52

Хорошо, один быстрый фикс, давай сдвинем Repair Service App Current User: None Весь блок на margin-left: 20px, чтобы был небольшой отступ с краю.

18.02.2026 14:56

Отлично, я немного поигрался со стилями, чтобы всё было по единому левому краю. Стили есть, теперь не стыдно отправлять будет :) . Что там дальше?

18.02.2026 14:59

Давай займёмся тестами. В этот рад не должно быть больше, нужно всего два. Что за race_test.sh и зачем он нужен?

18.02.2026 15:01

Добавил тесты, все упали :) $ cd backend npm i -D jest supertest npx jest bash: cd: backend: No such file or directory up to date, audited 431 packages in 1s 75 packages are looking for funding run npm fund for details found 0 vulnerabilities FAIL tests/createRequest.test.js ● Test suite failed to run Jest encountered an unexpected token Jest failed to parse a file. This happens e.g. when your code or its depende ncies use non-standard JavaScript syntax, or when Jest is not configured to supp ort such syntax. Out of the box Jest supports Babel, which will be used to transform your fil es into valid JS based on your Babel configuration. By default "node_modules" folder is ignored by transformers. Here's what you can do: • If you are trying to use ECMAScript Modules, see https://jestjs.io/docs/e cmascript-modules for how to enable it. • If you are trying to use TypeScript, see https://jestjs.io/docs/getting-s tarted#using-typescript • To have some of your "node_modules" files transformed, you can specify a custom "transformIgnorePatterns" in your config. • If you need a custom transformation, specify a "transform" option in your config. • If you simply want to mock your non-JS modules (e.g. binary assets) you c an stub them out with the "moduleNameMapper" config option. You'll find more details and examples of these config options in the docs: https://jestjs.io/docs/configuration For information about custom transformations, see: https://jestjs.io/docs/code-transformation Details: Y:\repair-service-app\backend\tests\createRequest.test.js:1 import request from 'supertest'; ^^^^^^ SyntaxError: Cannot use import statement outside a module at Runtime.createScriptFromCode (node_modules/jest-runtime/build/index.js: 1318:40) FAIL tests/takeRequest.test.js ● Test suite failed to run Jest encountered an unexpected token Jest failed to parse a file. This happens e.g. when your code or its depende ncies use non-standard JavaScript syntax, or when Jest is not configured to supp ort such syntax. Out of the box Jest supports Babel, which will be used to transform your fil es into valid JS based on your Babel configuration. By default "node_modules" folder is ignored by transformers. Here's what you can do: • If you are trying to use ECMAScript Modules, see https://jestjs.io/docs/e cmascript-modules for how to enable it. • If you are trying to use TypeScript, see https://jestjs.io/docs/getting-s tarted#using-typescript • To have some of your "node_modules" files transformed, you can specify a custom "transformIgnorePatterns" in your config. • If you need a custom transformation, specify a "transform" option in your config. • If you simply want to mock your non-JS modules (e.g. binary assets) you c an stub them out with the "moduleNameMapper" config option. You'll find more details and examples of these config options in the docs: https://jestjs.io/docs/configuration For information about custom transformations, see: https://jestjs.io/docs/code-transformation Details: Y:\repair-service-app\backend\tests\takeRequest.test.js:1 import request from 'supertest'; ^^^^^^ SyntaxError: Cannot use import statement outside a module at Runtime.createScriptFromCode (node_modules/jest-runtime/build/index.js: 1318:40) Test Suites: 2 failed, 2 total Tests: 0 total Snapshots: 0 total Time: 0.58 s Ran all test suites. Я пока не сделал race_test.sh.

18.02.2026 15:05-15:30

*Тесты продолжают падать. Здесь 6-7 запросов, где мы сверяем код и дебажим.*

18.02.2026 15:30

Тесты работают. Как всегда, самая долгая часть проекта... Давай двигаться дальше.

18.02.2026 15:33

Давай сделаем README, DECISIONS.md. PROMPTS.md — позже.

18.02.2026 15:34

Давай сделаем README покороче.

18.02.2026 15:38

Хорошо, давай сделаем DECISIONS.md.

18.02.2026 15:40

Давай сделаем race_test.sh, почему нет :)

18.02.2026 15:41

Если честно, я не понимаю, зачем этот файл, ты уверен, что он нужен? Что за разрешение .sh?

18.02.2026 15:43

Я запускаю файл, он сразу же закрывается.

18.02.2026 15:44

Хорошо, вот результат: $ /y/repair-service-app/race_test.sh Создаём заявку... ID заявки: 22 Назначаем заявку мастеру 5... Попытка взять заявку двумя мастерами одновременно... Результаты попыток взятия заявки: Мастер 5: 200 Мастер 6: 409 Ожидается: один 200 OK, другой 409 Conflict Всё правильно?

18.02.2026 15:45

Давай ненадолго вернёмся к фронту. Я заметил, что в http://localhost:5173/dispatcher переключение с Current User никак не влияет на отображение списка. В Master Panel, None и Dispatcher ничего не отображают.

18.02.2026 15:47

Скинь полный <script setup> для DispatcherPanel.vue и MasterPanel.vue и полный App.vue

18.02.2026 15:49

Давай сделаем отображение в виде таблицы, как было до этого.

18.02.2026 15:57

Зачем нам Master 1, Master 2 и None, если отображение только в режиме диспетчера?

18.02.2026 16:02

Окей, вроде, всё готово. Можем загружать на Git? Я уже создал репрезиторий: https://github.com/NihachuCodit/repair-service

18.02.2026 16:06

Улетело! Спасибо за помощь :)

18.02.2026 16:08

Да, давай оформим PROMPTS.md — можешь составить файл с запросами по времени? Ответы вставлять не нужно, будет излишне громоздко со всеми пересыпаниями кода. Зафиксируй мои запросы так, как они есть — без преукрас :)