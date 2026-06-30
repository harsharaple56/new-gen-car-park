const express = require('express');
const { body } = require('express-validator');
const { query } = require('../db');
const { requireAuth } = require('../auth');
const { validate } = require('../validate');
const { toMessage } = require('../mappers');

const router = express.Router();
const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

router.get('/messages', wrap(async (_req, res) => {
  const result = await query('SELECT * FROM chat_messages ORDER BY created ASC');
  res.json(result.rows.map(toMessage));
}));

router.post(
  '/messages',
  requireAuth,
  [body('text').isString().trim().isLength({ min: 1 }).withMessage('text is required')],
  validate,
  wrap(async (req, res) => {
    const text = (req.body && req.body.text) || '';
    const id = `m${Date.now()}`;
    const result = await query(
      `INSERT INTO chat_messages (id, from_me, text, time) VALUES ($1, true, $2, 'now') RETURNING *`,
      [id, text],
    );
    res.status(201).json(toMessage(result.rows[0]));
  }),
);

module.exports = router;
