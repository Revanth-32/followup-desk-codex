const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const tasks = require('./lib/tasks');

const assets = {
  '/': ['index.html', 'text/html; charset=utf-8'],
  '/app.js': ['app.js', 'text/javascript; charset=utf-8'],
  '/style.css': ['style.css', 'text/css; charset=utf-8']
};

function createApp({ dataFile = path.join(__dirname, 'data', 'tasks.json') } = {}) {
  function read() {
    if (!fs.existsSync(dataFile)) return [];
    const data = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
    if (!Array.isArray(data)) throw new Error('Invalid data file.');
    return data;
  }
  function save(data) {
    fs.mkdirSync(path.dirname(dataFile), { recursive: true });
    fs.writeFileSync(dataFile + '.tmp', JSON.stringify(data, null, 2));
    fs.renameSync(dataFile + '.tmp', dataFile);
  }
  function json(res, status, body) {
    res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(JSON.stringify(body));
  }
  return http.createServer(async (req, res) => {
    try {
      const url = new URL(req.url, 'http://localhost');
      if (req.method === 'GET' && assets[url.pathname]) {
        const [file, type] = assets[url.pathname];
        res.writeHead(200, { 'Content-Type': type });
        fs.createReadStream(path.join(__dirname, 'public', file)).pipe(res);
        return;
      }
      if (url.pathname === '/api/tasks' && req.method === 'GET') return json(res, 200, read());
      const match = /^\/api\/tasks\/([^/]+)$/.exec(url.pathname);
      if ((url.pathname === '/api/tasks' && req.method === 'POST') ||
          (match && req.method === 'PATCH')) {
        let body = '';
        for await (const chunk of req) {
          body += chunk;
          if (body.length > 12000) return json(res, 413, { error: 'Request too large.' });
        }
        let input;
        try { input = JSON.parse(body); } catch { return json(res, 400, { error: 'Invalid JSON.' }); }
        if (!input || typeof input !== 'object' || Array.isArray(input)) return json(res, 400, { error: 'Invalid task.' });
        const data = read();
        let task;
        if (match) {
          const index = data.findIndex(item => item.id === match[1]);
          if (index < 0) return json(res, 404, { error: 'Task not found.' });
          try { task = tasks.updateTask(data[index], input); } catch (error) { return json(res, 400, { error: error.message }); }
          data[index] = task;
        } else {
          try { task = tasks.createTask(input); } catch (error) { return json(res, 400, { error: error.message }); }
          data.push(task);
        }
        save(data);
        return json(res, match ? 200 : 201, task);
      }
      return json(res, 404, { error: 'Not found.' });
    } catch (error) {
      console.error(error.message);
      if (!res.headersSent) json(res, 500, { error: 'Could not read or save tasks.' });
      else res.end();
    }
  });
}

if (require.main === module) {
  const port = Number(process.env.PORT || 3000);
  createApp().listen(port, '127.0.0.1', () => console.log(`FollowUp Desk: http://127.0.0.1:${port}`));
}
module.exports = { createApp };
