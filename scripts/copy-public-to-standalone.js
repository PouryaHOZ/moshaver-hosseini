// scripts/copy-public-to-standalone.js
// After `next build`, copies the public/ folder into .next/standalone/ so that
// static files (llms.txt, robots.txt, favicon, etc.) are served correctly when
// using `output: 'standalone'` mode.
//
// Next.js standalone mode does NOT automatically include the public/ folder —
// it must be copied manually. This script automates that step so it works
// on any hosting provider (Chabokan, Vercel, Netlify, Docker, etc.).

const fs = require('fs');
const path = require('path');

const source = path.join(process.cwd(), 'public');
const dest = path.join(process.cwd(), '.next', 'standalone', 'public');

if (!fs.existsSync(source)) {
  console.log('[postbuild] No public/ folder found, skipping.');
  process.exit(0);
}

if (!fs.existsSync(path.join(process.cwd(), '.next', 'standalone'))) {
  console.log('[postbuild] No .next/standalone/ found (output:standalone not enabled?), skipping.');
  process.exit(0);
}

// Recursive copy
function copyDir(src, dest) {
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }
  const entries = fs.readdirSync(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

try {
  copyDir(source, dest);
  const fileCount = fs.readdirSync(dest).length;
  console.log(`[postbuild] ✓ Copied public/ to .next/standalone/public/ (${fileCount} top-level entries)`);
  console.log('[postbuild] ✓ llms.txt, robots.txt, favicon, etc. are now available in standalone output');
} catch (err) {
  console.error('[postbuild] ✗ Failed to copy public/:', err.message);
  process.exit(1);
}
