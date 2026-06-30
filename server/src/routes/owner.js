const express = require('express');
const { body } = require('express-validator');
const { query } = require('../db');
const { requireAuth } = require('../auth');
const { validate } = require('../validate');
const { toOwnerSpot, toBookingRequest } = require('../mappers');

const router = express.Router();
const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

// Active listings for the owner dashboard.
router.get('/spots', wrap(async (_req, res) => {
  const result = await query('SELECT * FROM parking_spots WHERE active = true ORDER BY id ASC');
  res.json(result.rows.map(toOwnerSpot));
}));

// Toggle (or set) whether a spot listing is active.
router.patch(
  '/spots/:id/active',
  requireAuth,
  [body('active').optional().isBoolean().withMessage('active must be a boolean')],
  validate,
  wrap(async (req, res) => {
    const current = await query('SELECT active FROM parking_spots WHERE id = $1', [req.params.id]);
    if (current.rowCount === 0) {
      return res.status(404).json({ error: 'Spot not found' });
    }
    const next =
      typeof req.body.active === 'boolean' ? req.body.active : !current.rows[0].active;
    const result = await query(
      'UPDATE parking_spots SET active = $1 WHERE id = $2 RETURNING *',
      [next, req.params.id],
    );
    res.json(toOwnerSpot(result.rows[0]));
  }),
);

// Pending booking requests.
router.get('/requests', wrap(async (_req, res) => {
  const result = await query(
    "SELECT * FROM booking_requests WHERE status = 'pending' ORDER BY id ASC",
  );
  res.json(result.rows.map(toBookingRequest));
}));

const setRequestStatus = (status) =>
  wrap(async (req, res) => {
    const result = await query(
      'UPDATE booking_requests SET status = $1 WHERE id = $2 RETURNING *',
      [status, req.params.id],
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Booking request not found' });
    }
    res.json(toBookingRequest(result.rows[0]));
  });

router.post('/requests/:id/accept', requireAuth, setRequestStatus('accepted'));
router.post('/requests/:id/decline', requireAuth, setRequestStatus('declined'));

router.get('/earnings/weekly', wrap(async (_req, res) => {
  res.json([50, 70, 90, 55, 110, 80, 45]);
}));

module.exports = router;
