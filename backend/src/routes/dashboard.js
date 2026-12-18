import { Router } from 'express';
import { db } from '../utils/db.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', requireAuth, (_req, res) => {
  const totalCategories = db.prepare('SELECT COUNT(*) AS count FROM categories').get().count;
  const totalSubcategories = db.prepare('SELECT COUNT(*) AS count FROM subcategories').get().count;
  const totalProducts = db.prepare('SELECT COUNT(*) AS count FROM products').get().count;
  const totalBrands = db.prepare('SELECT COUNT(*) AS count FROM brands').get().count;
  const totalOrders = db.prepare('SELECT COUNT(*) AS count FROM orders').get().count;
  const totalQuotes = db.prepare('SELECT COUNT(*) AS count FROM quotes').get().count;
  const pendingQuotes = db
    .prepare("SELECT COUNT(*) AS count FROM quotes WHERE status = 'pending'")
    .get().count;
  const lowStockProducts = db
    .prepare('SELECT COUNT(*) AS count FROM products WHERE stock < 10')
    .get().count;

  const recentQuotes = db
    .prepare(
      `SELECT id, company_name AS companyName, contact_name AS contactName, email, phone,
              items_summary AS itemsSummary, status, notes, created_at AS createdAt
       FROM quotes ORDER BY created_at DESC LIMIT 5`
    )
    .all();

  return res.json({
    metrics: {
      totalCategories,
      totalSubcategories,
      totalProducts,
      totalBrands,
      totalOrders,
      totalQuotes,
      pendingQuotes,
      lowStockProducts,
    },
    recentQuotes,
  });
});

export default router;
