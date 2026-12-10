// SAMIA.COM — standalone Express build for Render free tier.
// Service marketplace + video posting + product bazaar.
// Sellers keep 90% of a completed order, the platform keeps 10%,
// credited instantly to the seller wallet when the seller marks an
// order done. Withdrawals are instant inside the site (real bKash /
// Nagad / Rocket cash transfer is still manual — no payment gateway).
// Accounts: name + mobile + PIN. The FIRST account ever created is
// the platform owner/admin; the admin panel is owner-only, enforced
// server-side. The platform starts empty — no seeded listings.
'use strict';
const crypto = require('crypto');
const express = require('express');
const path = require('path');
const db = require('./db');

const app = express();
app.use(express.json({ limit: '1mb' }));
app.use(express.static(path.join(__dirname, 'public')));

const now = () => new Date().toISOString();

function hashPin(pin, salt) {
  return crypto.scryptSync(pin, salt, 64).toString('hex');
}

function newToken() {
  return crypto.randomBytes(32).toString('hex');
}

function tokenHash(token) {
  return crypto.createHash('sha256').update(token).digest('hex');
}

async function authAccount(req) {
  const token = req.get('x-session-token');
  if (!token) return null;
  const session = await db.get(
    'SELECT account_id FROM sessions WHERE token = ?',
    [tokenHash(token)]
  );
  if (!session) return null;
  return db.get('SELECT id, name, mobile, role, balance, created_at FROM accounts WHERE id = ?', [session.account_id]);
}

function requireAuth(handler) {
  return async (req, res) => {
    try {
      const account = await authAccount(req);
      if (!account) return res.status(401).json({ error: 'Please log in first.' });
      await handler(req, res, account);
    } catch (e) {
      console.error(e);
      if (!res.headersSent) return res.status(500).json({ error: 'Server error. Please try again.' });
    }
  };
}

function publicAccount(a) {
  return { id: a.id, name: a.name, mobile: a.mobile, role: a.role };
}

// Database rows use snake_case; the frontend reads camelCase.
function camelize(row) {
  if (!row) return row;
  const out = {};
  for (const [k, v] of Object.entries(row)) {
    out[k.replace(/_([a-z])/g, (_, c) => c.toUpperCase())] = v;
  }
  return out;
}

function validMobile(mobile) {
  return typeof mobile === 'string' && /^[0-9]{10,15}$/.test(mobile.trim());
}

function validPin(pin) {
  return typeof pin === 'string' && /^[0-9]{4,6}$/.test(pin);
}

function intVal(v, fallback = 0) {
  const n = parseInt(v, 10);
  return Number.isFinite(n) ? n : fallback;
}

// ---------- Auth ----------

app.post('/api/register', async (req, res) => {
  try {
    const name = String(req.body.name || '').trim();
    const mobile = String(req.body.mobile || '').trim();
    const pin = String(req.body.pin || '');
    if (!name) return res.status(400).json({ error: 'Please enter your name.' });
    if (!validMobile(mobile)) return res.status(400).json({ error: 'Please enter a valid mobile number.' });
    if (!validPin(pin)) return res.status(400).json({ error: 'PIN must be 4 to 6 digits.' });
    const existing = await db.get('SELECT id FROM accounts WHERE mobile = ?', [mobile]);
    if (existing) return res.status(400).json({ error: 'This mobile number already has an account. Please log in.' });
    const count = await db.get('SELECT COUNT(*) AS c FROM accounts');
    const role = Number(count.c) === 0 ? 'owner' : 'member';
    const salt = crypto.randomBytes(16).toString('hex');
    const id = await db.insert(
      'INSERT INTO accounts (name, mobile, pin_hash, pin_salt, role, balance, created_at) VALUES (?, ?, ?, ?, ?, 0, ?)',
      [name, mobile, hashPin(pin, salt), salt, role, now()]
    );
    const token = newToken();
    await db.run('INSERT INTO sessions (token, account_id, created_at) VALUES (?, ?, ?)', [tokenHash(token), id, now()]);
    const account = await db.get('SELECT id, name, mobile, role, balance, created_at FROM accounts WHERE id = ?', [id]);
    return res.json({ token, account: publicAccount(account) });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Server error. Please try again.' });
  }
});

app.post('/api/login', async (req, res) => {
  try {
    const mobile = String(req.body.mobile || '').trim();
    const pin = String(req.body.pin || '');
    if (!validMobile(mobile) || !validPin(pin)) {
      return res.status(400).json({ error: 'Please enter your mobile number and PIN.' });
    }
    const account = await db.get('SELECT * FROM accounts WHERE mobile = ?', [mobile]);
    if (!account || hashPin(pin, account.pin_salt) !== account.pin_hash) {
      return res.status(401).json({ error: 'Wrong mobile number or PIN.' });
    }
    const token = newToken();
    await db.run('INSERT INTO sessions (token, account_id, created_at) VALUES (?, ?, ?)', [tokenHash(token), account.id, now()]);
    return res.json({ token, account: publicAccount(account) });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Server error. Please try again.' });
  }
});

app.post('/api/logout', requireAuth(async (req, res, account) => {
  const token = req.get('x-session-token');
  await db.run('DELETE FROM sessions WHERE token = ?', [tokenHash(token)]);
  return res.json({ ok: true });
}));

app.get('/api/session', async (req, res) => {
  const account = await authAccount(req);
  return res.json({ account: account ? publicAccount(account) : null });
});

// ---------- Public overview ----------

async function newest(table, limit) {
  return db.all(`SELECT * FROM ${table} ORDER BY id DESC LIMIT ?`, [limit]);
}

async function withSellerNames(rows) {
  const out = [];
  for (const r of rows) {
    const seller = await db.get('SELECT name FROM accounts WHERE id = ?', [r.seller_id]);
    out.push({ ...camelize(r), sellerName: seller ? seller.name : '' });
  }
  return out;
}

app.get('/api/overview', async (req, res) => {
  try {
    const members = await db.get('SELECT COUNT(*) AS c FROM accounts');
    const services = await db.get('SELECT COUNT(*) AS c FROM services');
    const videos = await db.get('SELECT COUNT(*) AS c FROM videos');
    const products = await db.get('SELECT COUNT(*) AS c FROM products');
    const orders = await db.get('SELECT COUNT(*) AS c FROM orders');
    const sales = await db.get("SELECT COALESCE(SUM(total), 0) AS s FROM orders WHERE status = 'done'");
    res.json({
      members: Number(members.c),
      serviceCount: Number(services.c),
      videoCount: Number(videos.c),
      productCount: Number(products.c),
      orders: Number(orders.c),
      completedSales: Number(sales.s),
      newServices: await withSellerNames(await newest('services', 6)),
      newVideos: await withSellerNames(await newest('videos', 6)),
      newProducts: await withSellerNames(await newest('products', 6)),
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Server error. Please try again.' });
  }
});

function listRoute(table) {
  return async (req, res) => {
    try {
      const category = String(req.query.category || '').trim();
      const rows = category
        ? await db.all(`SELECT * FROM ${table} WHERE category = ? ORDER BY id DESC`, [category])
        : await db.all(`SELECT * FROM ${table} ORDER BY id DESC`);
      res.json({ items: await withSellerNames(rows) });
    } catch (e) {
      console.error(e);
      res.status(500).json({ error: 'Server error. Please try again.' });
    }
  };
}

app.get('/api/services', listRoute('services'));
app.get('/api/videos', listRoute('videos'));
app.get('/api/products', listRoute('products'));

// ---------- Posting ----------

app.post('/api/services', requireAuth(async (req, res, account) => {
  const title = String(req.body.title || '').trim();
  const category = String(req.body.category || '').trim() || 'অন্যান্য';
  const price = intVal(req.body.price, 0);
  const description = String(req.body.description || '').trim();
  if (!title) return res.status(400).json({ error: 'Please enter a service title.' });
  if (price < 0) return res.status(400).json({ error: 'Price cannot be negative.' });
  const id = await db.insert(
    'INSERT INTO services (seller_id, title, category, price, description, created_at) VALUES (?, ?, ?, ?, ?, ?)',
    [account.id, title, category, price, description, now()]
  );
  const service = await db.get('SELECT * FROM services WHERE id = ?', [id]);
  res.json({ service: { ...camelize(service), sellerName: account.name } });
}));

app.post('/api/videos', requireAuth(async (req, res, account) => {
  const title = String(req.body.title || '').trim();
  const category = String(req.body.category || '').trim() || 'অন্যান্য';
  const url = String(req.body.url || '').trim();
  if (!title) return res.status(400).json({ error: 'Please enter a video title.' });
  if (!url) return res.status(400).json({ error: 'Please paste the video link.' });
  const id = await db.insert(
    'INSERT INTO videos (seller_id, title, category, url, likes, created_at) VALUES (?, ?, ?, ?, 0, ?)',
    [account.id, title, category, url, now()]
  );
  const video = await db.get('SELECT * FROM videos WHERE id = ?', [id]);
  res.json({ video: { ...camelize(video), sellerName: account.name } });
}));

app.post('/api/products', requireAuth(async (req, res, account) => {
  const title = String(req.body.title || '').trim();
  const category = String(req.body.category || '').trim() || 'অন্যান্য';
  const price = intVal(req.body.price, 0);
  const stock = intVal(req.body.stock, 0);
  const description = String(req.body.description || '').trim();
  if (!title) return res.status(400).json({ error: 'Please enter a product name.' });
  if (price < 0 || stock < 0) return res.status(400).json({ error: 'Price and stock cannot be negative.' });
  const id = await db.insert(
    'INSERT INTO products (seller_id, title, category, price, stock, description, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [account.id, title, category, price, stock, description, now()]
  );
  const product = await db.get('SELECT * FROM products WHERE id = ?', [id]);
  res.json({ product: { ...camelize(product), sellerName: account.name } });
}));

app.post('/api/videos/:id/like', async (req, res) => {
  try {
    const video = await db.get('SELECT * FROM videos WHERE id = ?', [intVal(req.params.id)]);
    if (!video) return res.status(404).json({ error: 'Video not found.' });
    await db.run('UPDATE videos SET likes = likes + 1 WHERE id = ?', [video.id]);
    const updated = await db.get('SELECT likes FROM videos WHERE id = ?', [video.id]);
    res.json({ likes: updated.likes });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Server error. Please try again.' });
  }
});

function deleteRoute(table) {
  return requireAuth(async (req, res, account) => {
    const row = await db.get(`SELECT * FROM ${table} WHERE id = ?`, [intVal(req.params.id)]);
    if (!row) return res.status(404).json({ error: 'Not found.' });
    if (row.seller_id !== account.id && account.role !== 'owner') {
      return res.status(403).json({ error: 'You can only delete your own post.' });
    }
    await db.run(`DELETE FROM ${table} WHERE id = ?`, [row.id]);
    res.json({ ok: true });
  });
}

app.delete('/api/services/:id', deleteRoute('services'));
app.delete('/api/videos/:id', deleteRoute('videos'));
app.delete('/api/products/:id', deleteRoute('products'));

// ---------- Orders ----------

app.post('/api/orders', requireAuth(async (req, res, account) => {
  const kind = req.body.kind === 'product' ? 'product' : 'service';
  const itemId = intVal(req.body.itemId);
  const quantity = Math.max(1, intVal(req.body.quantity, 1));
  const table = kind === 'product' ? 'products' : 'services';
  const item = await db.get(`SELECT * FROM ${table} WHERE id = ?`, [itemId]);
  if (!item) return res.status(404).json({ error: 'Item not found.' });
  if (item.seller_id === account.id) {
    return res.status(400).json({ error: 'You cannot order your own item.' });
  }
  if (kind === 'product' && item.stock < quantity) {
    return res.status(400).json({ error: 'Not enough stock left.' });
  }
  if (kind === 'product') {
    await db.run('UPDATE products SET stock = stock - ? WHERE id = ?', [quantity, item.id]);
  }
  const total = item.price * quantity;
  const id = await db.insert(
    'INSERT INTO orders (kind, item_id, title, seller_id, buyer_id, price, quantity, total, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
    [kind, item.id, item.title, item.seller_id, account.id, item.price, quantity, total, 'pending', now()]
  );
  const order = await db.get('SELECT * FROM orders WHERE id = ?', [id]);
  const seller = await db.get('SELECT name FROM accounts WHERE id = ?', [order.seller_id]);
  res.json({ order: { ...camelize(order), sellerName: seller ? seller.name : '', buyerName: account.name } });
}));

async function ordersWithNames(rows, account) {
  const out = [];
  for (const o of rows) {
    const seller = await db.get('SELECT name FROM accounts WHERE id = ?', [o.seller_id]);
    const buyer = await db.get('SELECT name FROM accounts WHERE id = ?', [o.buyer_id]);
    out.push({ ...camelize(o), sellerName: seller ? seller.name : '', buyerName: buyer ? buyer.name : '' });
  }
  return out;
}

app.get('/api/orders', requireAuth(async (req, res, account) => {
  const asBuyer = await db.all('SELECT * FROM orders WHERE buyer_id = ? ORDER BY id DESC', [account.id]);
  const asSeller = await db.all('SELECT * FROM orders WHERE seller_id = ? ORDER BY id DESC', [account.id]);
  res.json({
    asBuyer: await ordersWithNames(asBuyer, account),
    asSeller: await ordersWithNames(asSeller, account),
  });
}));

app.post('/api/orders/:id/complete', requireAuth(async (req, res, account) => {
  const order = await db.get('SELECT * FROM orders WHERE id = ?', [intVal(req.params.id)]);
  if (!order) return res.status(404).json({ error: 'Order not found.' });
  if (order.seller_id !== account.id) {
    return res.status(403).json({ error: 'Only the seller can mark this order done.' });
  }
  if (order.status !== 'pending') {
    return res.status(400).json({ error: 'This order is already ' + order.status + '.' });
  }
  const sellerShare = Math.floor(order.total * 0.9);
  const commission = order.total - sellerShare;
  await db.run('UPDATE orders SET status = ? WHERE id = ?', ['done', order.id]);
  await db.run('UPDATE accounts SET balance = balance + ? WHERE id = ?', [sellerShare, order.seller_id]);
  await db.run(
    'INSERT INTO wallet_transactions (account_id, type, amount, note, created_at) VALUES (?, ?, ?, ?, ?)',
    [order.seller_id, 'earning', sellerShare, 'Order #' + order.id + ' completed: ' + order.title, now()]
  );
  if (commission > 0) {
    const owner = await db.get("SELECT id FROM accounts WHERE role = 'owner' ORDER BY id ASC LIMIT 1");
    if (owner) {
      await db.run('UPDATE accounts SET balance = balance + ? WHERE id = ?', [commission, owner.id]);
      await db.run(
        'INSERT INTO wallet_transactions (account_id, type, amount, note, created_at) VALUES (?, ?, ?, ?, ?)',
        [owner.id, 'commission', commission, 'Commission from order #' + order.id, now()]
      );
    }
  }
  const updated = await db.get('SELECT * FROM orders WHERE id = ?', [order.id]);
  const seller = await db.get('SELECT name FROM accounts WHERE id = ?', [updated.seller_id]);
  const buyer = await db.get('SELECT name FROM accounts WHERE id = ?', [updated.buyer_id]);
  res.json({ order: { ...camelize(updated), sellerName: seller ? seller.name : '', buyerName: buyer ? buyer.name : '' } });
}));

app.post('/api/orders/:id/cancel', requireAuth(async (req, res, account) => {
  const order = await db.get('SELECT * FROM orders WHERE id = ?', [intVal(req.params.id)]);
  if (!order) return res.status(404).json({ error: 'Order not found.' });
  if (order.buyer_id !== account.id && order.seller_id !== account.id) {
    return res.status(403).json({ error: 'This is not your order.' });
  }
  if (order.status !== 'pending') {
    return res.status(400).json({ error: 'This order is already ' + order.status + '.' });
  }
  await db.run('UPDATE orders SET status = ? WHERE id = ?', ['cancelled', order.id]);
  if (order.kind === 'product') {
    await db.run('UPDATE products SET stock = stock + ? WHERE id = ?', [order.quantity, order.item_id]);
  }
  const updated = await db.get('SELECT * FROM orders WHERE id = ?', [order.id]);
  res.json({ order: camelize(updated) });
}));

// ---------- Dashboard & wallet ----------

app.get('/api/dashboard', requireAuth(async (req, res, account) => {
  const fresh = await db.get('SELECT id, name, mobile, role, balance, created_at FROM accounts WHERE id = ?', [account.id]);
  const ledger = await db.all('SELECT * FROM wallet_transactions WHERE account_id = ? ORDER BY id DESC', [account.id]);
  const services = await db.all('SELECT * FROM services WHERE seller_id = ? ORDER BY id DESC', [account.id]);
  const videos = await db.all('SELECT * FROM videos WHERE seller_id = ? ORDER BY id DESC', [account.id]);
  const products = await db.all('SELECT * FROM products WHERE seller_id = ? ORDER BY id DESC', [account.id]);
  const asBuyer = await db.all('SELECT * FROM orders WHERE buyer_id = ? ORDER BY id DESC', [account.id]);
  const asSeller = await db.all('SELECT * FROM orders WHERE seller_id = ? ORDER BY id DESC', [account.id]);
  res.json({
    account: publicAccount(fresh),
    balance: fresh.balance,
    ledger: ledger.map(camelize),
    listings: {
      services: await withSellerNames(services),
      videos: await withSellerNames(videos),
      products: await withSellerNames(products),
    },
    asBuyer: await ordersWithNames(asBuyer, account),
    asSeller: await ordersWithNames(asSeller, account),
  });
}));

app.post('/api/withdraw', requireAuth(async (req, res, account) => {
  const amount = intVal(req.body.amount, 0);
  const method = String(req.body.method || '').trim();
  const accountNumber = String(req.body.accountNumber || '').trim();
  if (!['bKash', 'Nagad', 'Rocket'].includes(method)) {
    return res.status(400).json({ error: 'Choose bKash, Nagad or Rocket.' });
  }
  if (!accountNumber) return res.status(400).json({ error: 'Please enter your payment account number.' });
  if (amount <= 0) return res.status(400).json({ error: 'Please enter an amount.' });
  const fresh = await db.get('SELECT balance FROM accounts WHERE id = ?', [account.id]);
  if (amount > fresh.balance) {
    return res.status(400).json({ error: 'Not enough balance in your wallet.' });
  }
  await db.run('UPDATE accounts SET balance = balance - ? WHERE id = ?', [amount, account.id]);
  await db.run(
    'INSERT INTO wallet_transactions (account_id, type, amount, note, created_at) VALUES (?, ?, ?, ?, ?)',
    [account.id, 'withdrawal', -amount, 'Withdrawal via ' + method + ' to ' + accountNumber, now()]
  );
  const id = await db.insert(
    'INSERT INTO withdrawal_requests (account_id, amount, method, account_number, status, created_at) VALUES (?, ?, ?, ?, ?, ?)',
    [account.id, amount, method, accountNumber, 'paid', now()]
  );
  const withdrawalRow = await db.get('SELECT * FROM withdrawal_requests WHERE id = ?', [id]);
  const withdrawal = {
    id: withdrawalRow.id,
    accountId: withdrawalRow.account_id,
    amount: withdrawalRow.amount,
    method: withdrawalRow.method,
    accountNumber: withdrawalRow.account_number,
    status: withdrawalRow.status,
    createdAt: withdrawalRow.created_at,
  };
  const after = await db.get('SELECT balance FROM accounts WHERE id = ?', [account.id]);
  res.json({ balance: after.balance, withdrawal });
}));

// ---------- Admin (owner only) ----------

app.get('/api/admin/overview', requireAuth(async (req, res, account) => {
  if (account.role !== 'owner') {
    return res.status(403).json({ error: 'The admin panel is only for the platform owner.' });
  }
  const members = await db.get('SELECT COUNT(*) AS c FROM accounts');
  const services = await db.get('SELECT COUNT(*) AS c FROM services');
  const videos = await db.get('SELECT COUNT(*) AS c FROM videos');
  const products = await db.get('SELECT COUNT(*) AS c FROM products');
  const orders = await db.get('SELECT COUNT(*) AS c FROM orders');
  const sales = await db.get("SELECT COALESCE(SUM(total), 0) AS s FROM orders WHERE status = 'done'");
  const commission = await db.get("SELECT COALESCE(SUM(amount), 0) AS s FROM wallet_transactions WHERE type = 'commission'");
  const paidOut = await db.get("SELECT COALESCE(SUM(-amount), 0) AS s FROM wallet_transactions WHERE type = 'withdrawal'");
  const accounts = await db.all('SELECT id, name, mobile, role, balance, created_at FROM accounts ORDER BY id ASC');
  const allOrders = await db.all('SELECT * FROM orders ORDER BY id DESC');
  const withdrawalRows = await db.all('SELECT * FROM withdrawal_requests ORDER BY id DESC');
  const withdrawals = withdrawalRows.map((w) => ({
    id: w.id,
    accountId: w.account_id,
    amount: w.amount,
    method: w.method,
    accountNumber: w.account_number,
    status: w.status,
    createdAt: w.created_at,
  }));
  res.json({
    totals: {
      members: Number(members.c),
      services: Number(services.c),
      videos: Number(videos.c),
      products: Number(products.c),
      orders: Number(orders.c),
      completedSales: Number(sales.s),
      commission: Number(commission.s),
      totalPaidOut: Number(paidOut.s),
    },
    accounts: accounts.map(camelize),
    orders: await ordersWithNames(allOrders, account),
    withdrawals,
  });
}));

// ---------- SPA fallback ----------

app.get('*', (req, res) => {
  if (req.path.startsWith('/api/')) return res.status(404).json({ error: 'Not found.' });
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ---------- Boot ----------

const PORT = process.env.PORT || 3000;

async function main() {
  const engine = await db.init();
  console.log('SAMIA.COM database engine: ' + engine);
  app.listen(PORT, () => {
    console.log('SAMIA.COM listening on port ' + PORT);
  });
}

if (require.main === module) {
  main().catch((e) => {
    console.error(e);
    process.exit(1);
  });
}

module.exports = app;
