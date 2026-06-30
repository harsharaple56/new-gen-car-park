const express = require('express');
const { query } = require('../db');
const { toSpot, toReview, toCharger } = require('../mappers');

const router = express.Router();
const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

// List nearby spots, or search by name when ?q= is provided.
router.get('/', wrap(async (req, res) => {
  const q = (req.query.q || '').toString().trim();
  if (q) {
    const result = await query(
      'SELECT * FROM parking_spots WHERE name ILIKE $1 ORDER BY distance_km ASC',
      [`%${q}%`],
    );
    return res.json(result.rows.map(toSpot));
  }
  const result = await query('SELECT * FROM parking_spots ORDER BY distance_km ASC');
  res.json(result.rows.map(toSpot));
}));

router.get('/:id', wrap(async (req, res) => {
  const result = await query('SELECT * FROM parking_spots WHERE id = $1', [req.params.id]);
  if (result.rowCount === 0) {
    return res.status(404).json({ error: 'Spot not found' });
  }
  res.json(toSpot(result.rows[0]));
}));

router.get('/:id/reviews', wrap(async (req, res) => {
  const result = await query('SELECT * FROM reviews WHERE spot_id = $1', [req.params.id]);
  res.json(result.rows.map(toReview));
}));

router.get('/:id/charger', wrap(async (req, res) => {
  const result = await query('SELECT * FROM ev_chargers WHERE spot_id = $1 LIMIT 1', [req.params.id]);
  if (result.rowCount === 0) {
    return res.status(404).json({ error: 'No charger for this spot' });
  }
  res.json(toCharger(result.rows[0]));
}));

module.exports = router;
