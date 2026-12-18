import { Router } from 'express';
import { db } from '../utils/db.js';
import { signToken, verifyPassword } from '../utils/crypto.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.post('/login', (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  const admin = db
    .prepare('SELECT * FROM admins WHERE lower(email) = lower(?)')
    .get(String(email).trim());

  if (!admin || !verifyPassword(String(password), admin.password_hash)) {
    return res.status(401).json({ error: 'Invalid email or password' });
  }

  const token = signToken({
    sub: admin.id,
    email: admin.email,
    name: admin.name,
    role: admin.role,
  });

  return res.json({
    token,
    admin: {
      id: admin.id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
    },
  });
});

router.get('/me', requireAuth, (req, res) => {
  return res.json({ admin: req.admin });
});

router.post('/logout', requireAuth, (_req, res) => {
  return res.json({ message: 'Logged out successfully' });
});

export default router;
