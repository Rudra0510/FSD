// Basic HTTP server using Node.js http module
import http from 'http';

const PORT = process.env.PORT || 8000;

const server = http.createServer((req, res) => {
  console.log(`${req.method} ${req.url}`);
  res.writeHead(200, {
    'Content-Type': 'text/plain',
    'X-Powered-By': 'Node.js',
    'Cache-Control': 'no-cache',
  });
  res.end('Hello World');
});

server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});