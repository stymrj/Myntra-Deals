// Temporary: shows what Myntra answers from a GitHub runner. Publishes nothing.
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';
const p = require('./bot/platform');
async function get(name, url, headers = {}) {
  const t = Date.now();
  try {
    const r = await fetch(url, { headers: { accept: 'application/json', 'user-agent': UA, referer: 'https://www.myntra.com/', ...headers }, signal: AbortSignal.timeout(15000) });
    const text = await r.text(); let j = null; try { j = JSON.parse(text); } catch (e) { /* not JSON */ }
    console.log(`\n## ${name}: HTTP ${r.status} ${r.headers.get('content-type')} server=${r.headers.get('server')} ${text.length}b ${Date.now() - t}ms set-cookie=${(r.headers.getSetCookie() || []).map(c => c.split('=')[0])}`);
    if (j) { console.log(`keys=${Object.keys(j)} products=${j.products ? j.products.length : '-'} total=${j.totalCount} next=${j.hasNextPage}`); console.log(JSON.stringify((j.products && j.products[0]) || j).slice(0, 900)); }
    else console.log('title=' + ((text.match(/<title[^>]*>([^<]*)/) || [])[1] || '') + ' myx=' + text.includes('window.__myx') + ' redux=' + text.includes('__REDUX_STATE__') + '\n' + text.replace(/\s+/g, ' ').slice(0, 700));
  } catch (e) { console.log(`\n## ${name}: ${e.message} ${(e.cause && e.cause.code) || ''} ${Date.now() - t}ms`); }
}
(async () => {
  await get('gateway as the bot asks', 'https://www.myntra.com/gateway/v2/search/men-tshirts?rows=50&o=0&sort=discount');
  await get('gateway, one more category', 'https://www.myntra.com/gateway/v2/search/sarees?rows=50&o=0&sort=discount');
  await get('listing page', 'https://www.myntra.com/men-tshirts?sort=discount', { accept: 'text/html' });
  const ctx = { env: {}, fetch, sleep: ms => new Promise(r => setTimeout(r, ms)) };
  const items = await p.fetchPage({ g: { name: 'Men' }, sub: ['men-tshirts', 'T'] }, 1, ctx).catch(e => e.message);
  console.log('\nbot fetchPage:', Array.isArray(items) ? items.length + ' items ' + JSON.stringify(items[0] || null) : items);
})();
