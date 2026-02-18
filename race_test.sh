#!/bin/bash

# Скрипт проверяет гонку при взятии одной заявки двумя мастерами
# Предполагается, что сервер backend работает на http://localhost:3000

# 1. Создаём новую заявку
echo "Создаём заявку..."
create_res=$(curl -s -X POST http://localhost:3000/requests \
  -H "Content-Type: application/json" \
  -d '{"clientName":"Race Test","phone":"000","address":"Race St","problemText":"Race condition test"}')

# Получаем ID заявки
request_id=$(echo $create_res | grep -oP '"id":\K\d+')
echo "ID заявки: $request_id"

# 2. Назначаем заявку мастеру 5
echo "Назначаем заявку мастеру 5..."
curl -s -X POST http://localhost:3000/requests/$request_id/assign \
  -H "Content-Type: application/json" \
  -d '{"masterId":5}' > /dev/null

# 3. Одновременно два мастера пытаются взять заявку
echo "Попытка взять заявку двумя мастерами одновременно..."
res1=$(curl -s -o /dev/null -w "%{http_code}" -X POST http://localhost:3000/requests/$request_id/take \
  -H "Content-Type: application/json" \
  -d '{"masterId":5}' &)

res2=$(curl -s -o /dev/null -w "%{http_code}" -X POST http://localhost:3000/requests/$request_id/take \
  -H "Content-Type: application/json" \
  -d '{"masterId":6}' &)

wait

# 4. Выводим результат
echo "Результаты попыток взятия заявки:"
echo "Мастер 5: $res1"
echo "Мастер 6: $res2"
echo "Ожидается: один 200 OK, другой 409 Conflict"