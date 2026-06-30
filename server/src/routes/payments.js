const express = require('express');
const { body } = require('express-validator');
const { query } = require('../db');
const { requireAuth } = require('../auth');
const { validate } = require('../validate');
const { toPayment } = require('../mappers');

const router = express.Router();
const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

router.post(
  '/',
  requireAuth,
  [
    body('bookingId').isString().trim().isLength({ min: 1 }).withMessage('bookingId is required'),
    body('amount').isNumeric().withMessage('amount must be a number'),
    body('method').isString().trim().isLength({ min: 1 }).withMessage('method is required'),
  ],
  validate,
  wrap(async (req, res) => {
    const { bookingId, amount, method } = req.body || {};
    const id = `p${Date.now()}`;
    const result = await query(
      `INSERT INTO payments (id, booking_id, amount, method, status)
       VALUES ($1,$2,$3,$4,'success') RETURNING *`,
      [id, bookingId ?? '', amount ?? 0, method ?? 'card'],
    );
    res.status(201).json(toPayment(result.rows[0]));
  }),
);

module.exports = router;
