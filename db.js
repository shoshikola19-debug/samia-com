// SAMIA.COM — database adapter
// Two engines behind one small async API (get / all / run / insert):
// - Postgres, when DATABASE_URL is set (Neon free tier on Render).
//   The connection string comes from the environment only.
// - SQLite (local file data/samia-com.db), when DATABASE_URL is
//   unset — for local tests. On Render free tier the disk is ephemeral,
//   so the local file is lost on redeploy; use Neon for live data.
// Callers keep writing `?` placeholders: the Postgres path converts
// them to $1, $2, ... automatically.
'use strict';
const fs = require('fs');
const path = require('path');

const SQLITE_SCHEMA = `
CREATE TABLE IF NOT EXISTS accounts (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  mobile TEXT UNIQUE NOT NULL,
  pin_hash TEXT NOT NULL,
  pin_salt TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'member',
  balance INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS services (
  id INTEGER PRIMARY KEY,
  seller_id INTEGER NOT NULL,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  price INTEGER NOT NULL DEFAULT 0,
  description TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS videos (
  id INTEGER PRIMARY KEY,
  seller_id INTEGER NOT NULL,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  url TEXT NOT NULL,
  likes INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY,
  seller_id INTEGER NOT NULL,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  price INTEGER NOT NULL DEFAULT 0,
  stock INTEGER NOT NULL DEFAULT 0,
  description TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS orders (
  id INTEGER PRIMARY KEY,
  kind TEXT NOT NULL,
  item_id INTEGER NOT NULL,
  title TEXT NOT NULL,
  seller_id INTEGER NOT NULL,
  buyer_id INTEGER NOT NULL,
  price INTEGER NOT NULL DEFAULT 0,
  quantity INTEGER NOT NULL DEFAULT 1,
  total INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS wallet_transactions (
  id INTEGER PRIMARY KEY,
  account_id INTEGER NOT NULL,
  type TEXT NOT NULL,
  amount INTEGER NOT NULL,
  note TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS withdrawal_requests (
  id INTEGER PRIMARY KEY,
  account_id INTEGER NOT NULL,
  amount INTEGER NOT NULL,
  method TEXT NOT NULL,
  account_number TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'paid',
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS sessions (
  token TEXT PRIMARY KEY,
  account_id INTEGER NOT NULL,
  created_at TEXT NOT NULL
);
`;

// Postgres equivalent. Same tables; SERIAL keys, TEXT/INTEGER types.
const PG_SCHEMA = SQLITE_SCHEMA.replace(/INTEGER PRIMARY KEY/g, 'SERIAL PRIMARY KEY');

function qToPg(sql) {
  let i = 0;
  return sql.replace(/\?/g, () => '$' + (++i));
}

let engine = null;
let pgPool = null;
let sqliteDb = null;

function stripChannelBinding(url) {
  return url.replace(/[?&]channel_binding=require/g, '').replace(/\?$/, '');
}

async function init() {
  const databaseUrl = process.env.DATABASE_URL;
  if (databaseUrl) {
    const { Pool, types } = require('pg');
    types.setTypeParser(20, (v) => parseInt(v, 10)); // int8 -> number
    pgPool = new Pool({
      connectionString: stripChannelBinding(databaseUrl),
      ssl: { rejectUnauthorized: false },
    });
    await pgPool.query(PG_SCHEMA);
    engine = 'postgres';
    return engine;
  }
  const { DatabaseSync } = require('node:sqlite');
  const dir = process.env.SQLITE_DIR || path.join(__dirname, 'data');
  fs.mkdirSync(dir, { recursive: true });
  sqliteDb = new DatabaseSync(path.join(dir, 'samia-com.db'));
  sqliteDb.exec(SQLITE_SCHEMA);
  engine = 'sqlite';
  return engine;
}

function getEngine() {
  return engine;
}

async function get(sql, params = []) {
  if (engine === 'postgres') {
    const res = await pgPool.query(qToPg(sql), params);
    return res.rows[0] || null;
  }
  return sqliteDb.prepare(sql).get(...params) || null;
}

async function all(sql, params = []) {
  if (engine === 'postgres') {
    const res = await pgPool.query(qToPg(sql), params);
    return res.rows;
  }
  return sqliteDb.prepare(sql).all(...params);
}

async function run(sql, params = []) {
  if (engine === 'postgres') {
    const res = await pgPool.query(qToPg(sql), params);
    return { changes: res.rowCount || 0 };
  }
  const info = sqliteDb.prepare(sql).run(...params);
  return { changes: info.changes };
}

// INSERT helper returning the new row id on both engines.
async function insert(sql, params = []) {
  if (engine === 'postgres') {
    const returning = /RETURNING\s+id/i.test(sql) ? sql : sql + ' RETURNING id';
    const res = await pgPool.query(qToPg(returning), params);
    return res.rows[0].id;
  }
  const info = sqliteDb.prepare(sql).run(...params);
  return Number(info.lastInsertRowid);
}

module.exports = { init, getEngine, get, all, run, insert };
