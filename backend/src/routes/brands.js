import crypto from 'node:crypto';
import { Router } from 'express';
import { db } from '../utils/db.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', (_req, res) => {
  const rows = db
    .prepare('SELECT id, name, logo, active FROM brands ORDER BY created_at ASC')
    .all()
    .map((b) => ({ ...b, active: Boolean(b.active) }));
  return res.json({ brands: rows });
});

router.post('/', requireAuth, (req, res) => {
  const { name, logo = '/images/Brands/logo.avif', active = true } = req.body || {};
  if (!name) {
    return res.status(400).json({ error: 'Brand name is required' });
  }

  const id = `br-${crypto.randomUUID().slice(0, 8)}`;
  db.prepare('INSERT INTO brands (id, name, logo, active) VALUES (?, ?, ?, ?)').run(
    id,
    String(name).trim(),
    String(logo).trim(),
    active ? 1 : 0
  );

  return res.status(201).json({
    brand: { id, name: String(name).trim(), logo: String(logo).trim(), active: Boolean(active) },
  });
});

router.put('/:id', requireAuth, (req, res) => {
  const { id } = req.params;
  const existing = db.prepare('SELECT * FROM brands WHERE id = ?').get(id);
  if (!existing) {
    return res.status(404).json({ error: 'Brand not found' });
  }

  const {
    name = existing.name,
    logo = existing.logo,
    active = Boolean(existing.active),
  } = req.body || {};

  db.prepare('UPDATE brands SET name = ?, logo = ?, active = ? WHERE id = ?').run(
    String(name).trim(),
    String(logo).trim(),
    active ? 1 : 0,
    id
  );

  return res.json({
    brand: { id, name: String(name).trim(), logo: String(logo).trim(), active: Boolean(active) },
  });
});

router.delete('/:id', requireAuth, (req, res) => {
  const { id } = req.params;
  const result = db.prepare('DELETE FROM brands WHERE id = ?').run(id);
  if (result.changes === 0) {
    return res.status(404).json({ error: 'Brand not found' });
  }
  return res.json({ deletedId: id });
});

export default router;
