const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');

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

async function checkCdp() {
  try {
    const res = await fetch('http://127.0.0.1:9222/json/version', { signal: AbortSignal.timeout(3000) });
    if (res.ok) {
      const data = await res.json();
      return !!data.webSocketDebuggerUrl;
    }
  } catch {}
  return false;
}

async function ensureChrome() {
  const isUp = await checkCdp();
  if (isUp) {
    console.log('✓ Chrome CDP já está ativo e pronto.');
    return null;
  }

  console.log('Iniciando Google Chrome com CDP na porta 9222...');
  const chromeExe = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
  const profileDir = path.join(process.env.LOCALAPPDATA || 'C:\\Users\\Eduardo\\AppData\\Local', 'Antigravity-CDP-Profile');

  const chromeProc = spawn(chromeExe, [
    '--remote-debugging-address=127.0.0.1',
    '--remote-debugging-port=9222',
    `--user-data-dir=${profileDir}`,
    '--no-first-run',
    '--no-default-browser-check',
    'about:blank'
  ], { detached: true, stdio: 'ignore' });

  // Aguardar 3 segundos conforme regra
  await new Promise(r => setTimeout(r, 3000));

  const ready = await checkCdp();
  if (!ready) {
    throw new Error('Falha ao inicializar Chrome CDP na porta 9222.');
  }
  console.log('✓ Chrome CDP conectado com sucesso.');
  return chromeProc;
}

const server = http.createServer((req, res) => {
  let reqPath = decodeURIComponent(req.url.split('?')[0]);
  if (reqPath.endsWith('/')) reqPath += 'index.html';

  let filePath = path.join(distClient, reqPath);
  if (!fs.existsSync(filePath)) {
    filePath = path.join(publicDir, reqPath);
  }

  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': mimeTypes[ext] || 'application/octet-stream' });
    fs.createReadStream(filePath).pipe(res);
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not found: ' + reqPath);
  }
});

const cliArgs = process.argv.slice(2);
const getArg = (key, fallback) => cliArgs.includes(key) ? cliArgs[cliArgs.indexOf(key) + 1] : fallback;
const targetSlug = getArg('--slug', 'luiz-fernando-matias-advocacia');

async function main() {
  await ensureChrome();

  server.listen(4321, '127.0.0.1', () => {
    console.log(`HTTP static server listening on http://127.0.0.1:4321/ for slug: ${targetSlug}`);

    const args = [
      'scripts/capture-redesign.cjs',
      '--slug', targetSlug,
      '--cdp', 'http://127.0.0.1:9222',
      '--url', `http://127.0.0.1:4321/${targetSlug}/`
    ];

    const child = spawn(process.execPath, args, { cwd: root, stdio: 'inherit' });

    child.on('close', code => {
      console.log(`Capture process exited with code ${code}`);
      server.close(() => {
        process.exit(code);
      });
    });
  });
}

main().catch(err => {
  console.error('Erro:', err);
  process.exit(1);
});
