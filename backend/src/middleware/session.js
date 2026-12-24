const crypto = require('crypto');
const config = require('../config');

const SESSION_SECRET = config.sessionSecret || 'bookstore-session-secret';
const SESSION_TTL = parseInt(config.sessionTtl || '86400', 10) * 1000;

function createSession(req) {
  const sessionId = crypto.randomBytes(32).toString('hex');
  req.sessionId = sessionId;
  req.session = {
    userId: null,
    admin: false,
    createdAt: Date.now(),
    expiresAt: Date.now() + SESSION_TTL
  };
  return req.session;
}

function saveSession(req) {
  req.session.userId = req.user ? req.user.id : null;
  req.session.admin = req.user ? req.user.role === 'admin' : false;
  req.session.expiresAt = Date.now() + SESSION_TTL;
  return req.session;
}

function destroySession(req) {
  req.session = null;
  req.sessionId = null;
}

function isSessionActive(req) {
  if (!req.session || !req.session.expiresAt) return false;
  if (req.session.expiresAt < Date.now()) {
    destroySession(req);
    return false;
  }
  return true;
}

function sessionMiddleware(req, res, next) {
  if (req.session) {
    if (!isSessionActive(req)) {
      destroySession(req);
    }
  }
  if (!req.session) {
    createSession(req);
  }
n  // Attach session info to response for client consumption
  res.setHeader('Set-Cookie', `sid=${req.sessionId}; Path=/; HttpOnly; SameSite=Lax`);

  req.session.save = function () {
  };

  next();
}

module.exports = { createSession, saveSession, destroySession, isSessionActive, sessionMiddleware };
