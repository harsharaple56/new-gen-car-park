const express = require('express');
const { body } = require('express-validator');
const { query } = require('../db');
const { requireAuth } = require('../auth');
const { validate } = require('../validate');
const { toBooking } = require('../mappers');

const router = express.Router();
const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

const VALID_STATUS = ['upcoming', 'active', 'completed', 'cancelled', 'pending'];

router.get('/', wrap(async (req, res) => {
  const status = (req.query.status || '').toString();
  if (status && VALID_STATUS.includes(status)) {
    const result = await query('SELECT * FROM bookings WHERE status = $1', [status]);
    return res.json(result.rows.map(toBooking));
  }
  const result = await query('SELECT * FROM bookings');
  res.json(result.rows.map(toBooking));
}));

router.get('/active', wrap(async (_req, res) => {
  const result = await query("SELECT * FROM bookings WHERE status = 'active' LIMIT 1");
  res.json(result.rowCount === 0 ? null : toBooking(result.rows[0]));
}));

router.post(
  '/',
  requireAuth,
  [
    body('amount').optional().isNumeric().withMessage('amount must be a number'),
    body('durationHrs').optional().isNumeric().withMessage('durationHrs must be a number'),
  ],
  validate,
  wrap(async (req, res) => {
    const d = req.body || {};
    const now = Date.now();
    const id = `b${now}`;
    const refId = d.refId || `#PKS${now}`;

  // Fall back to the first seeded booking for any fields the client omits.
  const base = (await query('SELECT * FROM bookings ORDER BY id LIMIT 1')).rows[0] || {};

  const row = {
    id,
    ref_id: refId,
    spot_id: d.spotId ?? base.spot_id ?? '',
    spot_name: d.spotName ?? base.spot_name ?? '',
    user_id: d.userId ?? req.user.id,
    date: d.date ?? base.date ?? '',
    start_time: d.startTime ?? base.start_time ?? '',
    end_time: d.endTime ?? base.end_time ?? '',
    duration_hrs: d.durationHrs ?? base.duration_hrs ?? 0,
    vehicle_number: d.vehicleNumber ?? base.vehicle_number ?? '',
    amount: d.amount ?? base.amount ?? 0,
    status: 'active',
  };

  const result = await query(
    `INSERT INTO bookings
       (id, ref_id, spot_id, spot_name, user_id, date, start_time, end_time, duration_hrs, vehicle_number, amount, status)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
     RETURNING *`,
    [row.id, row.ref_id, row.spot_id, row.spot_name, row.user_id, row.date, row.start_time,
      row.end_time, row.duration_hrs, row.vehicle_number, row.amount, row.status],
  );
  res.status(201).json(toBooking(result.rows[0]));
  }),
);

module.exports = router;
