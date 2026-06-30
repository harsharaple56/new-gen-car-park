const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const { query } = require('./db');

const JWT_SECRET = process.env.JWT_SECRET || 'dev-carpark-secret-change-me';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

// Issue a JWT bound to a persisted session row so it can be revoked on logout.
async function issueSession(userId) {
  const sessionId = crypto.randomUUID();
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
  await query(
    'INSERT INTO sessions (id, user_id, expires_at) VALUES ($1, $2, $3)',
    [sessionId, userId, expiresAt],
  );
  const token = jwt.sign({ sub: userId, sid: sessionId }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
  return token;
}

async function revokeSession(sessionId) {
  await query('UPDATE sessions SET revoked = true WHERE id = $1', [sessionId]);
}

// Express middleware: verifies the bearer token and that its session is still active.
async function requireAuth(req, res, next) {
  try {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : null;
    if (!token) {
      return res.status(401).json({ error: 'Authentication required' });
    }

    let payload;
    try {
      payload = jwt.verify(token, JWT_SECRET);
    } catch {
      return res.status(401).json({ error: 'Invalid or expired token' });
    }

    const session = await query(
      'SELECT * FROM sessions WHERE id = $1 AND user_id = $2',
      [payload.sid, payload.sub],
    );
    if (session.rowCount === 0 || session.rows[0].revoked || new Date(session.rows[0].expires_at) < new Date()) {
      return res.status(401).json({ error: 'Session expired' });
    }

    req.user = { id: payload.sub, sessionId: payload.sid };
    next();
  } catch (err) {
    next(err);
  }
}

module.exports = { issueSession, revokeSession, requireAuth };
