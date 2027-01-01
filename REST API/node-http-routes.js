// Pure Node.js HTTP routes for GET, POST, PUT, DELETE
import http from 'http';

const PORT = 8080;
let nextId = 3;
let users = [
  { id: 1, name: 'Rudra', email: 'rudra@example.com' },
  { id: 2, name: 'Ravi', email: 'ravi@example.com' },
];

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(payload));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
    });
    req.on('end', () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  const { method, url } = req;

  if (method === 'GET' && url === '/users') {
    return sendJson(res, 200, users);
  }

  sendJson(res, 404, { message: 'Route not found' });
});

server.listen(PORT, () => {
  console.log(`Node HTTP CRUD server running on http://localhost:${PORT}`);
});