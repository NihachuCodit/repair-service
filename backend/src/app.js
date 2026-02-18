import express from 'express';
import cors from 'cors';
// express 5+ уже имеет json и urlencoded
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

import prisma from './prismaClient.js';

// ------------------ USERS ------------------
app.get('/users', async (req, res) => {
  const users = await prisma.user.findMany();
  res.json(users);
});

// ------------------ REQUESTS ------------------
app.get('/requests', async (req, res) => {
  const status = req.query.status;
  const where = status && status !== 'all' ? { status } : {};
  const requests = await prisma.request.findMany({ where });
  res.json(requests);
});

app.post('/requests', async (req, res) => {
  const { clientName, phone, address, problemText } = req.body;
  try {
    const newRequest = await prisma.request.create({
      data: {
        clientName,
        phone,
        address,
        problemText,
        status: 'new'
      }
    });
    res.status(201).json(newRequest);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// ------------------ TAKE REQUEST ------------------
app.post('/requests/:id/take', async (req, res) => {
  const { id } = req.params;
  const { masterId } = req.body;

  try {
    // атомарное обновление для гонки
    const updated = await prisma.request.updateMany({
      where: { id: Number(id), status: 'assigned' },
      data: { status: 'in_progress', assignedToId: masterId }
    });

    if (updated.count === 0) {
      return res.status(409).json({ error: 'Request already taken or not assigned' });
    }

    const request = await prisma.request.findUnique({ where: { id: Number(id) } });
    res.json(request);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// ------------------ ASSIGN REQUEST ------------------
app.post('/requests/:id/assign', async (req, res) => {
  const { id } = req.params;
  const { masterId } = req.body;
  try {
    const updated = await prisma.request.update({
      where: { id: Number(id) },
      data: { status: 'assigned', assignedToId: masterId }
    });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

export default app;
