import crypto from 'node:crypto';
import { Router } from 'express';
import { db } from '../utils/db.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();
const VALID_STATUSES = new Set(['pending', 'processing', 'shipped', 'delivered', 'cancelled']);

function mapOrder(row) {
  return {
    id: row.id,
    customerName: row.customer_name,
    email: row.email,
    itemsCount: row.items_count,
    totalAed: row.total_aed,
    status: row.status,
    createdAt: row.created_at,
  };
}

router.get('/', requireAuth, (_req, res) => {
  const rows = db.prepare('SELECT * FROM orders ORDER BY created_at DESC').all();
  return res.json({ orders: rows.map(mapOrder) });
});

router.post('/', requireAuth, (req, res) => {
  const { customerName, email, itemsCount = 1, totalAed = 0 } = req.body || {};
  if (!customerName || !email) {
    return res.status(400).json({ error: 'customerName and email are required' });
  }

  const id = `ORD-${crypto.randomInt(2050, 9999)}`;
  const createdAt = new Date().toISOString();

  db.prepare(
    'INSERT INTO orders (id, customer_name, email, items_count, total_aed, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
  ).run(
    id,
    String(customerName).trim(),
    String(email).trim(),
    Number(itemsCount),
    Number(totalAed),
    'pending',
    createdAt
  );

  const created = db.prepare('SELECT * FROM orders WHERE id = ?').get(id);
  return res.status(201).json({ order: mapOrder(created) });
});

router.patch('/:id', requireAuth, (req, res) => {
  const { id } = req.params;
  const { status } = req.body || {};

  if (!status || !VALID_STATUSES.has(status)) {
    return res.status(400).json({ error: 'Invalid order status' });
  }

  const result = db.prepare('UPDATE orders SET status = ? WHERE id = ?').run(status, id);
  if (result.changes === 0) {
    return res.status(404).json({ error: 'Order not found' });
  }

  const updated = db.prepare('SELECT * FROM orders WHERE id = ?').get(id);
  return res.json({ order: mapOrder(updated) });
});

export default router;
