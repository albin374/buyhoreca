import crypto from 'node:crypto';
import { Router } from 'express';
import { db } from '../utils/db.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

function mapProduct(row) {
  return {
    id: row.id,
    name: row.name,
    nameAr: row.name_ar,
    category: row.category,
    sku: row.sku,
    price: row.price,
    oldPrice: row.old_price,
    stock: row.stock,
    badge: row.badge,
    isBestSeller: Boolean(row.is_best_seller),
    image: row.image,
  };
}

router.get('/', (req, res) => {
  const { category, search, bestSeller } = req.query;
  const conditions = [];
  const params = [];

  if (category && category !== 'All') {
    conditions.push('lower(category) = lower(?)');
    params.push(String(category));
  }
  if (bestSeller === 'true') {
    conditions.push('is_best_seller = 1');
  }
  if (search) {
    conditions.push('(lower(name) LIKE ? OR lower(sku) LIKE ? OR name_ar LIKE ?)');
    const q = `%${String(search).toLowerCase()}%`;
    params.push(q, q, `%${String(search)}%`);
  }

  const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
  const rows = db
    .prepare(`SELECT * FROM products ${where} ORDER BY created_at DESC`)
    .all(...params);

  return res.json({ products: rows.map(mapProduct) });
});

router.post('/', requireAuth, (req, res) => {
  const {
    name,
    nameAr = '',
    category,
    sku,
    price,
    oldPrice = null,
    stock = 0,
    badge = '',
    isBestSeller = false,
    image = '',
  } = req.body || {};

  if (!name || !category || !sku || price === undefined) {
    return res
      .status(400)
      .json({ error: 'name, category, sku, and price are required' });
  }

  const id = `prd-${crypto.randomUUID().slice(0, 8)}`;
  try {
    db.prepare(
      `INSERT INTO products (id, name, name_ar, category, sku, price, old_price, stock, badge, is_best_seller, image)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      id,
      String(name).trim(),
      String(nameAr).trim(),
      String(category).trim(),
      String(sku).trim(),
      Number(price),
      oldPrice !== null && oldPrice !== '' ? Number(oldPrice) : null,
      Number(stock),
      String(badge),
      isBestSeller ? 1 : 0,
      String(image)
    );
  } catch (err) {
    if (String(err.message).includes('UNIQUE')) {
      return res.status(409).json({ error: 'A product with this SKU already exists' });
    }
    throw err;
  }

  const created = db.prepare('SELECT * FROM products WHERE id = ?').get(id);
  return res.status(201).json({ product: mapProduct(created) });
});

router.put('/:id', requireAuth, (req, res) => {
  const { id } = req.params;
  const existing = db.prepare('SELECT * FROM products WHERE id = ?').get(id);
  if (!existing) {
    return res.status(404).json({ error: 'Product not found' });
  }

  const {
    name = existing.name,
    nameAr = existing.name_ar,
    category = existing.category,
    sku = existing.sku,
    price = existing.price,
    oldPrice = existing.old_price,
    stock = existing.stock,
    badge = existing.badge,
    isBestSeller = Boolean(existing.is_best_seller),
    image = existing.image,
  } = req.body || {};

  db.prepare(
    `UPDATE products SET name = ?, name_ar = ?, category = ?, sku = ?, price = ?, old_price = ?,
                         stock = ?, badge = ?, is_best_seller = ?, image = ?
     WHERE id = ?`
  ).run(
    String(name).trim(),
    String(nameAr).trim(),
    String(category).trim(),
    String(sku).trim(),
    Number(price),
    oldPrice !== null && oldPrice !== '' ? Number(oldPrice) : null,
    Number(stock),
    String(badge),
    isBestSeller ? 1 : 0,
    String(image),
    id
  );

  const updated = db.prepare('SELECT * FROM products WHERE id = ?').get(id);
  return res.json({ product: mapProduct(updated) });
});

router.delete('/:id', requireAuth, (req, res) => {
  const { id } = req.params;
  const result = db.prepare('DELETE FROM products WHERE id = ?').run(id);
  if (result.changes === 0) {
    return res.status(404).json({ error: 'Product not found' });
  }
  return res.json({ deletedId: id });
});

export default router;
