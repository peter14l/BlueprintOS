import { Hono } from 'hono';
import { serve } from '@hono/node-server';
import Database from 'better-sqlite3';

const db = new Database('blueprint.db');
db.pragma('journal_mode = WAL');

// Ensure tables exist
db.exec(`
  CREATE TABLE IF NOT EXISTS blueprints (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    data TEXT NOT NULL,
    created_at INTEGER NOT NULL,
    updated_at INTEGER NOT NULL
  );
  CREATE TABLE IF NOT EXISTS waitlist (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL UNIQUE,
    name TEXT,
    source TEXT,
    created_at INTEGER NOT NULL
  );
`);

const app = new Hono();

// Health check
app.get('/api/health', (c) => c.json({ status: 'ok', time: Date.now() }));

// Join the waitlist
app.post('/api/waitlist', async (c) => {
  const body = await c.req.json().catch(() => null);
  const email = (body?.email || '').toString().trim().toLowerCase();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return c.json({ error: 'A valid email is required' }, 400);
  }
  const name = (body?.name || '').toString().trim().slice(0, 120) || null;
  const source = (body?.source || '').toString().trim().slice(0, 120) || null;
  const createdAt = Date.now();

  db.prepare('INSERT OR IGNORE INTO waitlist (email, name, source, created_at) VALUES (?, ?, ?, ?)')
    .run(email, name, source, createdAt);

  const row = db.prepare('SELECT COUNT(*) AS count FROM waitlist').get() as { count: number };
  return c.json({ ok: true, count: row.count });
});

// Waitlist count
app.get('/api/waitlist/count', (c) => {
  const row = db.prepare('SELECT COUNT(*) AS count FROM waitlist').get() as { count: number };
  return c.json({ count: row.count });
});

// List blueprints
app.get('/api/blueprints', (c) => {
  const rows = db.prepare('SELECT id, title, updated_at FROM blueprints ORDER BY updated_at DESC').all();
  return c.json(rows);
});

// Get blueprint by ID
app.get('/api/blueprints/:id', (c) => {
  const id = c.req.param('id');
  const row = db.prepare('SELECT * FROM blueprints WHERE id = ?').get(id) as { id: string; title: string; data: string; updated_at: number } | undefined;
  if (!row) return c.text('Not Found', 404);
  return c.json({
    id: row.id,
    title: row.title,
    updated_at: row.updated_at,
    data: JSON.parse(row.data)
  });
});

// Save / Upsert blueprint
app.put('/api/blueprints/:id', async (c) => {
  const id = c.req.param('id');
  const body = await c.req.json();
  const title = body.title || 'Untitled Blueprint';
  const data = JSON.stringify(body.data || body);
  const now = Date.now();

const stmt = db.prepare(`
    INSERT INTO blueprints (id, title, data, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?)
    ON CONFLICT(id) DO UPDATE SET
      title = excluded.title,
      data = excluded.data,
      updated_at = excluded.updated_at
  `);
  stmt.run(id, title, data, now, now);

  return c.json({ ok: true, id, updated_at: now });
});

// Delete blueprint
app.delete('/api/blueprints/:id', (c) => {
  const id = c.req.param('id');
  db.prepare('DELETE FROM blueprints WHERE id = ?').run(id);
  return c.json({ ok: true });
});

const PORT = Number(process.env.PORT) || 3001;
console.log(`BlueprintOS Minimal Hono/SQLite backend running on port ${PORT}`);
serve({ fetch: app.fetch, port: PORT });
