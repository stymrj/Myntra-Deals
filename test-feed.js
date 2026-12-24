// Regression test: the daily feed must never publish an empty list as a success.
// Myntra answers GitHub's servers with HTTP 200 and a fake "Site Maintenance" page,
// which used to count as "no products". Run: node test-feed.js
const { run } = require('./bot/core');
const platform = require('./bot/platform');
let fail = 0;
const check = (name, ok) => { console.log((ok ? 'ok   ' : 'FAIL ') + name); if (!ok) fail = 1; };

const answer = (status, type, body) => async () => new Response(body, { status, headers: { 'content-type': type } });
const JSON_TYPE = 'application/json';
async function scan(fetch) {
  const out = [], err = [], { log, error } = console, wait = global.setTimeout;
  let calls = 0;
  console.log = m => out.push(String(m)); console.error = m => err.push(String(m));
  global.setTimeout = f => wait(f, 0); // skip the polite pauses
  try { return { code: await run({ ...platform, workers: 1, fetch: (...a) => { calls++; return fetch(...a); } }, ['--json']), out, err: err.join(' '), calls }; }
  finally { console.log = log; console.error = error; global.setTimeout = wait; }
}

(async () => {
  let r = await scan(answer(200, 'text/html', '<title>Site Maintenance</title><h1>Oops! Something went wrong</h1>'));
  check('maintenance page: fails, publishes nothing', r.code === 1 && !r.out.some(l => l.includes('"deals"')));
  check('maintenance page: says why, after one request', /Site Maintenance/.test(r.err) && r.calls === 1);

  r = await scan(answer(500, 'text/html', 'x'));
  check('server errors: fails with the number of failed aisles', r.code === 1 && /25 of 25 aisles failed/.test(r.err));

  r = await scan(answer(200, JSON_TYPE, '{"products":[]}'));
  check('no products anywhere: fails', r.code === 1 && /No products received/.test(r.err));

  const products = [{ productId: 1, productName: 'Acme Tee', price: 200, mrp: 1000 }];
  r = await scan(answer(200, JSON_TYPE, JSON.stringify({ products })));
  let feed = JSON.parse(r.out[r.out.length - 1]);
  check('products: deals are the last line', r.code === 0 && feed.deals.length === 1 && feed.deals[0].disc === 80);

  r = await scan(answer(200, 'text/html', '<script>window.__myx = ' + JSON.stringify({ searchData: { results: { products } } }) + '</script>'));
  feed = JSON.parse(r.out[r.out.length - 1]);
  check('a real listing page is still read', r.code === 0 && feed.deals.length === 1);
  process.exit(fail);
})();
