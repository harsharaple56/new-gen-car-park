const express = require('express');
const { query } = require('../db');
const { requireAuth } = require('../auth');
const { toNotification } = require('../mappers');

const router = express.Router();
const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

router.get('/', wrap(async (_req, res) => {
  const result = await query('SELECT * FROM notifications ORDER BY id ASC');
  res.json(result.rows.map(toNotification));
}));

// Mark a single notification as read.
router.post('/:id/read', requireAuth, wrap(async (req, res) => {
  const result = await query(
    'UPDATE notifications SET read = true WHERE id = $1 RETURNING *',
    [req.params.id],
  );
  if (result.rowCount === 0) {
    return res.status(404).json({ error: 'Notification not found' });
  }
  res.json(toNotification(result.rows[0]));
}));

module.exports = router;
