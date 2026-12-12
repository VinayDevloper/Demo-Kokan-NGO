const express = require('express');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const BLOCKED_PATHS = new Set([
  '/server.js',
  '/package.json',
  '/package-lock.json',
  '/metadata.json',
  '/vercel.json',
  '/bun.lock',
]);

app.use((req, res, next) => {
  const reqPath = req.path.toLowerCase();
  if (
    BLOCKED_PATHS.has(reqPath) ||
    reqPath.startsWith('/node_modules') ||
    reqPath.startsWith('/scripts') ||
    reqPath.startsWith('/dist') ||
    reqPath.split('/').some((seg) => seg.startsWith('.'))
  ) {
    return res.status(404).send('Not Found');
  }
  next();
});

app.use(
  express.static(__dirname, {
    extensions: ['html'],
    index: 'index.html',
  })
);

app.get('/', (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

if (!process.env.VERCEL) {
  app.listen(PORT, HOST, () => {
    console.log(`Static server listening on http://${HOST}:${PORT}`);
  });
}

module.exports = app;
