import { Router } from 'express';
import { db } from '../utils/db.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', (_req, res) => {
  const row = db.prepare("SELECT value_json FROM site_content WHERE key = 'main'").get();
  const content = row ? JSON.parse(row.value_json) : {};
  return res.json({ content });
});

router.put('/', requireAuth, (req, res) => {
  const row = db.prepare("SELECT value_json FROM site_content WHERE key = 'main'").get();
  const existing = row ? JSON.parse(row.value_json) : {};
  const updated = { ...existing, ...req.body };

  db.prepare(
    "INSERT INTO site_content (key, value_json) VALUES ('main', ?) ON CONFLICT(key) DO UPDATE SET value_json = excluded.value_json"
  ).run(JSON.stringify(updated));

  return res.json({ content: updated });
});

export default router;
