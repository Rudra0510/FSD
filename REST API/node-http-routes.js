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

  try {
    if (method === 'GET' && url === '/users') {
      return sendJson(res, 200, users);
    }

    if (method === 'POST' && url === '/users') {
      const body = await readBody(req);
      if (!body.name || !body.email) {
        return sendJson(res, 400, { message: 'Name and email are required' });
      }
      const user = { id: nextId++, name: body.name, email: body.email };
      users.push(user);
      return sendJson(res, 201, user);
    }

    const match = url.match(/^\/users\/(\d+)$/);
    if (method === 'PUT' && match) {
      const id = Number(match[1]);
      const user = users.find((u) => u.id === id);
      if (!user) {
        return sendJson(res, 404, { message: 'User not found' });
      }
      const body = await readBody(req);
      user.name = body.name ?? user.name;
      user.email = body.email ?? user.email;
      return sendJson(res, 200, { message: 'User updated', user });
    }

    if (method === 'DELETE' && match) {
      const id = Number(match[1]);
      const index = users.findIndex((u) => u.id === id);
      if (index === -1) {
        return sendJson(res, 404, { message: 'User not found' });
      }
      users.splice(index, 1);
      return sendJson(res, 200, { message: 'User deleted' });
    }

    sendJson(res, 404, { message: 'Route not found' });
  } catch {
    sendJson(res, 400, { message: 'Invalid JSON body' });
  }
});

server.listen(PORT, () => {
  console.log(`Node HTTP CRUD server running on http://localhost:${PORT}`);
});