// src/index.js
import express from 'express';
import { sequelize } from './db.js';
import { Expense } from './models/expense.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Health check
app.get('/health', async (req, res) => {
  try {
    await sequelize.authenticate();
    res.json({ status: 'ok' });
  } catch (e) {
    res.status(500).json({ status: 'db_error', message: e.message });
  }
});

// List all
app.get('/expenses', async (req, res) => {
  const items = await Expense.findAll({ order: [['id', 'DESC']] });
  res.json(items);
});

// Create
app.post('/expenses', async (req, res) => {
  const { title, amount, category } = req.body || {};
  if (!title || String(title).trim().length === 0) {
    return res.status(400).json({ error: 'title is required' });
  }
  const amt = Number(amount ?? 0);
  if (Number.isNaN(amt)) {
    return res.status(400).json({ error: 'amount must be a number' });
  }
  const created = await Expense.create({
    title: String(title).trim(),
    amount: amt,
    category,
  });
  res.status(201).json(created);
});

// Get one
app.get('/expenses/:id', async (req, res) => {
  const item = await Expense.findByPk(Number(req.params.id));
  if (!item) return res.status(404).json({ error: 'not found' });
  res.json(item);
});

// Update
app.put('/expenses/:id', async (req, res) => {
  const id = Number(req.params.id);
  const item = await Expense.findByPk(id);
  if (!item) return res.status(404).json({ error: 'not found' });

  const { title, amount, category } = req.body || {};
  if (title !== undefined) {
    if (!String(title).trim()) return res.status(400).json({ error: 'title cannot be empty' });
    item.title = String(title).trim();
  }
  if (amount !== undefined) {
    const amt = Number(amount);
    if (Number.isNaN(amt)) return res.status(400).json({ error: 'amount must be a number' });
    item.amount = amt;
  }
  if (category !== undefined) item.category = category;

  await item.save();
  res.json(item);
});

// Delete
app.delete('/expenses/:id', async (req, res) => {
  const id = Number(req.params.id);
  const item = await Expense.findByPk(id);
  if (!item) return res.status(404).json({ error: 'not found' });
  await item.destroy();
  res.status(204).end();
});

// ✅ สตาร์ทเซิร์ฟเวอร์ให้ถูก ต้องใช้ app.listen เท่านั้น!
(async () => {
  try {
    await sequelize.sync(); // ensure tables
    app.listen(PORT, () => console.log(`API listening on http://localhost:${PORT}`));
  } catch (e) {
    console.error('Failed to start:', e);
    process.exit(1);
  }
})();
