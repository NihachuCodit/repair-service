import request from 'supertest';
import app from '../src/app.js';
import { describe, it, expect } from '@jest/globals';

describe('Take Request', () => {
  it('should allow only one master to take a request', async () => {
    // 1. Создаём заявку
    const createRes = await request(app)
      .post('/requests')
      .send({
        clientName: 'Race Test',
        phone: '000',
        address: 'Race St',
        problemText: 'Race condition test'
      });

    const requestId = createRes.body.id;

    // 2. Назначаем заявку мастеру, чтобы статус стал 'assigned'
    await request(app)
      .post(`/requests/${requestId}/assign`)
      .send({ masterId: 5 }); // назначаем первому мастеру

    // 3. Параллельные запросы от двух мастеров
    const take1 = request(app).post(`/requests/${requestId}/take`).send({ masterId: 5 });
    const take2 = request(app).post(`/requests/${requestId}/take`).send({ masterId: 6 });

    const results = await Promise.all([take1, take2]);

    const statuses = results.map(r => r.statusCode);
    expect(statuses).toContain(200); // хотя бы один успешный
    expect(statuses).toContain(409); // хотя бы один конфликт
  });
});
