import assert from 'node:assert/strict';
const base = process.env.NEXT_APP_URL || 'http://127.0.0.1:3000';
const api = process.env.COURSE_API_URL || 'http://127.0.0.1:3001';
const secret = process.env.REVALIDATION_SECRET;
assert.ok(secret, 'Set REVALIDATION_SECRET in this terminal');
async function request(url, options) {
  const response = await fetch(url, options);
  assert.ok(response.ok, `${url}: ${response.status}`);
  return response;
}
const invalidate = () => request(`${base}/api/revalidate/`, {
  method: 'POST', headers: {authorization: `Bearer ${secret}`},
});
const page = async (path = '/catalog/') => (await request(base + path)).text();
const original = await (await request(`${api}/courses/react`)).json();
const title = `React invalidation ${Date.now()}`;
try {
  await invalidate();
  assert.ok((await page()).includes(original.title));
  console.log(`До PATCH: ${original.title}`);
  await request(`${api}/courses/react`, {
    method: 'PATCH', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({title}),
  });
  await page('/about/');
  assert.equal((await fetch(`${base}/api/revalidate/`)).status, 405);
  assert.equal((await fetch(`${base}/api/revalidate/`, {method: 'POST'})).status, 401);
  const stale = await page();
  assert.ok(stale.includes(original.title));
  assert.ok(!stale.includes(title));
  console.log('После PATCH и GET /about/: старое название; GET invalidation: 405; POST без секрета: 401');
  await invalidate();
  assert.ok((await page()).includes(title));
  assert.ok((await page('/catalog/react/')).includes(title));
  console.log(`После POST invalidation: ${title} — каталог и карточка обновлены`);
} finally {
  await request(`${api}/courses/react`, {
    method: 'PATCH', headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({title: original.title}),
  });
  await invalidate();
  console.log('Исходное название восстановлено');
}
