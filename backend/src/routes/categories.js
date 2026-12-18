import { Router } from 'express';
import { db } from '../utils/db.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

function getCategoriesWithSubs() {
  const cats = db
    .prepare('SELECT id, name, name_ar AS nameAr, slug, image FROM categories ORDER BY id ASC')
    .all();
  const subs = db
    .prepare('SELECT category_id, name FROM subcategories ORDER BY sort_order ASC, id ASC')
    .all();

  const subsByCat = new Map();
  for (const s of subs) {
    if (!subsByCat.has(s.category_id)) subsByCat.set(s.category_id, []);
    subsByCat.get(s.category_id).push(s.name);
  }

  return cats.map((cat) => ({
    ...cat,
    subcategories: subsByCat.get(cat.id) || [],
  }));
}

router.get('/', (_req, res) => {
  return res.json({ categories: getCategoriesWithSubs() });
});

router.post('/', requireAuth, (req, res) => {
  const { name, nameAr = '', image = '', subcategories = [] } = req.body || {};
  if (!name) {
    return res.status(400).json({ error: 'Category name is required' });
  }

  const baseSlug = String(name)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-');
  const existingSlug = db.prepare('SELECT id FROM categories WHERE slug = ?').get(baseSlug);
  const slug = existingSlug ? `${baseSlug}-${Date.now()}` : baseSlug;

  const result = db
    .prepare('INSERT INTO categories (name, name_ar, slug, image) VALUES (?, ?, ?, ?)')
    .run(String(name).trim(), String(nameAr).trim(), slug, String(image));

  const categoryId = Number(result.lastInsertRowid);
  const cleanSubs = Array.isArray(subcategories)
    ? subcategories.map((s) => String(s).trim()).filter(Boolean)
    : [];

  const insertSub = db.prepare(
    'INSERT INTO subcategories (category_id, name, sort_order) VALUES (?, ?, ?)'
  );
  cleanSubs.forEach((sub, idx) => insertSub.run(categoryId, sub, idx));

  return res.status(201).json({
    category: {
      id: categoryId,
      name: String(name).trim(),
      nameAr: String(nameAr).trim(),
      slug,
      image: String(image),
      subcategories: cleanSubs,
    },
  });
});

router.put('/:id', requireAuth, (req, res) => {
  const id = Number(req.params.id);
  const existing = db.prepare('SELECT * FROM categories WHERE id = ?').get(id);
  if (!existing) {
    return res.status(404).json({ error: 'Category not found' });
  }

  const {
    name = existing.name,
    nameAr = existing.name_ar,
    image = existing.image,
    subcategories,
  } = req.body || {};

  db.prepare('UPDATE categories SET name = ?, name_ar = ?, image = ? WHERE id = ?').run(
    String(name).trim(),
    String(nameAr).trim(),
    String(image),
    id
  );

  if (Array.isArray(subcategories)) {
    db.prepare('DELETE FROM subcategories WHERE category_id = ?').run(id);
    const insertSub = db.prepare(
      'INSERT INTO subcategories (category_id, name, sort_order) VALUES (?, ?, ?)'
    );
    subcategories.forEach((sub, idx) => insertSub.run(id, String(sub).trim(), idx));
  }

  const updated = getCategoriesWithSubs().find((c) => c.id === id);
  return res.json({ category: updated });
});

router.delete('/:id', requireAuth, (req, res) => {
  const id = Number(req.params.id);
  const result = db.prepare('DELETE FROM categories WHERE id = ?').run(id);
  if (result.changes === 0) {
    return res.status(404).json({ error: 'Category not found' });
  }
  return res.json({ deletedId: id });
});

export default router;
