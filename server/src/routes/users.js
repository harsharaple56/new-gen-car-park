const express = require('express');
const { body } = require('express-validator');
const { query } = require('../db');
const { toUser } = require('../mappers');
const { requireAuth } = require('../auth');
const { validate } = require('../validate');

const router = express.Router();
const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

router.get('/profile', requireAuth, wrap(async (req, res) => {
  const result = await query('SELECT * FROM users WHERE id = $1', [req.user.id]);
  if (result.rowCount === 0) {
    return res.status(404).json({ error: 'User not found' });
  }
  res.json(toUser(result.rows[0]));
}));

router.patch(
  '/profile',
  requireAuth,
  [
    body('name').optional().isString().trim().isLength({ min: 1 }),
    body('email').optional().isEmail().withMessage('email must be valid'),
    body('role').optional().isIn(['driver', 'owner']),
  ],
  validate,
  wrap(async (req, res) => {
    const patch = req.body || {};
    const columns = {
      name: patch.name,
      phone: patch.phone,
      email: patch.email,
      role: patch.role,
      avatar_url: patch.avatarUrl,
      vehicle_number: patch.vehicleNumber,
      bank_or_upi: patch.bankOrUpi,
    };

    const sets = [];
    const values = [];
    let i = 1;
    for (const [col, val] of Object.entries(columns)) {
      if (val !== undefined) {
        sets.push(`${col} = $${i++}`);
        values.push(val);
      }
    }

    if (sets.length === 0) {
      const current = await query('SELECT * FROM users WHERE id = $1', [req.user.id]);
      return res.json(toUser(current.rows[0]));
    }

    values.push(req.user.id);
    const result = await query(
      `UPDATE users SET ${sets.join(', ')} WHERE id = $${i} RETURNING *`,
      values,
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(toUser(result.rows[0]));
  }),
);

module.exports = router;
