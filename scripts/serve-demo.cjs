const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const distClient = path.join(root, 'dist', 'client');
const publicDir = path.join(root, 'public');

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.json': 'application/json'
};

const server = http.createServer((req, res) => {
  let reqPath = decodeURIComponent(req.url.split('?')[0]);
  if (reqPath === '/' || reqPath === '') {
    reqPath = '/caputo-bastos-advogados/index.html';
  } else if (reqPath.endsWith('/')) {
    reqPath += 'index.html';
  }

  let filePath = path.join(distClient, reqPath);
  if (!fs.existsSync(filePath)) {
    filePath = path.join(publicDir, reqPath);
  }

  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': mimeTypes[ext] || 'application/octet-stream',
      'Cache-Control': 'no-cache'
    });
    fs.createReadStream(filePath).pipe(res);
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Página não encontrada: ' + reqPath);
  }
});

server.listen(4321, '127.0.0.1', () => {
  console.log('Demo server rodando em http://127.0.0.1:4321/caputo-bastos-advogados/');
});
