const crypto = require('crypto');
const express = require('express');
const { body } = require('express-validator');
const { query } = require('../db');
const { toUser } = require('../mappers');
const { issueSession, revokeSession, requireAuth } = require('../auth');
const { validate } = require('../validate');

const router = express.Router();
const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

const OTP_TTL_MS = 5 * 60 * 1000;
const isProd = process.env.NODE_ENV === 'production';
const DEV_OTP = process.env.DEV_OTP || '482600';

// Request an OTP for a phone number.
router.post(
  '/otp/send',
  [body('phone').isString().trim().isLength({ min: 4 }).withMessage('A valid phone number is required')],
  validate,
  wrap(async (req, res) => {
    const phone = req.body.phone.trim();
    const code = String(crypto.randomInt(0, 1000000)).padStart(6, '0');
    const expiresAt = new Date(Date.now() + OTP_TTL_MS);

    await query(
      `INSERT INTO otp_codes (phone, code, expires_at, created_at)
       VALUES ($1, $2, $3, NOW())
       ON CONFLICT (phone) DO UPDATE SET code = EXCLUDED.code, expires_at = EXCLUDED.expires_at, created_at = NOW()`,
      [phone, code, expiresAt],
    );

    // No SMS provider is wired; expose the code in non-production for testing.
    const payload = { ok: true };
    if (!isProd) {
      payload.devCode = code;
      console.log(`[OTP] ${phone} -> ${code} (dev only)`);
    }
    res.json(payload);
  }),
);

// Verify an OTP and return a JWT plus the user.
router.post(
  '/otp/verify',
  [
    body('code').isString().trim().isLength({ min: 4, max: 6 }).withMessage('OTP code is required'),
    body('role').optional().isIn(['driver', 'owner']).withMessage('role must be driver or owner'),
    body('phone').optional().isString().trim(),
  ],
  validate,
  wrap(async (req, res) => {
    const code = req.body.code.trim();
    const role = req.body.role === 'owner' ? 'owner' : 'driver';
    const phone = (req.body.phone || '').trim();

    let verified = !isProd && code === DEV_OTP;
    if (!verified && phone) {
      const otp = await query('SELECT * FROM otp_codes WHERE phone = $1', [phone]);
      verified =
        otp.rowCount > 0 &&
        otp.rows[0].code === code &&
        new Date(otp.rows[0].expires_at) >= new Date();
    }

    if (!verified) {
      return res.status(401).json({ error: 'Invalid or expired OTP code' });
    }

    // Find an existing user by phone, otherwise fall back to the seeded user / create one.
    let userRow;
    if (phone) {
      const byPhone = await query('SELECT * FROM users WHERE phone = $1', [phone]);
      userRow = byPhone.rows[0];
    }
    if (!userRow) {
      const seed = await query('SELECT * FROM users WHERE id = $1', ['u1']);
      userRow = seed.rows[0];
    }
    if (!userRow) {
      const id = `u${Date.now()}`;
      const created = await query(
        `INSERT INTO users (id, name, phone, role) VALUES ($1, $2, $3, $4) RETURNING *`,
        [id, 'New User', phone || id, role],
      );
      userRow = created.rows[0];
    }

    // Persist the chosen role for this login.
    const updated = await query('UPDATE users SET role = $1 WHERE id = $2 RETURNING *', [role, userRow.id]);
    userRow = updated.rows[0];

    if (phone) {
      await query('DELETE FROM otp_codes WHERE phone = $1', [phone]);
    }

    const token = await issueSession(userRow.id);
    res.json({ token, user: toUser(userRow) });
  }),
);

// Current session user.
router.get('/me', requireAuth, wrap(async (req, res) => {
  const result = await query('SELECT * FROM users WHERE id = $1', [req.user.id]);
  res.json(result.rowCount === 0 ? null : toUser(result.rows[0]));
}));

router.post('/logout', requireAuth, wrap(async (req, res) => {
  await revokeSession(req.user.sessionId);
  res.status(204).end();
}));

module.exports = router;
