const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const WWW = path.join(ROOT, 'www');

function copyRecursive(src, dest) {
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      copyRecursive(path.join(src, entry), path.join(dest, entry));
    }
  } else {
    fs.copyFileSync(src, dest);
  }
}

function loadLocalEnv() {
  const envPath = path.join(ROOT, '.env');
  const out = {};
  if (!fs.existsSync(envPath)) return out;
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    out[trimmed.slice(0, eq).trim()] = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, '');
  }
  return out;
}

fs.rmSync(WWW, { recursive: true, force: true });
fs.mkdirSync(WWW, { recursive: true });

for (const item of ['index.html', 'manifest.json', 'sw.js', 'assets', 'css', 'js']) {
  const src = path.join(ROOT, item);
  if (fs.existsSync(src)) {
    copyRecursive(src, path.join(WWW, item));
  }
}

// Yalnızca yerel APK derlemesi (gitignored www/) için çalışma zamanı yapılandırması enjekte et
const env = loadLocalEnv();
if (env.GEMINI_API_KEY) {
  const runtimeJs = `window.__SAMIRA_RUNTIME_KEY = ${JSON.stringify(env.GEMINI_API_KEY)};\nwindow.__SAMIRA_RUNTIME_MODEL = ${JSON.stringify(env.GEMINI_MODEL || 'gemini-3.5-flash-lite')};\n`;
  fs.writeFileSync(path.join(WWW, 'js', 'runtime-env.js'), runtimeJs, 'utf8');

  const wwwIndexPath = path.join(WWW, 'index.html');
  let html = fs.readFileSync(wwwIndexPath, 'utf8');
  html = html.replace(
    /<script src="js\/agent\.js[^"]*"><\/script>/,
    '<script src="js/runtime-env.js"></script>\n  $&'
  );
  fs.writeFileSync(wwwIndexPath, html, 'utf8');
  console.log('APK runtime-env.js enjekte edildi (www/ .gitignore icindedir).');
}

console.log('Capacitor www/ hazir:', WWW);
