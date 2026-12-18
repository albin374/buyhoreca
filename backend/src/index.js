import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.js';
import dashboardRoutes from './routes/dashboard.js';
import categoriesRoutes from './routes/categories.js';
import productsRoutes from './routes/products.js';
import brandsRoutes from './routes/brands.js';
import quotesRoutes from './routes/quotes.js';
import ordersRoutes from './routes/orders.js';
import contentRoutes from './routes/content.js';
import { initDatabase } from './utils/db.js';

const PORT = Number(process.env.PORT) || 5000;
const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:5173';

const app = express();

app.use(
  cors({
    origin: CORS_ORIGIN.split(',').map((o) => o.trim()),
    credentials: true,
  })
);
app.use(express.json({ limit: '10mb' }));

app.get('/', (_req, res) => {
  res.json({
    service: 'buyhoreca-admin-backend',
    status: 'running',
    endpoints: {
      health: '/api/health',
      auth: '/api/auth/login',
      dashboard: '/api/dashboard',
      categories: '/api/categories',
      products: '/api/products',
      brands: '/api/brands',
      orders: '/api/orders',
      quotes: '/api/quotes',
      content: '/api/content',
    },
  });
});

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'buyhoreca-admin-backend', timestamp: new Date().toISOString() });
});

app.use('/api/auth', authRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/categories', categoriesRoutes);
app.use('/api/products', productsRoutes);
app.use('/api/brands', brandsRoutes);
app.use('/api/orders', ordersRoutes);
app.use('/api/quotes', quotesRoutes);
app.use('/api/content', contentRoutes);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

initDatabase();

app.listen(PORT, () => {
  console.log(`BuyHoReCa Admin Backend listening on http://localhost:${PORT}`);
});
