const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

// Copy all root HTML pages plus shared styles.css and script.js
const entries = fs.readdirSync(ROOT, { withFileTypes: true });
let htmlCount = 0;

for (const entry of entries) {
  if (!entry.isFile()) continue;
  const name = entry.name;
  if (name.endsWith('.html') || name === 'styles.css' || name === 'script.js' || name === 'robots.txt') {
    fs.copyFileSync(path.join(ROOT, name), path.join(DIST, name));
    if (name.endsWith('.html')) htmlCount += 1;
  }
}

// Copy entire assets/ directory (CSS + images)
const assetsSrc = path.join(ROOT, 'assets');
const assetsDest = path.join(DIST, 'assets');
if (fs.existsSync(assetsSrc)) {
  fs.cpSync(assetsSrc, assetsDest, { recursive: true });
}

console.log(`Built static site into dist/ (${htmlCount} HTML pages, styles.css, script.js, assets/)`);
