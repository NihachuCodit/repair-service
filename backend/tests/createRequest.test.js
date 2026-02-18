import request from 'supertest';
import app from '../src/app.js';
import { describe, it, expect } from '@jest/globals';

describe('Create Request', () => {
  it('should create a new request', async () => {
    const res = await request(app)
      .post('/requests')
      .send({
        clientName: 'Test Client',
        phone: '123456789',
        address: 'Test Address',
        problemText: 'Test problem'
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.clientName).toBe('Test Client');
    expect(res.body.status).toBe('new');
  });
});
