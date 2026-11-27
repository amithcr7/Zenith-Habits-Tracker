import 'dotenv/config';
import express from 'express';
import helmet from 'helmet';
import session from 'express-session';
import connectSqlite3 from 'connect-sqlite3';
import bcrypt from 'bcryptjs';
import nodemailer from 'nodemailer';
import { createHash, randomBytes } from 'node:crypto';
import { readFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { rateLimit } from 'express-rate-limit';
import sqlite3 from 'sqlite3';

const app = express();
const dir = path.dirname(fileURLToPath(import.meta.url));
const origin = process.env.APP_ORIGIN || 'http://localhost:3000';
if (process.env.NODE_ENV === 'production' && (!process.env.SESSION_SECRET || process.env.SESSION_SECRET.length < 32)) throw new Error('SESSION_SECRET must be at least 32 characters in production.');
const secret = process.env.SESSION_SECRET || randomBytes(48).toString('hex');
mkdirSync(path.join(dir, 'data'), { recursive: true });
const db = new sqlite3.Database(path.join(dir, 'data', 'zenith.sqlite'));
db.exec(readFileSync(path.join(dir, 'schema.sql'), 'utf8'));
const run = (sql, args = []) => new Promise((resolve, reject) => db.run(sql, args, function (err) { err ? reject(err) : resolve({ id: this.lastID, changes: this.changes }); }));
const get = (sql, args = []) => new Promise((resolve, reject) => db.get(sql, args, (err, row) => err ? reject(err) : resolve(row)));
const all = (sql, args = []) => new Promise((resolve, reject) => db.all(sql, args, (err, rows) => err ? reject(err) : resolve(rows)));
const SQLiteStore = connectSqlite3(session);
app.disable('x-powered-by');
app.use(helmet({ contentSecurityPolicy: false }));
app.use('/api/data', express.json({ limit: '5mb', type: 'application/json' }));
app.use(express.json({ limit: '32kb', type: 'application/json' }));
app.use(session({ store: new SQLiteStore({ dir: path.join(dir, 'data'), db: 'sessions.sqlite', table: 'sessions' }), name: 'zenith.sid', secret, resave: false, saveUninitialized: false, cookie: { httpOnly: true, sameSite: 'strict', secure: process.env.NODE_ENV === 'production', maxAge: 1000 * 60 * 60 * 24 * 7 } }));
app.use('/api', (req, res, next) => { if (req.method !== 'GET' && req.get('origin') !== origin) return res.sendStatus(403); next(); });
const ah = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(error => { console.error(error); res.status(500).json({ error: 'Server error.' }); });
const startSession = (req, res, userId, body = { ok: true }) => req.session.regenerate(err => { if (err) return res.sendStatus(500); req.session.userId = userId; res.json(body); });
const isProd = process.env.NODE_ENV === 'production';
const authLimit = rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, standardHeaders: true, legacyHeaders: false });
const requireUser = (req, res, next) => req.session.userId ? next() : res.status(401).json({ error: 'Sign in required.' });
const emailOk = value => typeof value === 'string' && value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
const hashToken = token => createHash('sha256').update(token).digest('hex');
const mailer = process.env.SMTP_HOST ? nodemailer.createTransport({ host: process.env.SMTP_HOST, port: Number(process.env.SMTP_PORT || 587), secure: process.env.SMTP_SECURE === 'true', auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined }) : null;
async function sendVerify(email, token) {
  if (!mailer) throw new Error('Email service is not configured.');
  const link = `${origin}/api/auth/verify?token=${encodeURIComponent(token)}`;
  await mailer.sendMail({ from: process.env.MAIL_FROM, to: email, subject: 'Verify your Zenith Habits email', text: `Verify your email within 30 minutes: ${link}\nIf you did not create this account, ignore this message.` });
}

app.post('/api/auth/register', authLimit, ah(async (req, res) => {
  const { name, email, password } = req.body || {};
  if (typeof name !== 'string' || name.trim().length < 1 || name.trim().length > 80 || !emailOk(email) || typeof password !== 'string' || password.length < 8 || password.length > 72) return res.status(400).json({ error: 'Enter a name, valid email, and password of 8–72 characters.' });
  const exists = await get('SELECT id FROM users WHERE email=? COLLATE NOCASE', [email]);
  if (exists) return res.status(409).json({ error: 'An account with that email already exists.' });
  if (!mailer && isProd) return res.status(503).json({ error: 'Email service is not configured.' });
  const passwordHash = await bcrypt.hash(password, 12);
  const user = await run('INSERT INTO users(name,email,password_hash,email_verified_at) VALUES(?,?,?,?)', [name.trim(), email.toLowerCase(), passwordHash, mailer ? null : new Date().toISOString()]);
  await run('INSERT INTO profiles(user_id) VALUES(?)', [user.id]);
  if (!mailer) return startSession(req, res, user.id, { ok: true, verified: true }); // local development: no SMTP configured, so sign in immediately
  const token = randomBytes(32).toString('base64url');
  await run('INSERT INTO email_tokens(token_hash,user_id,purpose,expires_at) VALUES(?,?,?,?)', [hashToken(token), user.id, 'verify', Date.now() + 30 * 60 * 1000]);
  try { await sendVerify(email, token); } catch (error) { console.error('Verification email failed:', error.message); return res.status(201).json({ ok: true, verified: false, message: 'Account created, but the verification email could not be sent.' }); }
  res.status(201).json({ ok: true, verified: false, message: 'Check your email to verify your account before signing in.' });
}));
app.get('/api/auth/verify', ah(async (req, res) => {
  const token = typeof req.query.token === 'string' ? req.query.token : '';
  const row = await get('SELECT user_id FROM email_tokens WHERE token_hash=? AND purpose=? AND expires_at>?', [hashToken(token), 'verify', Date.now()]);
  if (!row) return res.status(400).send('This verification link is invalid or expired.');
  await run('UPDATE users SET email_verified_at=CURRENT_TIMESTAMP WHERE id=?', [row.user_id]);
  await run('DELETE FROM email_tokens WHERE user_id=?', [row.user_id]);
  res.send('Email verified. You can now return to Zenith Habits and sign in.');
}));
app.post('/api/auth/login', authLimit, ah(async (req, res) => {
  const { email, password } = req.body || {};
  if (!emailOk(email) || typeof password !== 'string') return res.status(400).json({ error: 'Enter a valid email and password.' });
  const user = await get('SELECT id,password_hash,email_verified_at FROM users WHERE email=? COLLATE NOCASE', [email]);
  if (!user || !(await bcrypt.compare(password, user.password_hash))) return res.status(401).json({ error: 'Email or password is incorrect.' });
  if (!user.email_verified_at) return res.status(403).json({ error: 'Verify your email before signing in.' });
  startSession(req, res, user.id);
}));
app.post('/api/auth/demo', authLimit, ah(async (req, res) => {
  if (isProd && process.env.ALLOW_DEMO !== 'true') return res.sendStatus(404);
  const email = 'alex@zenithhabits.io';
  let user = await get('SELECT id FROM users WHERE email=?', [email]);
  if (!user) {
    const created = await run('INSERT INTO users(name,email,password_hash,email_verified_at) VALUES(?,?,?,?)', ['Alex Rivera', email, await bcrypt.hash(randomBytes(24).toString('hex'), 12), new Date().toISOString()]);
    await run('INSERT INTO profiles(user_id) VALUES(?)', [created.id]);
    user = { id: created.id };
  }
  startSession(req, res, user.id);
}));
app.post('/api/auth/logout', requireUser, (req, res) => req.session.destroy(() => { res.clearCookie('zenith.sid'); res.json({ ok: true }); }));
app.get('/api/me', requireUser, async (req, res) => {
  const user = await get('SELECT u.name,u.email,u.email_verified_at,p.avatar_id,p.email_notifications,p.sound_enabled,p.sound_id,p.sound_volume FROM users u JOIN profiles p ON p.user_id=u.id WHERE u.id=?', [req.session.userId]);
  res.json({ ...user, email_verified: !!user.email_verified_at, email_verified_at: undefined });
});
app.patch('/api/me/preferences', requireUser, async (req, res) => {
  const b = req.body || {};
  if (!['sun','moon','leaf','star','cloud','flower'].includes(b.avatar_id) || typeof b.email_notifications !== 'boolean' || typeof b.sound_enabled !== 'boolean' || !['chime','soft','classic'].includes(b.sound_id) || !Number.isInteger(b.sound_volume) || b.sound_volume < 0 || b.sound_volume > 100) return res.status(400).json({ error: 'Invalid preference values.' });
  const verified = await get('SELECT email_verified_at FROM users WHERE id=?', [req.session.userId]);
  await run('UPDATE profiles SET avatar_id=?,email_notifications=?,sound_enabled=?,sound_id=?,sound_volume=? WHERE user_id=?', [b.avatar_id, Number(b.email_notifications && !!verified.email_verified_at), Number(b.sound_enabled), b.sound_id, b.sound_volume, req.session.userId]);
  res.json({ ok: true, email_notifications_active: !!(b.email_notifications && verified.email_verified_at) });
});
app.get('/api/data', requireUser, ah(async (req, res) => {
  const row = await get('SELECT data FROM user_data WHERE user_id=?', [req.session.userId]);
  res.json({ data: row ? JSON.parse(row.data) : null });
}));
app.put('/api/data', requireUser, ah(async (req, res) => {
  const data = req.body && req.body.data;
  if (!data || typeof data !== 'object' || Array.isArray(data)) return res.status(400).json({ error: 'Invalid data.' });
  delete data.password; delete data.email; // identity lives in the users table, never in the document
  await run('INSERT INTO user_data(user_id,data,updated_at) VALUES(?,?,CURRENT_TIMESTAMP) ON CONFLICT(user_id) DO UPDATE SET data=excluded.data, updated_at=CURRENT_TIMESTAMP', [req.session.userId, JSON.stringify(data)]);
  if (typeof data.name === 'string' && data.name.trim() && data.name.trim().length <= 80) await run('UPDATE users SET name=? WHERE id=?', [data.name.trim(), req.session.userId]);
  res.json({ ok: true });
}));
app.get('/api/notifications', requireUser, async (req, res) => {
  res.json(await all('SELECT id,kind,title,message,read_at,created_at FROM notifications WHERE user_id=? ORDER BY created_at DESC LIMIT 100', [req.session.userId]));
});
app.patch('/api/notifications/:id/read', requireUser, async (req, res) => {
  const result = await run('UPDATE notifications SET read_at=CURRENT_TIMESTAMP WHERE id=? AND user_id=?', [Number(req.params.id), req.session.userId]);
  res.status(result.changes ? 200 : 404).json(result.changes ? { ok: true } : { error: 'Notification not found.' });
});
app.delete('/api/notifications/:id', requireUser, async (req, res) => {
  const result = await run('DELETE FROM notifications WHERE id=? AND user_id=?', [Number(req.params.id), req.session.userId]);
  res.status(result.changes ? 200 : 404).json(result.changes ? { ok: true } : { error: 'Notification not found.' });
});
app.use('/data', (_req, res) => res.sendStatus(404));
app.use(express.static(dir, { index: 'index.html', dotfiles: 'deny' }));
app.listen(Number(process.env.PORT || 3000), () => console.log(`Zenith Habits listening on ${origin}`));
