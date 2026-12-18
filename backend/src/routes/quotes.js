import crypto from 'node:crypto';
import { Router } from 'express';
import { db } from '../utils/db.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();
const VALID_STATUSES = new Set(['pending', 'reviewed', 'quoted', 'closed']);

function mapQuote(row) {
  return {
    id: row.id,
    companyName: row.company_name,
    contactName: row.contact_name,
    email: row.email,
    phone: row.phone,
    itemsSummary: row.items_summary,
    status: row.status,
    notes: row.notes,
    createdAt: row.created_at,
  };
}

router.post('/', (req, res) => {
  const { companyName, contactName, email, phone = '', itemsSummary, notes = '' } =
    req.body || {};

  if (!companyName || !contactName || !email || !itemsSummary) {
    return res.status(400).json({
      error: 'companyName, contactName, email, and itemsSummary are required',
    });
  }

  const id = `qt-${crypto.randomUUID().slice(0, 8)}`;
  const createdAt = new Date().toISOString();

  db.prepare(
    `INSERT INTO quotes (id, company_name, contact_name, email, phone, items_summary, status, notes, created_at)
     VALUES (?, ?, ?, ?, ?, ?, 'pending', ?, ?)`
  ).run(
    id,
    String(companyName).trim(),
    String(contactName).trim(),
    String(email).trim(),
    String(phone).trim(),
    String(itemsSummary).trim(),
    String(notes).trim(),
    createdAt
  );

  const created = db.prepare('SELECT * FROM quotes WHERE id = ?').get(id);
  return res.status(201).json({ quote: mapQuote(created) });
});

router.get('/', requireAuth, (req, res) => {
  const { status } = req.query;
  const rows = status
    ? db
        .prepare('SELECT * FROM quotes WHERE status = ? ORDER BY created_at DESC')
        .all(String(status))
    : db.prepare('SELECT * FROM quotes ORDER BY created_at DESC').all();

  return res.json({ quotes: rows.map(mapQuote) });
});

router.patch('/:id', requireAuth, (req, res) => {
  const { id } = req.params;
  const { status, notes } = req.body || {};

  if (status && !VALID_STATUSES.has(status)) {
    return res.status(400).json({ error: 'Invalid quote status' });
  }

  const existing = db.prepare('SELECT * FROM quotes WHERE id = ?').get(id);
  if (!existing) {
    return res.status(404).json({ error: 'Quote not found' });
  }

  db.prepare('UPDATE quotes SET status = ?, notes = ? WHERE id = ?').run(
    status || existing.status,
    notes !== undefined ? String(notes) : existing.notes,
    id
  );

  const updated = db.prepare('SELECT * FROM quotes WHERE id = ?').get(id);
  return res.json({ quote: mapQuote(updated) });
});

router.delete('/:id', requireAuth, (req, res) => {
  const { id } = req.params;
  const result = db.prepare('DELETE FROM quotes WHERE id = ?').run(id);
  if (result.changes === 0) {
    return res.status(404).json({ error: 'Quote not found' });
  }
  return res.json({ deletedId: id });
});

export default router;
