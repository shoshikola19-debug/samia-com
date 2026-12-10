// SAMIA.COM API smoke test — runs the server against a temporary
// SQLite database and exercises the whole money flow.
// Usage: npm test   (exits non-zero on any failed check)
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawn } = require('child_process');

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'samia-smoke-'));
const PORT = 34567;
const BASE = 'http://127.0.0.1:' + PORT;

let failures = 0;
function check(name, cond, extra) {
  if (cond) {
    console.log('ok - ' + name);
  } else {
    failures++;
    console.log('FAIL - ' + name + (extra ? ' :: ' + JSON.stringify(extra) : ''));
  }
}

async function api(method, p, body, token) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers['x-session-token'] = token;
  const res = await fetch(BASE + p, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  let data = null;
  try { data = await res.json(); } catch (e) { /* ignore */ }
  return { status: res.status, data };
}

async function main() {
  const server = spawn('node', ['server.js'], {
    cwd: path.join(__dirname, '..'),
    env: { ...process.env, PORT: String(PORT), SQLITE_DIR: tmpDir },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  let serverLog = '';
  server.stdout.on('data', (d) => { serverLog += d; });
  server.stderr.on('data', (d) => { serverLog += d; });

  try {
    // Wait for the server to listen.
    for (let i = 0; i < 50; i++) {
      try {
        const r = await fetch(BASE + '/api/overview');
        if (r.ok) break;
      } catch (e) { /* not up yet */ }
      await new Promise((r) => setTimeout(r, 200));
    }

    // Home page loads and serves the banner.
    const home = await fetch(BASE + '/');
    const homeText = await home.text();
    check('home page loads (200)', home.status === 200);
    check('home mentions SAMIA.COM', homeText.includes('SAMIA.COM'));
    const banner = await fetch(BASE + '/samia-banner.png');
    check('banner image served', banner.status === 200);
    const lights = await fetch(BASE + '/earth-lights.webp');
    check('globe lights texture served', lights.status === 200);

    // Overview starts empty.
    const ov0 = await api('GET', '/api/overview');
    check('overview starts empty', ov0.status === 200 && ov0.data.members === 0 && ov0.data.serviceCount === 0 && Array.isArray(ov0.data.newServices));

    // First account becomes owner; second is a member.
    const owner = await api('POST', '/api/register', { name: 'bijoy', mobile: '01906502081', pin: '1234' });
    check('owner registers', owner.status === 200 && owner.data.account.role === 'owner', owner.data);
    const member = await api('POST', '/api/register', { name: 'tester', mobile: '01900000001', pin: '5678' });
    check('second account is member', member.status === 200 && member.data.account.role === 'member', member.data);
    const dup = await api('POST', '/api/register', { name: 'again', mobile: '01906502081', pin: '9999' });
    check('duplicate mobile rejected', dup.status === 400);
    const wrongPin = await api('POST', '/api/login', { mobile: '01906502081', pin: '0000' });
    check('wrong PIN rejected', wrongPin.status === 401);
    const login = await api('POST', '/api/login', { mobile: '01906502081', pin: '1234' });
    check('owner can log in', login.status === 200 && !!login.data.token);

    // Member posts a service and a product; owner posts a video.
    const svc = await api('POST', '/api/services', { title: 'Video editing', category: 'ভিডিও এডিটিং', price: 1000, description: 'Pro editing' }, member.data.token);
    check('member posts service', svc.status === 200 && svc.data.service.price === 1000, svc.data);
    const prod = await api('POST', '/api/products', { title: 'Headphones', category: 'ইলেকট্রনিক্স', price: 500, stock: 5, description: 'Good sound' }, member.data.token);
    check('member posts product, stock 5', prod.status === 200 && prod.data.product.stock === 5, prod.data);
    const vid = await api('POST', '/api/videos', { title: 'My story', category: 'ভালোবাসা', url: 'https://www.youtube.com/watch?v=x' }, owner.data.token);
    check('owner posts video', vid.status === 200 && vid.data.video.likes === 0, vid.data);
    const like = await api('POST', '/api/videos/' + vid.data.video.id + '/like');
    check('video like counts', like.status === 200 && like.data.likes === 1, like.data);

    // Owner orders 2 headphones (1000 total); stock drops to 3.
    const order = await api('POST', '/api/orders', { kind: 'product', itemId: prod.data.product.id, quantity: 2 }, owner.data.token);
    check('owner orders 2 products', order.status === 200 && order.data.order.total === 1000, order.data);
    const prodAfter = await api('GET', '/api/products');
    check('stock falls 5 -> 3', prodAfter.data.items[0].stock === 3, prodAfter.data.items);

    // Buyer cannot complete; only the seller can.
    const badComplete = await api('POST', '/api/orders/' + order.data.order.id + '/complete', {}, owner.data.token);
    check('buyer cannot complete order', badComplete.status === 403);
    const done = await api('POST', '/api/orders/' + order.data.order.id + '/complete', {}, member.data.token);
    check('seller completes order', done.status === 200 && done.data.order.status === 'done', done.data);

    // 90/10 split: seller 900, owner commission 100.
    const dashSeller = await api('GET', '/api/dashboard', null, member.data.token);
    check('seller wallet is 900 (90%)', dashSeller.data.balance === 900, dashSeller.data);
    const dashOwner = await api('GET', '/api/dashboard', null, owner.data.token);
    check('owner wallet is 100 (10% commission)', dashOwner.data.balance === 100, dashOwner.data);

    // Instant withdrawal: seller takes 500, leaving 400.
    const wd = await api('POST', '/api/withdraw', { amount: 500, method: 'bKash', accountNumber: '01900000001' }, member.data.token);
    check('withdrawal instant + paid', wd.status === 200 && wd.data.balance === 400 && wd.data.withdrawal.status === 'paid', wd.data);
    const over = await api('POST', '/api/withdraw', { amount: 9999, method: 'bKash', accountNumber: '01900000001' }, member.data.token);
    check('over-balance withdrawal blocked', over.status === 400);

    // Admin panel: owner sees it, member is blocked.
    const admin = await api('GET', '/api/admin/overview', null, owner.data.token);
    check('owner sees admin overview', admin.status === 200 && admin.data.totals.members === 2 && admin.data.totals.commission === 100, admin.data && admin.data.totals);
    const adminDenied = await api('GET', '/api/admin/overview', null, member.data.token);
    check('member blocked from admin', adminDenied.status === 403);

    // Overview now shows real counts.
    const ov1 = await api('GET', '/api/overview');
    check('overview counts after activity', ov1.data.members === 2 && ov1.data.orders === 1 && ov1.data.completedSales === 1000, ov1.data);
  } finally {
    server.kill();
    if (failures > 0) console.log('--- server log ---\n' + serverLog);
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }

  console.log(failures === 0 ? 'ALL SMOKE TESTS PASSED' : failures + ' SMOKE TEST(S) FAILED');
  process.exit(failures === 0 ? 0 : 1);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
