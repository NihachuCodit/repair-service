const express = require("express");
const router = express.Router();
const prisma = require("../prisma");

// Создание заявки
router.post("/", async (req, res) => {
  try {
    const { clientName, phone, address, problemText } = req.body;
    if (!clientName || !phone || !address || !problemText) {
      return res.status(400).json({ error: "Все поля обязательны" });
    }

    const request = await prisma.request.create({
      data: {
        clientName,
        phone,
        address,
        problemText,
        status: "new"
      }
    });

    res.status(201).json(request);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Список заявок (с фильтром по статусу)
router.get("/", async (req, res) => {
  try {
    const { status } = req.query;
    const where = status ? { status } : {};
    const requests = await prisma.request.findMany({ where });
    res.json(requests);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Назначить мастера (диспетчер)
router.post("/:id/assign", async (req, res) => {
  try {
    const requestId = parseInt(req.params.id);
    const { masterId } = req.body;
    if (!masterId) return res.status(400).json({ error: "masterId обязателен" });

    const request = await prisma.request.update({
      where: { id: requestId },
      data: { status: "assigned", assignedToId: masterId }
    });

    res.json(request);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Отменить заявку (диспетчер)
router.post("/:id/cancel", async (req, res) => {
  try {
    const requestId = parseInt(req.params.id);

    const request = await prisma.request.update({
      where: { id: requestId },
      data: { status: "canceled" }
    });

    res.json(request);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Взять в работу (мастер) с защитой гонки
router.post("/:id/take", async (req, res) => {
  try {
    const requestId = parseInt(req.params.id);

    const updated = await prisma.request.updateMany({
      where: { id: requestId, status: "assigned" },
      data: { status: "in_progress" }
    });

    if (updated.count === 0) {
      return res.status(409).json({ error: "Заявка уже взята или недоступна" });
    }

    const request = await prisma.request.findUnique({ where: { id: requestId } });
    res.json(request);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Завершить заявку (мастер)
router.post("/:id/complete", async (req, res) => {
  try {
    const requestId = parseInt(req.params.id);

    const request = await prisma.request.update({
      where: { id: requestId },
      data: { status: "done" }
    });

    res.json(request);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;