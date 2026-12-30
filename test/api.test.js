const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { createApp } = require('../server');

test('API persists tasks, validates input and supports completion', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'followup-test-'));
  const dataFile = path.join(dir, 'tasks.json');
  const server = createApp({ dataFile });
  try {
    await new Promise((resolve, reject) => server.once('error', reject).listen(0, '127.0.0.1', resolve));
    const base = 'http://127.0.0.1:' + server.address().port;
    const send = (url, method, body) => fetch(base + url, {
      method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body)
    });
    assert.equal((await fetch(base)).status, 200);
    assert.deepEqual(await (await fetch(base + '/api/tasks')).json(), []);
    assert.equal((await send('/api/tasks', 'POST', { title: '' })).status, 400);
    const created = await send('/api/tasks', 'POST', { title: 'Call back', due: '2026-03-15' });
    assert.equal(created.status, 201);
    const task = await created.json();
    const updated = await send('/api/tasks/' + task.id, 'PATCH', { status: 'done' });
    assert.equal((await updated.json()).status, 'done');
    assert.equal(JSON.parse(fs.readFileSync(dataFile, 'utf8'))[0].status, 'done');
    assert.equal((await send('/api/tasks/missing', 'PATCH', { status: 'done' })).status, 404);
  } finally {
    if (server.listening) await new Promise(resolve => server.close(resolve));
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
