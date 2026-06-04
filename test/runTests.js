const base = 'http://localhost:3000/api/students';

async function req(method, url, body) {
  const options = { method, headers: { 'Content-Type': 'application/json' } };
  if (body) options.body = JSON.stringify(body);
  const res = await fetch(url, options);
  const text = await res.text();
  let data;
  try { data = JSON.parse(text); } catch { data = text; }
  return { status: res.status, data };
}

async function run() {
  console.log('--- GET /api/students ---');
  console.log(await req('GET', base));

  console.log('--- POST /api/students ---');
  console.log(await req('POST', base, { name: 'Test Student', email: 'test@example.com' }));

  console.log('--- GET (after POST) ---');
  console.log(await req('GET', base));

  console.log('--- PUT /api/students/1001 ---');
  console.log(await req('PUT', base + '/1001', { name: 'Updated Name', email: 'updated@example.com' }));

  console.log('--- GET (after PUT) ---');
  console.log(await req('GET', base));

  console.log('--- DELETE /api/students/1002 ---');
  console.log(await req('DELETE', base + '/1002'));

  console.log('--- GET (after DELETE) ---');
  console.log(await req('GET', base));
}

run().catch(err => { console.error('Test script error:', err); process.exit(1); });
