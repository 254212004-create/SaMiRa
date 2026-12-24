# SaMiRa — Tüm Kodlar ve Sıfırdan Başlayanlar İçin Açıklama Rehberi

> Bu rehber, **SaMiRa (BLG206 Bitirme Projesi-I)** kapsamında yazılan **bütün kaynak kodları** ve her bir dosyanın **hiç yazılım bilmeyen birine anlatır gibi** sade açıklamasını içerir.
> *(Güvenlik nedeniyle `.env` dosyasındaki gizli API anahtarı bu rehbere bilinçli olarak dahil edilmemiştir.)*

## İçindekiler
1. **GitHub Gizlilik Kalkanı (.gitignore)** — `.gitignore`
2. **Gizli Ayarlar Şablonu (.env.example)** — `.env.example`
3. **Uygulama Kimlik Kartı (manifest.json)** — `manifest.json`
4. **Uygulama Bekçisi (sw.js — Service Worker)** — `sw.js`
5. **Uygulama Logosu (assets/icon.svg)** — `assets/icon.svg`
6. **Normal Başlatma Kısayolu (SaMiRa-Baslat.bat)** — `SaMiRa-Baslat.bat`
7. **Masaüstü Uygulama Başlatıcısı (SaMiRa-PC-Uygulama.bat)** — `SaMiRa-PC-Uygulama.bat`
8. **Telefon (Aynı Wi-Fi) Başlatıcısı (SaMiRa-Mobil-Baslat.bat)** — `SaMiRa-Mobil-Baslat.bat`
9. **Sunucu, Güvenlik Duvarı & Ses Motoru (server.js)** — `server.js`
10. **Uygulamanın İskeleti (index.html)** — `index.html`
11. **Ana Görünüm & Animasyonlar (css/style.css)** — `css/style.css`
12. **Özel Modül & Oyun Temaları (css/enhancements.css)** — `css/enhancements.css`
13. **Ön Yüz Ayar Dosyası (js/config.js)** — `js/config.js`
14. **Merkezi Hafıza & Kayıt Defteri (js/store.js)** — `js/store.js`
15. **Canlı Neon SaMiRa Halkası (js/orb.js)** — `js/orb.js`
16. **Kulak ve Ağız Katmanı (js/voice.js)** — `js/voice.js`
17. **Hızlı Sesli Komut & Tarih Beyni (js/commands.js)** — `js/commands.js`
18. **Yapay Zeka Yöneticisi (js/agent.js)** — `js/agent.js`
19. **Notlarım Modülü (js/notes.js)** — `js/notes.js`
20. **Hayat Koçum & Günlük Ajanda (js/coach.js)** — `js/coach.js`
21. **Pembe Regl Takvimi Modülü (js/period.js)** — `js/period.js`
22. **20 Soruluk Alter Ego Testi (js/alterego_quiz.js)** — `js/alterego_quiz.js`
23. **22 Büyük Arkana 3D Tarot (js/tarot.js)** — `js/tarot.js`
24. **Burçlar, Uyum & Mizah Modülü (js/horoscope.js)** — `js/horoscope.js`
25. **6 Ayrı Sayfalı Oyun Merkezi (js/games.js)** — `js/games.js`
26. **Zaman Kapsülü — Geleceğe Mektup (js/capsule.js)** — `js/capsule.js`
27. **Rüya Günlüğü & Sembol Avcısı (js/dreams.js)** — `js/dreams.js`
28. **Neon Karar Çarkı (js/wheel.js)** — `js/wheel.js`
29. **Kişisel Manifesto & Vizyon Panosu (js/vision.js)** — `js/vision.js`
30. **Bildirim Merkezi & Ana Sayfa Hapları (js/notifications.js)** — `js/notifications.js`
31. **Modül Orkestratörü & Grafikler (js/modules.js)** — `js/modules.js`
32. **Uygulamanın Ana Başlatıcısı (js/app.js)** — `js/app.js`

---

## 1. GitHub Gizlilik Kalkanı (.gitignore)
- **Dosya Yolu:** `.gitignore` (7 satır)
- **Günlük Hayat Benzetmesi:** Evinden çıkarken çöpe atılmaması gereken özel defterleri bir kenara ayırmak gibidir.
- **Neden Yaptık?** Projeyi GitHub’a yüklerken gizli API anahtarımızın (.env), geçici ayarların (.vs/) ve büyük ses dosyalarının (tts/, node_modules/) internete yanlışlıkla gitmesini engeller.
- **Nasıl Çalışır?** İçine yazılan her klasör veya dosya adı, Git tarafından tamamen görmezden gelinir.

```gitignore
.env
js/config.local.js
node_modules/
tts/
usage.json
.vs/

```

---

## 2. Gizli Ayarlar Şablonu (.env.example)
- **Dosya Yolu:** `.env.example` (8 satır)
- **Günlük Hayat Benzetmesi:** Boş bir kimlik formu şablonu gibidir; asıl bilgiler başka yerde (.env) durur.
- **Neden Yaptık?** Projeyi inceleyen birine veya hocaya hangi ayarların gerektiğini göstermek için kullanılır, ama içinde gerçek şifre/anahtar yoktur.
- **Nasıl Çalışır?** Kullanıcı bu dosyayı .env adıyla kopyalayıp kendi GEMINI_API_KEY değerini yazar.

```ini
# Bu dosyayı ".env" olarak kopyalayıp kendi anahtarını yazabilirsin.
# (.env dosyası .gitignore içinde olduğu için GitHub'a yüklenmez.)
GEMINI_API_KEY=
GEMINI_MODEL=gemini-3.5-flash-lite
MAX_OUTPUT_TOKENS=260
# İsteğe bağlı: Çevrimdışı yerel LLM için (Ollama kuruluysa örn: qwen2.5:3b)
OLLAMA_MODEL=

```

---

## 3. Uygulama Kimlik Kartı (manifest.json)
- **Dosya Yolu:** `manifest.json` (19 satır)
- **Günlük Hayat Benzetmesi:** Telefonun ana ekranındaki uygulama simgesinin kimlik belgesidir.
- **Neden Yaptık?** SaMiRa’nın hem bilgisayarda hem telefonda gerçek bir uygulama gibi yüklenebilmesini (PWA) sağlar.
- **Nasıl Çalışır?** Uygulamanın adını (SaMiRa), kısa adını, başlangıç sayfasını (/), tema rengini (#ff1e56) ve ikon dosyasını (/assets/icon.svg) tanımlar.

```json
{
  "name": "SaMiRa — Kişisel AI Asistanım",
  "short_name": "SaMiRa",
  "description": "Sesli komut, notlar, ajanda, regl takvimi, alter ego, tarot ve burçlar tek uygulamada.",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#050508",
  "theme_color": "#ff1e56",
  "lang": "tr",
  "icons": [
    {
      "src": "/assets/icon.svg",
      "sizes": "any",
      "type": "image/svg+xml",
      "purpose": "any maskable"
    }
  ]
}

```

---

## 4. Uygulama Bekçisi (sw.js — Service Worker)
- **Dosya Yolu:** `sw.js` (15 satır)
- **Günlük Hayat Benzetmesi:** Tarayıcı ile internet arasında duran küçük bir karşılama görevlisidir.
- **Neden Yaptık?** Tarayıcının SaMiRa’yı “Uygulama Olarak Yükle” şeklinde tanıması için gereklidir.
- **Nasıl Çalışır?** Her zaman en güncel kodu (network-first) getirir; eski kodların hafızada takılı kalmasını önler.

```javascript
// SaMiRa Minimal Service Worker (PWA Kurulum Desteği)
// API isteklerini ve güncel HTML/JS dosyalarını önbelleğe kitlemez (network-first).
self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(fetch(event.request));
});

```

---

## 5. Uygulama Logosu (assets/icon.svg)
- **Dosya Yolu:** `assets/icon.svg` (13 satır)
- **Günlük Hayat Benzetmesi:** SaMiRa’nın rozeti / masaüstü simgesidir.
- **Neden Yaptık?** SVG formatı çizgi/matematik tabanlı olduğu için ne kadar büyütürsen büyüt bulanıklaşmaz.
- **Nasıl Çalışır?** Siyah arka plan üzerine kırmızı-mor geçişli iki halka ve ortasında SaMiRa yazısı çizer.

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256">
  <defs>
    <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ff1e56" />
      <stop offset="100%" stop-color="#8a2be2" />
    </linearGradient>
  </defs>
  <rect width="256" height="256" rx="56" fill="#050508" />
  <circle cx="128" cy="128" r="84" fill="none" stroke="url(#g)" stroke-width="10" />
  <circle cx="128" cy="128" r="68" fill="none" stroke="url(#g)" stroke-width="4" opacity="0.7" />
  <text x="128" y="138" text-anchor="middle" fill="#ffffff" font-family="Arial, sans-serif" font-size="34" font-weight="700" letter-spacing="2">SaMiRa</text>
</svg>

```

---

## 6. Normal Başlatma Kısayolu (SaMiRa-Baslat.bat)
- **Dosya Yolu:** `SaMiRa-Baslat.bat` (7 satır)
- **Günlük Hayat Benzetmesi:** Arabanın kontak anahtarı gibidir; tek çift tıkla her şeyi çalıştırır.
- **Neden Yaptık?** Her seferinde siyah ekrana uzun komut yazmadan SaMiRa’yı açmanı sağlar.
- **Nasıl Çalışır?** Klasöre geçip node server.js --open komutunu çalıştırır ve tarayıcıyı açar.

```bat
@echo off
title SaMiRa Kisisel AI Asistan
cd /d "%~dp0"
echo SaMiRa v1.0 baslatiliyor... (Dogal Turkce kadin sesi EmelNeural aktif)
node server.js --open
pause

```

---

## 7. Masaüstü Uygulama Başlatıcısı (SaMiRa-PC-Uygulama.bat)
- **Dosya Yolu:** `SaMiRa-PC-Uygulama.bat` (14 satır)
- **Günlük Hayat Benzetmesi:** Tarayıcıyı pencere çerçevesiz gerçek bir masaüstü programına çevirir.
- **Neden Yaptık?** SaMiRa’yı sekmeler ve adres çubuğu olmadan tam ekran uygulama gibi açar.
- **Nasıl Çalışır?** Arka planda sunucuyu başlatır, 2 saniye bekler ve Edge/Chrome’u --app=http://localhost:3000 modunda açar.

```bat
@echo off
title SaMiRa PC Uygulamasi
cd /d "%~dp0"
echo SaMiRa masaustu uygulamasi baslatiliyor...
start "SaMiRa Server" /min node server.js
timeout /t 2 /nobreak >nul
if exist "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" (
  start "" "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --app=http://localhost:3000
) else if exist "C:\Program Files\Google\Chrome\Application\chrome.exe" (
  start "" "C:\Program Files\Google\Chrome\Application\chrome.exe" --app=http://localhost:3000
) else (
  start "" http://localhost:3000
)

```

---

## 8. Telefon (Aynı Wi-Fi) Başlatıcısı (SaMiRa-Mobil-Baslat.bat)
- **Dosya Yolu:** `SaMiRa-Mobil-Baslat.bat` (10 satır)
- **Günlük Hayat Benzetmesi:** Evdeki Wi-Fi ağı içinde SaMiRa’yı telefonun görebileceği bir köprüye bağlar.
- **Neden Yaptık?** Aynı Wi-Fi’daki telefonundan SaMiRa’ya bağlanıp “Ana Ekrana Ekle” diyebilmeni sağlar.
- **Nasıl Çalışır?** Sunucuyu --lan parametresiyle başlatır ve ekrana 192.168.x.x:3000 adresini yazar.

```bat
@echo off
title SaMiRa Mobil + PC Sunucu (Ayni Wi-Fi)
cd /d "%~dp0"
echo SaMiRa mobil ag modunda baslatiliyor...
echo Asagidaki http://192.168.x.x:3000 adresini telefonundaki tarayiciya yazabilirsin.
echo (Telefon ve bilgisayar ayni Wi-Fi aginda olmalidir.)
echo.
node server.js --lan --open
pause

```

---

## 9. Sunucu, Güvenlik Duvarı & Ses Motoru (server.js)
- **Dosya Yolu:** `server.js` (495 satır)
- **Günlük Hayat Benzetmesi:** Bir restoranın mutfağı ve güvenlik görevlisi gibidir. Kullanıcı sadece ön yüzü (salonu) görür; gizli tarifler (.env) mutfakta kilitlidir.
- **Neden Yaptık?** 1) API anahtarını tarayıcıdan gizlemek, 2) Yalnızca bu bilgisayardan (veya --lan modunda ev ağından) erişime izin vermek, 3) Hassas dosyaları (.env, server.js, node_modules) korumak, 4) Ücretsiz EmelNeural kadın sesini (çevrimdışıysa İlkiz yedeğini) üretmek, 5) Aynı soru ve sesleri önbellekte (cache) tutup hızlandırmak.
- **Nasıl Çalışır?** Node.js HTTP sunucusu 3 özel kapı sunar: /api/status (durum bilgisi), /api/chat (güvenli Gemini/Ollama sohbet aracısı) ve /api/tts (ses üretimi). Diğer isteklerde güvenli dosya kontrolü yapıp HTML/CSS/JS dosyalarını yollar.

```javascript
/**
 * SaMiRa Yerel Sunucu & Güvenli AI Proxy (v1.0)
 * - API anahtarı YALNIZCA backend (.env) içinde tutulur; tarayıcıya asla gönderilmez.
 * - Yalnızca 127.0.0.1 üzerinden gelen yerel isteklere izin verir ve hassas dosyaları (.env vb.) engeller.
 * - Aynı sohbet sorguları ve tekrarlayan seslendirmeler için bellek içi önbellek (cache) kullanır.
 * - Uygulama içi yapay istek/token limiti kaldırılmıştır.
 */
const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');
const { spawn, exec } = require('child_process');

let MsEdgeTTS = null;
let OUTPUT_FORMAT = null;
try {
  ({ MsEdgeTTS, OUTPUT_FORMAT } = require('msedge-tts'));
} catch {
  // msedge-tts kurulu değilse yerel Piper yedeği kullanılır
}

const PORT = 3000;
const LAN_MODE = process.argv.includes('--lan');
const HOST = LAN_MODE ? '0.0.0.0' : '127.0.0.1';
const ROOT = __dirname;

function getLanAddresses() {
  const nets = os.networkInterfaces();
  const ips = [];
  for (const name of Object.keys(nets)) {
    for (const net of nets[name] || []) {
      if (net.family === 'IPv4' && !net.internal) {
        ips.push(net.address);
      }
    }
  }
  return ips;
}

function isPrivateIpv4(hostName) {
  return /^(10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|172\.(1[6-9]|2\d|3[0-1])\.\d+\.\d+)$/.test(hostName);
}

// Aynı sohbet sorguları ve tekrar eden seslendirmeler için sunucu içi önbellek
const CHAT_CACHE = new Map();
const CHAT_CACHE_TTL_MS = 30 * 60 * 1000;
const CHAT_CACHE_MAX = 80;

const TTS_CACHE = new Map();
const TTS_CACHE_MAX = 40;

async function synthesizeWithEdgeNeural(text, rate = '-8%', pitch = '-4Hz') {
  if (!MsEdgeTTS || !OUTPUT_FORMAT) {
    throw new Error('msedge-tts yuklu degil');
  }
  const tts = new MsEdgeTTS();
  try {
    await tts.setMetadata('tr-TR-EmelNeural', OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
    const { audioStream } = tts.toStream(String(text || ''), { rate, pitch });
    const chunks = [];
    audioStream.on('data', (chunk) => chunks.push(chunk));
    await new Promise((resolve, reject) => {
      audioStream.on('end', resolve);
      audioStream.on('error', reject);
    });
    const buf = Buffer.concat(chunks);
    if (!buf.length) throw new Error('Bos ses verisi dondu');
    return buf;
  } finally {
    try { tts.close(); } catch {}
  }
}

const BLOCKED_STATIC_NAMES = new Set(['.env', '.env.example', '.gitignore', 'usage.json', 'server.js', 'samira-baslat.bat', 'package.json', 'package-lock.json']);
const BLOCKED_STATIC_DIRS = new Set(['tts', 'node_modules', '.vs', '.git']);

function loadEnvFile() {
  const envPath = path.join(ROOT, '.env');
  const vars = {};
  if (!fs.existsSync(envPath)) return vars;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIndex = trimmed.indexOf('=');
    if (eqIndex === -1) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    const val = trimmed.slice(eqIndex + 1).trim().replace(/^["']|["']$/g, '');
    vars[key] = val;
  }
  return vars;
}

function getRuntimeConfig() {
  const env = loadEnvFile();
  return {
    geminiKey: env.GEMINI_API_KEY || process.env.GEMINI_API_KEY || '',
    geminiModel: env.GEMINI_MODEL || process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite',
    ollamaModel: env.OLLAMA_MODEL || process.env.OLLAMA_MODEL || '',
    maxOutputTokens: Math.min(512, Math.max(80, Number(env.MAX_OUTPUT_TOKENS || 260)))
  };
}

function getChatCache(key) {
  if (!key) return null;
  const hit = CHAT_CACHE.get(key);
  if (!hit) return null;
  if (Date.now() - hit.ts > CHAT_CACHE_TTL_MS) {
    CHAT_CACHE.delete(key);
    return null;
  }
  return hit.value;
}

function setChatCache(key, value) {
  if (!key || !value || !value.text) return;
  if (CHAT_CACHE.size >= CHAT_CACHE_MAX) {
    CHAT_CACHE.delete(CHAT_CACHE.keys().next().value);
  }
  CHAT_CACHE.set(key, { value, ts: Date.now() });
}

function getSecurityHeaders(extra = {}) {
  return {
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'no-referrer',
    'Content-Security-Policy': "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob:; media-src 'self' blob: data:; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none';",
    'Cache-Control': 'no-store',
    ...extra
  };
}

function getPiperPaths() {
  const ttsDir = path.join(ROOT, 'tts');
  const modelPath = path.join(ttsDir, 'ilkiz.onnx');
  const configPath = path.join(ttsDir, 'ilkiz.onnx.json');
  const exeCandidates = [
    path.join(ttsDir, 'piper', 'piper.exe'),
    path.join(ttsDir, 'piper.exe')
  ];
  const exePath = exeCandidates.find((p) => fs.existsSync(p));
  if (exePath && fs.existsSync(modelPath) && fs.existsSync(configPath)) {
    return { exePath, modelPath, configPath };
  }
  return null;
}

function synthesizeWithPiper(piper, text, speed = 0.92) {
  return new Promise((resolve, reject) => {
    const tmpWav = path.join(os.tmpdir(), `samira_${Date.now()}_${Math.random().toString(36).slice(2, 6)}.wav`);
    const safeSpeed = Math.max(0.65, Math.min(1.4, Number(speed) || 0.92));
    const lengthScale = (1 / safeSpeed).toFixed(3);

    const proc = spawn(
      piper.exePath,
      [
        '--model', piper.modelPath,
        '--config', piper.configPath,
        '--length_scale', lengthScale,
        '--sentence_silence', '0.25',
        '--output_file', tmpWav
      ],
      { cwd: path.dirname(piper.exePath), windowsHide: true }
    );

    let errOut = '';
    proc.stderr.on('data', (chunk) => { errOut += chunk.toString(); });
    proc.on('error', (err) => reject(err));
    proc.on('close', (code) => {
      if (code !== 0 || !fs.existsSync(tmpWav)) {
        return reject(new Error(errOut || `Piper hata kodu: ${code}`));
      }
      fs.readFile(tmpWav, (readErr, buf) => {
        fs.unlink(tmpWav, () => {});
        if (readErr) return reject(readErr);
        resolve(buf);
      });
    });

    proc.stdin.write(Buffer.from(String(text || ''), 'utf8'));
    proc.stdin.end();
  });
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml'
};

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    let aborted = false;
    req.on('data', (chunk) => {
      if (aborted) return;
      raw += chunk;
      if (raw.length > 512 * 1024) {
        aborted = true;
        reject(new Error('İstek boyutu çok büyük'));
        req.destroy();
      }
    });
    req.on('end', () => {
      if (aborted) return;
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch (e) {
        reject(e);
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, getSecurityHeaders({ 'Content-Type': 'application/json; charset=utf-8' }));
  res.end(JSON.stringify(payload));
}

function isLocalOriginAllowed(req) {
  const host = String(req.headers.host || '');
  const [hostName, port] = host.split(':');
  if (port && port !== String(PORT)) return false;

  const allowedHost =
    hostName === 'localhost' ||
    hostName === '127.0.0.1' ||
    (LAN_MODE && isPrivateIpv4(hostName));
  if (!allowedHost) return false;

  const origin = req.headers.origin;
  if (origin) {
    try {
      const u = new URL(origin);
      const originOk =
        u.protocol === 'http:' &&
        (u.port === '' || u.port === String(PORT)) &&
        (u.hostname === 'localhost' || u.hostname === '127.0.0.1' || (LAN_MODE && isPrivateIpv4(u.hostname)));
      if (!originOk) return false;
    } catch {
      return false;
    }
  }
  return true;
}

async function callOllama(cfg, systemText, contents) {
  const messages = [];
  if (systemText) messages.push({ role: 'system', content: systemText });
  for (const c of contents) {
    const text = (c.parts || []).map((p) => p.text || '').join(' ').trim();
    if (text) messages.push({ role: c.role === 'model' ? 'assistant' : 'user', content: text });
  }
  const res = await fetch('http://127.0.0.1:11434/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: cfg.ollamaModel, messages, stream: false })
  });
  if (!res.ok) throw new Error(`Ollama hatası (${res.status})`);
  const data = await res.json();
  return { text: data?.message?.content || '', toolCalls: [] };
}

async function callGemini(cfg, payload) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(cfg.geminiModel)}:generateContent`;
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': cfg.geminiKey
    },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  return { res, data };
}

const server = http.createServer(async (req, res) => {
  const reqPath = (req.url || '/').split('?')[0];

  if (reqPath.startsWith('/api/') && !isLocalOriginAllowed(req)) {
    return sendJson(res, 403, { error: 'Yetkisiz kaynak erişimi engellendi.' });
  }

  // 1) Sunucu ve ses durumu (anahtar asla dönülmez)
  if (req.method === 'GET' && reqPath === '/api/status') {
    const cfg = getRuntimeConfig();
    const piper = getPiperPaths();
    const edgeReady = Boolean(MsEdgeTTS && OUTPUT_FORMAT);
    return sendJson(res, 200, {
      serverActive: true,
      version: '1.2.0',
      localFemaleTtsReady: Boolean(edgeReady || piper),
      ollamaReady: Boolean(cfg.ollamaModel),
      aiReady: Boolean(cfg.ollamaModel || cfg.geminiKey),
      provider: cfg.ollamaModel ? 'ollama' : 'gemini',
      model: cfg.ollamaModel || cfg.geminiModel,
      ttsVoice: edgeReady ? 'tr-TR-EmelNeural' : (piper ? 'ilkiz-piper' : 'none')
    });
  }

  // 2) Güvenli AI Chat Proxy (Önbellekli, limitsiz)
  if (req.method === 'POST' && reqPath === '/api/chat') {
    const cfg = getRuntimeConfig();
    try {
      const body = await readJsonBody(req);
      const rawContents = Array.isArray(body.contents) ? body.contents : [];
      if (!rawContents.length) {
        return sendJson(res, 400, { error: 'Boş mesaj içeriği.' });
      }

      const trimmedContents = rawContents.slice(-4).map((item) => {
        if (item.rawContent) return item.rawContent;
        const parts = Array.isArray(item.parts)
          ? item.parts.map((p) => (p.text ? { text: String(p.text).slice(0, 420) } : p))
          : [{ text: String(item.text || '').slice(0, 420) }];
        return {
          role: item.role === 'model' ? 'model' : 'user',
          parts
        };
      });
      const systemText = String(body.systemPrompt || '').slice(0, 650);
      const cacheKey = typeof body.cacheKey === 'string' ? body.cacheKey.slice(0, 220) : '';

      const cached = getChatCache(cacheKey);
      if (cached) {
        console.log('[AI] Onbellekten yanitlandi');
        return sendJson(res, 200, { text: cached.text, toolCalls: [], cached: true });
      }

      if (cfg.ollamaModel) {
        const out = await callOllama(cfg, systemText, trimmedContents);
        return sendJson(res, 200, { text: out.text, toolCalls: out.toolCalls });
      }

      if (!cfg.geminiKey) {
        return sendJson(res, 400, { error: 'Sunucuda AI anahtarı tanımlı değil.' });
      }

      const payload = {
        contents: trimmedContents,
        generationConfig: {
          maxOutputTokens: cfg.maxOutputTokens,
          temperature: 0.7
        }
      };

      if (systemText) {
        payload.systemInstruction = { parts: [{ text: systemText }] };
      }
      if (Array.isArray(body.tools) && body.tools.length) {
        payload.tools = [{ functionDeclarations: body.tools }];
      }

      console.log(`[AI] Gemini (${cfg.geminiModel}) istegi gonderiliyor...`);
      const { res: apiRes, data } = await callGemini(cfg, payload);

      if (!apiRes.ok) {
        const msg = data?.error?.message || `Gemini API hatası (${apiRes.status})`;
        const isQuota = apiRes.status === 429;
        console.log('[AI] Gemini hata:', msg);
        return sendJson(res, apiRes.status, { error: msg, quotaExceeded: isQuota });
      }

      const candidateContent = data?.candidates?.[0]?.content || { role: 'model', parts: [] };
      const parts = Array.isArray(candidateContent.parts) ? candidateContent.parts : [];
      const textParts = parts.filter((p) => typeof p.text === 'string').map((p) => p.text);
      const toolCalls = parts
        .filter((p) => p.functionCall)
        .map((p) => ({ name: p.functionCall.name, args: p.functionCall.args || {} }));

      const finalText = textParts.join('\n').trim();
      if (cacheKey && toolCalls.length === 0 && finalText) {
        setChatCache(cacheKey, { text: finalText });
      }

      return sendJson(res, 200, {
        text: finalText,
        toolCalls,
        rawModelContent: candidateContent
      });
    } catch (err) {
      return sendJson(res, 500, { error: err.message });
    }
  }

  // 3) Ücretsiz Sıcak Kadın Sesi TTS (Öncelik: EmelNeural, çevrimdışı yedek: İlkiz / Piper)
  if (req.method === 'POST' && reqPath === '/api/tts') {
    const piper = getPiperPaths();
    try {
      const body = await readJsonBody(req);
      const cleanText = String(body.text || '').slice(0, 1000).trim();
      if (!cleanText) return sendJson(res, 400, { error: 'Boş ses metni.' });

      const ttsKey = `v2::${cleanText}`;
      if (TTS_CACHE.has(ttsKey)) {
        const cached = TTS_CACHE.get(ttsKey);
        res.writeHead(200, getSecurityHeaders({ 'Content-Type': cached.mime, 'Content-Length': cached.buf.length }));
        return res.end(cached.buf);
      }

      let outBuf = null;
      let outMime = 'audio/mpeg';

      if (MsEdgeTTS && OUTPUT_FORMAT) {
        try {
          console.log('[TTS] EmelNeural ses uretiliyor:', cleanText.slice(0, 60));
          outBuf = await synthesizeWithEdgeNeural(cleanText, '-8%', '-4Hz');
          outMime = 'audio/mpeg';
        } catch (edgeErr) {
          console.log('[TTS] EmelNeural hatasi, Piper yedegine geciliyor:', edgeErr.message);
        }
      }

      if (!outBuf) {
        if (!piper) {
          return sendJson(res, 500, { error: 'Ses motoru şu an kullanılamıyor.' });
        }
        console.log('[TTS] Ilkiz (yedek) ses uretiliyor:', cleanText.slice(0, 60));
        outBuf = await synthesizeWithPiper(piper, cleanText, body.speed);
        outMime = 'audio/wav';
      }

      if (TTS_CACHE.size >= TTS_CACHE_MAX) {
        TTS_CACHE.delete(TTS_CACHE.keys().next().value);
      }
      TTS_CACHE.set(ttsKey, { buf: outBuf, mime: outMime });
      res.writeHead(200, getSecurityHeaders({ 'Content-Type': outMime, 'Content-Length': outBuf.length }));
      return res.end(outBuf);
    } catch (err) {
      return sendJson(res, 500, { error: err.message });
    }
  }

  // 4) Statik dosya sunumu (URL-decode + traversal + gizli klasör/dosya engeli)
  let decodedPath;
  try {
    decodedPath = decodeURIComponent(reqPath === '/' ? '/index.html' : reqPath);
  } catch {
    res.writeHead(400, getSecurityHeaders());
    return res.end('Bad Request');
  }
  const normalized = path.normalize(decodedPath).replace(/^([/\\])+/, '');
  const resolvedPath = path.resolve(ROOT, normalized);
  const relPath = path.relative(ROOT, resolvedPath);
  const segments = relPath.toLowerCase().split(path.sep).filter(Boolean);
  const baseName = path.basename(resolvedPath).toLowerCase();

  const hasBlockedDir = segments.some((seg) => seg.startsWith('.') || BLOCKED_STATIC_DIRS.has(seg));
  if (
    relPath.startsWith('..') ||
    path.isAbsolute(relPath) ||
    baseName.startsWith('.') ||
    BLOCKED_STATIC_NAMES.has(baseName) ||
    hasBlockedDir
  ) {
    res.writeHead(403, getSecurityHeaders());
    return res.end('Forbidden');
  }

  fs.readFile(resolvedPath, (err, content) => {
    if (err) {
      res.writeHead(404, getSecurityHeaders());
      return res.end('Dosya bulunamadi');
    }
    const ext = path.extname(resolvedPath).toLowerCase();
    res.writeHead(200, getSecurityHeaders({ 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' }));
    return res.end(content);
  });
});

server.listen(PORT, HOST, () => {
  const cfg = getRuntimeConfig();
  const piper = getPiperPaths();
  console.log(`SaMiRa v1.2 sunucusu calisiyor: http://localhost:${PORT}`);
  if (LAN_MODE) {
    const ips = getLanAddresses();
    console.log('Mobil / Ayni Wi-Fi erisim adresleri:');
    ips.forEach((ip) => console.log(`  -> http://${ip}:${PORT}`));
    console.log('(Not: Mobil tarayicida Ana Ekrana Ekle diyerek uygulama gibi kurabilirsin.)');
  }
  console.log(`Ana kadin sesi (EmelNeural): ${MsEdgeTTS ? 'HAZIR' : 'YUKLU DEGIL'}`);
  console.log(`Cevrimdisi yedek ses (Ilkiz): ${piper ? 'HAZIR' : 'BULUNAMADI'}`);
  console.log(`AI Motoru: ${cfg.ollamaModel ? `Ollama (${cfg.ollamaModel})` : (cfg.geminiKey ? `Gemini (${cfg.geminiModel})` : 'Yok')}`);
  if (process.argv.includes('--open')) {
    exec(`start "" http://localhost:${PORT}`);
  }
});

```

---

## 10. Uygulamanın İskeleti (index.html)
- **Dosya Yolu:** `index.html` (812 satır)
- **Günlük Hayat Benzetmesi:** Bir evin duvarları, odaları ve kapılarıdır (boya ve dekorasyon CSS’te, elektrik/hareket ise JS’tedir).
- **Neden Yaptık?** SaMiRa’daki 13 ekranın (Ana Sayfa, Sohbet, Notlarım, Hayat Koçum & Ajanda, Regl Takvimi, Alter Ego, Tarot, Burçlar, Oyunlar, Zaman Kapsülü, Rüya Günlüğü, Karar Çarkı, Vizyon Panosu), üst çubuğun, yan menünün ve profil penceresinin tüm HTML yapısı buradadır.
- **Nasıl Çalışır?** Her ekran bir <section class="view"> kutusudur; sadece aktif olanı ekranda görünür. En altta tüm JS modülleri sırayla yüklenir.

```html
<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>SaMiRa — Kişisel AI Asistanım</title>
  <meta name="theme-color" content="#ff1e56" />
  <link rel="manifest" href="manifest.json" />
  <link rel="icon" href="assets/icon.svg" type="image/svg+xml" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Orbitron:wght@500;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="css/style.css?v=20" />
  <link rel="stylesheet" href="css/enhancements.css?v=24" />
</head>
<body>
  <!-- Üst Gezinme Çubuğu (Çizimdeki Sol Hamburger + Sağ Profil İkonu) -->
  <header class="topbar">
    <button id="btn-menu" class="icon-btn" aria-label="Menüyü Aç" title="Modüller">
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
        <line x1="3" y1="6" x2="21" y2="6" />
        <line x1="3" y1="12" x2="21" y2="12" />
        <line x1="3" y1="18" x2="21" y2="18" />
      </svg>
    </button>

    <div id="topbar-status" class="topbar-status hidden">
      <span class="status-dot"></span>
      <span id="active-persona-label">SaMiRa</span>
      <span class="status-sep">•</span>
      <span id="active-view-label">Ana Sayfa</span>
    </div>

    <div class="topbar-actions">
      <button id="btn-notifications" class="icon-btn notif-btn" aria-label="Hatırlatıcılar" title="Bildirimler">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
        <span id="notif-badge" class="notif-badge hidden">0</span>
      </button>
      <button id="btn-global-mic" class="icon-btn" aria-label="Sesli Komut" title="Sesli Gezinme & Komut">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="9" y="2" width="6" height="12" rx="3" />
          <path d="M5 10a7 7 0 0 0 14 0" />
          <line x1="12" y1="17" x2="12" y2="22" />
          <line x1="8" y1="22" x2="16" y2="22" />
        </svg>
      </button>
      <button id="btn-profile" class="icon-btn" aria-label="Profil ve Ayarlar" title="Profil & Hafıza">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="8" r="4" />
          <path d="M4 20c0-3.5 3.6-6 8-6s8 2.5 8 6" />
        </svg>
      </button>
    </div>
  </header>

  <!-- Bildirim & Hatırlatıcı Paneli -->
  <div id="notif-panel" class="notif-panel glass-card hidden">
    <div class="item-row">
      <strong>Hatırlatıcılar</strong>
      <button type="button" id="btn-enable-browser-notif" class="msg-tool-btn">Bildirim İzni</button>
    </div>
    <div id="notif-list" class="notif-list"></div>
  </div>

  <!-- Sol Açılır Alt Menü (Hamburger Drawer) -->
  <div id="drawer-backdrop" class="backdrop hidden"></div>
  <nav id="side-drawer" class="side-drawer" aria-label="Alt Menüler">
    <div class="drawer-header">
      <span class="drawer-brand">SaMiRa</span>
      <button id="btn-close-drawer" class="icon-btn small" aria-label="Menüyü Kapat">✕</button>
    </div>
    <ul class="drawer-menu">
      <li><button class="nav-item active" data-view="home"><span>◎</span> Ana Sayfa</button></li>
      <li><button class="nav-item" data-view="chat"><span>◈</span> Sohbet</button></li>
      <li><button class="nav-item" data-view="notes"><span>✎</span> Notlarım</button></li>
      <li><button class="nav-item" data-view="coach"><span>✦</span> Hayat Koçum</button></li>
      <li><button class="nav-item" data-view="period"><span>☾</span> Regl Takvimi</button></li>
      <li><button class="nav-item" data-view="alterego"><span>❖</span> Alter Ego</button></li>
      <li><button class="nav-item" data-view="fortune"><span>✧</span> Fal Köşesi</button></li>
      <li><button class="nav-item" data-view="astronomy"><span>★</span> Burçlar & Gökyüzü</button></li>
      <li><button class="nav-item" data-view="games"><span>◈</span> Oyunlar</button></li>
      <li><button class="nav-item" data-view="capsule"><span>⧖</span> Zaman Kapsülü</button></li>
      <li><button class="nav-item" data-view="dreams"><span>☾</span> Rüya Günlüğü</button></li>
      <li><button class="nav-item" data-view="wheel"><span>◎</span> Karar Çarkı</button></li>
      <li><button class="nav-item" data-view="vision"><span>✧</span> Vizyon Panosu</button></li>
    </ul>
    <div class="drawer-footer">
      <small id="ai-mode-badge">Mod: Yerel Akıllı Asistan</small>
    </div>
  </nav>

  <!-- Ana İçerik Alanı -->
  <main class="app-main">

    <!-- 1. ANA SAYFA (SaMiRa Dinamik Halka Açılış Ekranı) -->
    <section id="view-home" class="view active view-home">
      <div class="home-center">
        <div class="orb-stage" id="home-orb-trigger" title="SaMiRa ile konuşmak için tıkla">
          <div class="hud-line hud-line-left"></div>
          <div class="hud-line hud-line-right"></div>
          <canvas id="orb-canvas" width="440" height="440"></canvas>
          <div class="orb-ring orb-ring-outer"></div>
          <div class="orb-ring orb-ring-inner"></div>
          <div class="orb-label">
            <span class="orb-title">SaMiRa</span>
            <span id="orb-state-text" class="orb-subtitle">Hazır</span>
          </div>
        </div>
        <p id="home-greeting" class="home-greeting">Merhaba, yanında olmaya hazırım.</p>
      </div>

      <div class="home-bottom">
        <button id="btn-start" class="btn-pill-cta">Haydi Başlayalım</button>
        <div id="home-summary-pills" class="home-summary-pills"></div>
      </div>
    </section>

    <!-- 2. SOHBET (JARVIS AGENT ÇALIŞMA ALANI) -->
    <section id="view-chat" class="view view-chat">
      <div class="chat-shell">
        <div class="chat-orb-header">
          <div class="mini-orb-wrap" id="chat-mini-orb" title="Sesli Komut">
            <div class="mini-orb-ring"></div>
            <span class="mini-orb-text">SaMiRa</span>
          </div>
          <div class="chat-meta">
            <h2 id="chat-persona-title">SaMiRa</h2>
            <p id="chat-status-hint">Not ekleyebilir, görev planlayabilir, döngünü takip edebilirim.</p>
          </div>
          <button id="btn-voice-help" class="btn-ghost small" title="Sesli Komut Rehberi">Neler Söyleyebilirim?</button>
          <button id="btn-clear-chat" class="btn-ghost small" title="Sohbeti Temizle">Temizle</button>
        </div>

        <div id="voice-help-card" class="glass-card voice-help-card hidden">
          <strong>Sesli & Yazılı Hızlı Komutlar</strong>
          <div class="voice-help-grid">
            <span>• "Notlarım'ı aç" / "Burçları aç"</span>
            <span>• "Alter Ego'ya geç" / "Profilimi aç"</span>
            <span>• "Not ekle: Sunum fikirleri"</span>
            <span>• "Notu düzenle: Sunum -&gt; Yeni içerik"</span>
            <span>• "Görev ekle: Raporu bitir"</span>
            <span>• "Görevi tamamla: Rapor"</span>
            <span>• "Bi hafta önce regl oldum"</span>
            <span>• "Günlük özet"</span>
          </div>
        </div>

        <div class="quick-prompts">
          <button class="chip" data-prompt="Bugünkü özetimi ve görevlerimi söyle">Günlük Özet</button>
          <button class="chip" data-prompt="Not ekle: Bitirme projesi sunumuna hazırlan">Not Ekle</button>
          <button class="chip" data-prompt="Görev ekle: Akşam 30 dakika yürüyüş yap">Görev Ekle</button>
          <button class="chip" data-prompt="Bugün biraz yorgunum, beni motive et">Moral Ver</button>
        </div>

        <div id="chat-messages" class="chat-messages"></div>

        <form id="chat-form" class="chat-input-bar">
          <button type="button" id="btn-mic" class="icon-btn mic-btn" aria-label="Sesle Konuş" title="Sesli Giriş (STT)">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="9" y="2" width="6" height="12" rx="3" />
              <path d="M5 10a7 7 0 0 0 14 0" />
              <line x1="12" y1="17" x2="12" y2="22" />
              <line x1="8" y1="22" x2="16" y2="22" />
            </svg>
          </button>
          <input id="chat-input" type="text" placeholder="SaMiRa'ya bir şey söyle veya komut ver..." autocomplete="off" />
          <button type="button" id="btn-tts-toggle" class="icon-btn tts-btn active" aria-label="Sesli Yanıt Aç/Kapat" title="Sesli Yanıt (TTS)">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <path d="M15.5 8.5a5 5 0 0 1 0 7" />
              <path d="M19 5a10 10 0 0 1 0 14" />
            </svg>
          </button>
          <button type="submit" class="btn-send" aria-label="Gönder">Gönder</button>
        </form>
      </div>
    </section>

    <!-- 3. NOTLARIM -->
    <section id="view-notes" class="view view-panel">
      <div class="panel-container">
        <div class="panel-header">
          <div>
            <h2>Notlarım</h2>
            <p class="panel-sub">Aklından geçen fikirleri, hatırlatmaları ve küçük anları özenle sakla.</p>
          </div>
          <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
            <span id="notes-count-badge" class="tag">0 not</span>
            <input id="note-search" type="search" class="input-dark" style="min-width:200px;" placeholder="Notlarda ara..." />
          </div>
        </div>

        <div id="notes-filter-bar" class="quick-prompts">
          <button type="button" class="chip active" data-note-filter="Tümü">Tümü</button>
          <button type="button" class="chip" data-note-filter="Sabitlenenler">★ Sabitlenenler</button>
          <button type="button" class="chip" data-note-filter="Genel">Genel</button>
          <button type="button" class="chip" data-note-filter="Proje">Proje</button>
          <button type="button" class="chip" data-note-filter="Kişisel">Kişisel</button>
          <button type="button" class="chip" data-note-filter="Fikir">Fikir</button>
        </div>

        <form id="note-form" class="card glass-card form-grid">
          <input id="note-title" type="text" class="input-dark" placeholder="Başlık (ör. Bugün aklıma gelen güzel fikir)..." required />
          <select id="note-tag" class="input-dark">
            <option value="Genel">Genel</option>
            <option value="Proje">Proje</option>
            <option value="Kişisel">Kişisel</option>
            <option value="Fikir">Fikir</option>
          </select>
          <textarea id="note-body" class="input-dark span-2" rows="3" placeholder="Düşüncelerini özgürce yaz..." required></textarea>
          <div class="span-2" style="display:flex; gap:10px;">
            <button id="note-submit-btn" type="submit" class="btn-primary" style="flex:1;">Notu Kaydet</button>
            <button id="note-cancel-edit" type="button" class="btn-ghost hidden">Vazgeç</button>
          </div>
        </form>
        <div id="notes-list" class="cards-grid"></div>
      </div>
    </section>

    <!-- 4. HAYAT KOÇUM & AJANDA -->
    <section id="view-coach" class="view view-panel">
      <div class="panel-container">
        <div class="panel-header">
          <div>
            <h2>Hayat Koçum & Ajanda</h2>
            <p class="panel-sub">Günün ritmini, saatli planlarını ve hedeflerini sakinlikle yönet.</p>
          </div>
          <div class="progress-badge">
            <span id="coach-progress-text">%0 Tamamlandı</span>
          </div>
        </div>

        <!-- Kişisel & İnsancıl Karşılama Kartı -->
        <div id="coach-greeting-card" class="card glass-card coach-greeting-card"></div>

        <div class="progress-bar-track"><div id="coach-progress-fill" class="progress-bar-fill"></div></div>

        <!-- Günlük Duygu Durumu Takibi -->
        <div class="card glass-card">
          <div class="item-row">
            <strong>Bugün kendini nasıl hissediyorsun?</strong>
            <small class="panel-sub" id="mood-today-label">Henüz seçilmedi</small>
          </div>
          <div class="mood-selector" id="mood-selector">
            <button type="button" class="chip mood-btn" data-mood="harika" data-label="Harika">✦ Harika</button>
            <button type="button" class="chip mood-btn" data-mood="odakli" data-label="Odaklı">◈ Odaklı</button>
            <button type="button" class="chip mood-btn" data-mood="sakin" data-label="Sakin">☾ Sakin</button>
            <button type="button" class="chip mood-btn" data-mood="yorgun" data-label="Yorgun">◎ Yorgun</button>
            <button type="button" class="chip mood-btn" data-mood="stresli" data-label="Stresli">⚡ Stresli</button>
          </div>
          <div id="mood-history" class="memory-chips" style="margin-top:10px;"></div>
          <div id="mood-chart-container" class="mood-chart-grid"></div>
        </div>

        <!-- Günlük Ajanda / Saatli Planlayıcı -->
        <div class="card glass-card agenda-card">
          <div class="agenda-header">
            <div>
              <h3>Günlük Ajanda</h3>
              <small id="agenda-day-label" class="panel-sub">Bugün</small>
            </div>
            <div class="agenda-nav">
              <button type="button" id="agenda-prev-day" class="icon-btn small" aria-label="Önceki Gün">‹</button>
              <button type="button" id="agenda-today-btn" class="btn-ghost mini-btn">Bugün</button>
              <button type="button" id="agenda-next-day" class="icon-btn small" aria-label="Sonraki Gün">›</button>
              <input id="agenda-date-picker" type="date" class="input-dark agenda-date-input" />
            </div>
          </div>

          <form id="agenda-form" class="agenda-form">
            <input id="agenda-time" type="time" class="input-dark agenda-time-input" value="10:00" required />
            <input id="agenda-title" type="text" class="input-dark" placeholder="Saatli plan (ör. Ders çalış, yürüyüş, buluşma)..." required />
            <input id="agenda-note" type="text" class="input-dark" placeholder="Kısa not (isteğe bağlı)" />
            <button type="submit" class="btn-primary">Ajandaya Ekle</button>
          </form>

          <div id="agenda-list" class="agenda-timeline"></div>
        </div>

        <!-- Görevler & Hedefler -->
        <div class="item-row" style="flex-wrap:wrap; gap:10px;">
          <h3>Görevlerim & Hedeflerim</h3>
          <div id="task-filter-bar" class="quick-prompts">
            <button type="button" class="chip active" data-task-filter="all">Tümü</button>
            <button type="button" class="chip" data-task-filter="open">Açık</button>
            <button type="button" class="chip" data-task-filter="done">Tamamlanan</button>
          </div>
        </div>

        <form id="task-form" class="card glass-card inline-form">
          <input id="task-title" type="text" class="input-dark" placeholder="Yeni bir görev veya küçük hedef ekle..." required />
          <select id="task-category" class="input-dark">
            <option value="Günlük">Günlük</option>
            <option value="Eğitim">Eğitim</option>
            <option value="Sağlık">Sağlık</option>
            <option value="Hedef">Hedef</option>
          </select>
          <button id="task-submit-btn" type="submit" class="btn-primary">Ekle</button>
          <button id="task-cancel-edit" type="button" class="btn-ghost hidden">Vazgeç</button>
        </form>
        <div id="tasks-list" class="stack-list"></div>
      </div>
    </section>

    <!-- 5. REGL TAKVİMİ (KADINSI GÜL KURUSU / PEMBE TEMA) -->
    <section id="view-period" class="view view-panel period-theme">
      <div class="panel-container">
        <div class="panel-header">
          <div>
            <h2 class="period-heading">Regl Takvimi</h2>
            <p class="panel-sub">Döngü fazını, takvimini ve günlük hislerini nazikçe takip et. (Bilgilendirme amaçlıdır, tıbbi teşhis yerine geçmez.)</p>
          </div>
          <span class="period-pill">☾ Döngü Takibi</span>
        </div>

        <!-- Döngü Fazı & Öz-Bakım Kartı -->
        <div id="period-phase-hero" class="card glass-card period-hero-card"></div>

        <!-- Özet Kutuları -->
        <div class="stats-row" id="period-summary"></div>

        <!-- İnteraktif Aylık Takvim -->
        <div class="card glass-card period-cal-card">
          <div class="period-cal-header">
            <button type="button" id="period-prev-month" class="icon-btn small period-nav-btn" aria-label="Önceki Ay">‹</button>
            <strong id="period-cal-title">Aralık 2026</strong>
            <button type="button" id="period-next-month" class="icon-btn small period-nav-btn" aria-label="Sonraki Ay">›</button>
          </div>
          <div id="period-cal-grid" class="period-cal-grid"></div>
          <div class="period-legend">
            <span><i class="dot dot-period"></i> Kayıtlı Regl</span>
            <span><i class="dot dot-predicted"></i> Tahmini Sonraki</span>
            <span><i class="dot dot-ovulation"></i> Yumurtlama Penceresi</span>
          </div>
        </div>

        <!-- Kayıt Formu & Hızlı Semptom Etiketleri -->
        <form id="period-form" class="card glass-card period-form-card form-grid">
          <label class="field-label">Başlangıç Tarihi
            <input id="period-start" type="date" class="input-dark period-input" required />
          </label>
          <label class="field-label">Ortalama Döngü (Gün)
            <input id="period-cycle-len" type="number" class="input-dark period-input" min="20" max="45" value="28" required />
          </label>
          <div class="span-2">
            <small class="field-label" style="margin-bottom:6px;">Hızlı His / Semptom Seçimi</small>
            <div id="period-symptom-chips" class="period-chips"></div>
          </div>
          <input id="period-symptom" type="text" class="input-dark period-input span-2" placeholder="Not / semptom (ör. hafif ağrı, yorgunluk)..." />
          <button type="submit" class="btn-period-primary span-2">❀ Döngü Kaydı Ekle</button>
        </form>

        <div id="period-list" class="stack-list"></div>
      </div>
    </section>

    <!-- 6. ALTER EGO -->
    <section id="view-alterego" class="view view-panel">
      <div class="panel-container">
        <div class="panel-header">
          <div>
            <h2>Alter Ego Sistemi</h2>
            <p class="panel-sub">Kişilik testini çözerek sana özel karakteri ve yol haritasını oluştur ya da manuel ekle.</p>
          </div>
          <button id="btn-start-ego-quiz" type="button" class="btn-pill-cta small-cta">Karakter Testi</button>
        </div>

        <!-- Alter Ego Keşif Testi & Yol Haritası -->
        <div id="ego-quiz-card" class="card glass-card">
          <div id="ego-quiz-intro">
            <div class="item-row">
              <div>
                <h3>Alter Ego Gelişmiş Keşif Testi & 5 Aşamalı Yol Haritası</h3>
                <p class="panel-sub">20 derinlemesine soruyu yanıtla; çok eksenli kişilik analizini, ikincil enerjini ve 5 aşamalı gelişim yol haritanı oluşturalım.</p>
              </div>
              <span class="tag">20 Soru</span>
            </div>
            <button id="btn-begin-ego-quiz" type="button" class="btn-primary" style="margin-top: 12px;">Testi Başlat</button>
          </div>

          <div id="ego-quiz-stage" class="hidden">
            <div class="item-row">
              <strong id="ego-quiz-progress">Soru 1 / 20</strong>
              <div style="display:flex; gap:8px;">
                <button id="btn-ego-quiz-back" type="button" class="btn-ghost">Geri</button>
                <button id="btn-ego-quiz-restart" type="button" class="btn-ghost">Baştan Başla</button>
              </div>
            </div>
            <div class="progress-bar-track" style="margin: 10px 0 14px;">
              <div id="ego-quiz-bar" class="progress-bar-fill"></div>
            </div>
            <h3 id="ego-quiz-question" class="quiz-question"></h3>
            <div id="ego-quiz-options" class="quiz-options"></div>
          </div>

          <div id="ego-roadmap-stage" class="hidden"></div>
        </div>

        <form id="alterego-form" class="card glass-card form-grid">
          <input id="ego-name" type="text" class="input-dark" placeholder="Karakter adı (ör. Nova, Bilge Mentor)..." required />
          <input id="ego-color" type="color" class="input-dark color-input" value="#ff1e56" title="Halka Vurgu Rengi" />
          <textarea id="ego-prompt" class="input-dark span-2" rows="2" placeholder="Kişilik tarifi (ör. Enerjik, esprili ve destekleyici bir yakın arkadaş gibi konuş)..." required></textarea>
          <button type="submit" class="btn-primary span-2">Karakteri Oluştur</button>
        </form>
        <div id="alterego-list" class="cards-grid"></div>
      </div>
    </section>

    <!-- 7. FAL KÖŞESİ (22 BÜYÜK ARKANA • 3D İNTERAKTİF TAROT) -->
    <section id="view-fortune" class="view view-panel">
      <div class="panel-container">
        <div class="panel-header">
          <div>
            <h2>Fal Köşesi — 22 Büyük Arkana Tarot</h2>
            <p class="panel-sub">Desteyi kar, 3D açılan kartlardan sezgilerinle kendi 3 kartını seç (9.240 benzersiz kombinasyon).</p>
          </div>
          <span id="tarot-deck-counter" class="tag">22 Büyük Arkana</span>
        </div>
        <div class="card glass-card center-card tarot-stage-card">
          <button id="btn-draw-tarot" class="btn-pill-cta">✦ Desteyi Kar & 3 Kart Seç</button>
          <p id="tarot-status-text" class="tarot-status-text">Niyetini tut ve desteyi karmak için butona dokun.</p>
          <div id="tarot-fan-spread" class="tarot-fan-spread hidden"></div>
          <div id="tarot-cards-stage" class="tarot-cards-grid"></div>
          <div id="tarot-summary" class="tarot-result hidden"></div>
        </div>

        <div class="card glass-card tarot-history-card">
          <h4>Son Açılımlar</h4>
          <div id="tarot-history-list" class="history-list"></div>
        </div>
      </div>
    </section>

    <!-- 8. BURÇLAR & GÖKYÜZÜ (GÜNLÜK/HAFTALIK YORUM, UYUM & BURÇ ŞAKALARI) -->
    <section id="view-astronomy" class="view view-panel">
      <div class="panel-container">
        <div class="panel-header">
          <div>
            <h2>Burçlar & Gökyüzü</h2>
            <p class="panel-sub">Günlük & haftalık burç yorumları, burç uyum hesaplayıcı ve günün burç şakaları.</p>
          </div>
          <div class="tab-pills">
            <button type="button" class="chip active" data-horoscope-tab="daily">Günlük Yorum</button>
            <button type="button" class="chip" data-horoscope-tab="weekly">Haftalık Yorum</button>
          </div>
        </div>

        <div id="astronomy-moon" class="card glass-card"></div>

        <!-- 12 Burç Seçici -->
        <div id="zodiac-grid" class="zodiac-grid"></div>

        <!-- Seçili Burç Yorumu -->
        <div id="horoscope-reading" class="card glass-card"></div>

        <!-- Günlük Burç Şakaları (Mizah Köşesi) -->
        <div class="card glass-card joke-card">
          <div class="item-row">
            <div>
              <h3>✦ Günün Burç Şakası</h3>
              <small class="panel-sub">Mahalle yanarken burçlar ne yapar?</small>
            </div>
            <span id="zodiac-joke-sign" class="tag">Akrep</span>
          </div>
          <p id="zodiac-joke-text" class="joke-text"></p>
          <button type="button" id="btn-next-joke" class="btn-ghost">Başka Burç Şakası Getir</button>
        </div>

        <!-- Burçlar Arası Uyum Hesaplayıcı -->
        <div class="card glass-card">
          <h3>♥ Burç Uyum Hesaplayıcı</h3>
          <p class="panel-sub">İki burç seç; aşk, arkadaşlık ve iletişim uyumunu hemen analiz edelim.</p>
          <div class="inline-form" style="margin-top:12px;">
            <select id="compat-sign-a" class="input-dark"></select>
            <select id="compat-sign-b" class="input-dark"></select>
            <button type="button" id="btn-calc-compat" class="btn-primary">Uyumu Hesapla</button>
          </div>
          <div id="compat-result" class="compat-result hidden"></div>
        </div>
      </div>
    </section>

    <!-- 9. OYUNLAR (6 OYUN — SAYFA SAYFA HUB) -->
    <section id="view-games" class="view view-panel">
      <div class="panel-container">
        <div class="panel-header">
          <div>
            <h2>Oyunlar</h2>
            <p class="panel-sub">Bir oyun seç ve kendi ekranında oyna. En iyi skorların otomatik kaydedilir.</p>
          </div>
          <span class="tag">6 Oyun</span>
        </div>

        <!-- Oyun Seçim Lobisi -->
        <div id="games-hub" class="games-hub-grid">
          <button type="button" class="game-hub-card" data-open-game="guess">
            <span class="game-hub-icon">◎</span>
            <strong>Sayı Tahmin Düellosu</strong>
            <small class="panel-sub">1–100 arası gizli sayıyı en az denemede bul.</small>
            <span id="hub-guess-best" class="tag">Rekor: —</span>
          </button>

          <button type="button" class="game-hub-card" data-open-game="memory">
            <span class="game-hub-icon">❖</span>
            <strong>Kozmik Hafıza</strong>
            <small class="panel-sub">Eşleşen sembolleri en az hamlede yakala.</small>
            <span id="hub-memory-best" class="tag">Rekor: —</span>
          </button>

          <button type="button" class="game-hub-card" data-open-game="quiz">
            <span class="game-hub-icon">✦</span>
            <strong>Mini Bilgi Yarışması</strong>
            <small class="panel-sub">Burçlar, Tarot ve Gökyüzü üzerine 10 soru.</small>
            <span id="hub-quiz-best" class="tag">Rekor: —</span>
          </button>

          <button type="button" class="game-hub-card" data-open-game="reflex">
            <span class="game-hub-icon">⚡</span>
            <strong>Hızlı Refleks Testi</strong>
            <small class="panel-sub">Halka yeşile döndüğü an dokun, hızını ölç.</small>
            <span id="hub-reflex-best" class="tag">Rekor: —</span>
          </button>

          <button type="button" class="game-hub-card" data-open-game="word">
            <span class="game-hub-icon">✎</span>
            <strong>5 Harfli Kelime Avı</strong>
            <small class="panel-sub">Gizli Türkçe kelimeyi 6 denemede çöz.</small>
            <span id="hub-word-wins" class="tag">Kazanma: 0</span>
          </button>

          <button type="button" class="game-hub-card" data-open-game="rps">
            <span class="game-hub-icon">☾</span>
            <strong>Taş – Kağıt – Makas</strong>
            <small class="panel-sub">SaMiRa’ya karşı kazanma serisi yap.</small>
            <span id="hub-rps-best" class="tag">En İyi Seri: 0</span>
          </button>
        </div>

        <!-- Seçilen Oyunun Kendi Sayfası -->
        <div id="games-stage" class="hidden">
          <div class="game-stage-bar">
            <button type="button" id="btn-games-back" class="btn-ghost">← Oyunlara Dön</button>
            <h3 id="game-stage-title">Oyun</h3>
          </div>

          <!-- 1. Sayı Tahmin -->
          <div id="game-panel-guess" class="card glass-card game-panel">
            <div class="item-row">
              <strong>1 ile 100 arasında bir sayı tuttum</strong>
              <span id="guess-best" class="tag">Rekor: —</span>
            </div>
            <div class="inline-form" style="margin-top:12px;">
              <input id="guess-input" type="number" min="1" max="100" class="input-dark" placeholder="1 - 100" />
              <button id="btn-guess" class="btn-primary">Tahmin Et</button>
              <button id="btn-guess-reset" class="btn-ghost">Yenile</button>
            </div>
            <p id="guess-feedback" class="game-feedback">Tahminini yazarak başla!</p>
          </div>

          <!-- 2. Kozmik Hafıza -->
          <div id="game-panel-memory" class="card glass-card game-panel">
            <div class="item-row">
              <span>Hamle: <strong id="memory-moves">0</strong></span>
              <span id="memory-best" class="tag">Rekor: —</span>
            </div>
            <div id="memory-board" class="memory-board"></div>
            <p id="memory-status" class="game-feedback"></p>
            <button id="btn-memory-reset" class="btn-ghost" style="margin-top: 10px;">Yeni Oyun</button>
          </div>

          <!-- 3. Mini Bilgi Yarışması -->
          <div id="game-panel-quiz" class="card glass-card game-panel">
            <div class="item-row" style="flex-wrap:wrap; gap:8px;">
              <span class="panel-sub">Burçlar, Tarot ve Gökyüzü üzerine 10 hızlı soru.</span>
              <div style="display:flex; gap:8px; align-items:center;">
                <span id="quiz-best" class="tag">Rekor: —</span>
                <button type="button" id="btn-game-quiz-start" class="btn-primary">Başlat</button>
              </div>
            </div>
            <h4 id="game-quiz-question" style="margin:14px 0 10px;"></h4>
            <div id="game-quiz-options" class="quiz-options"></div>
            <p id="game-quiz-feedback" class="game-feedback"></p>
          </div>

          <!-- 4. Hızlı Refleks Testi -->
          <div id="game-panel-reflex" class="card glass-card game-panel center-card">
            <span id="reflex-best" class="tag">Rekor: —</span>
            <button type="button" id="reflex-pad" class="reflex-pad idle">Başlamak İçin Dokun</button>
            <p id="reflex-feedback" class="game-feedback">Halka yeşile döndüğü anda tıkla!</p>
          </div>

          <!-- 5. 5 Harfli Kelime Avı -->
          <div id="game-panel-word" class="card glass-card game-panel">
            <div class="item-row">
              <span class="panel-sub">6 denemede gizli 5 harfli kelimeyi bul.</span>
              <span id="word-wins" class="tag">Kazanma: 0</span>
            </div>
            <div id="word-board" class="word-board"></div>
            <form id="word-form" class="inline-form" style="margin-top:12px;">
              <input id="word-input" type="text" maxlength="5" class="input-dark" placeholder="5 harfli kelime..." autocomplete="off" />
              <button type="submit" class="btn-primary">Dene</button>
              <button type="button" id="btn-word-reset" class="btn-ghost">Yeni Kelime</button>
            </form>
            <p id="word-feedback" class="game-feedback"></p>
          </div>

          <!-- 6. Taş – Kağıt – Makas -->
          <div id="game-panel-rps" class="card glass-card game-panel center-card">
            <div class="item-row" style="width:100%;">
              <span>Güncel Seri: <strong id="rps-streak">0</strong></span>
              <span id="rps-best" class="tag">En İyi Seri: 0</span>
            </div>
            <div class="rps-choices">
              <button type="button" class="rps-btn" data-rps="tas">✊ Taş</button>
              <button type="button" class="rps-btn" data-rps="kagit">✋ Kağıt</button>
              <button type="button" class="rps-btn" data-rps="makas">✌ Makas</button>
            </div>
            <p id="rps-feedback" class="game-feedback">Hamleni seç ve SaMiRa’ya meydan oku!</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 10. ZAMAN KAPSÜLÜ (GELECEĞE MEKTUP) -->
    <section id="view-capsule" class="view view-panel theme-capsule">
      <div class="panel-container">
        <div class="panel-header">
          <div>
            <h2>Zaman Kapsülü</h2>
            <p class="panel-sub">Gelecekteki kendine mektup yazıp mühürle; günü geldiğinde SaMiRa kilidini açsın.</p>
          </div>
          <span id="capsule-stats" class="tag">0 kapsül</span>
        </div>

        <form id="capsule-form" class="card glass-card form-grid">
          <input id="capsule-title" type="text" class="input-dark" placeholder="Mektup başlığı (ör. 1 Ay Sonraki Ben)..." required />
          <label class="field-label">Açılış Tarihi
            <input id="capsule-date" type="date" class="input-dark" required />
          </label>
          <div class="span-2 quick-prompts">
            <button type="button" class="chip" data-cap-days="7">1 Hafta Sonra</button>
            <button type="button" class="chip" data-cap-days="30">1 Ay Sonra</button>
            <button type="button" class="chip" data-cap-days="180">6 Ay Sonra</button>
            <button type="button" class="chip" data-cap-days="365">1 Yıl Sonra</button>
          </div>
          <textarea id="capsule-body" class="input-dark span-2" rows="4" placeholder="Gelecekteki kendine ne söylemek, neyi hatırlatmak istersin?" required></textarea>
          <button type="submit" class="btn-primary span-2">Mektubu Mühürle</button>
        </form>

        <div id="capsule-list" class="stack-list"></div>
      </div>
    </section>

    <!-- 11. RÜYA GÜNLÜĞÜ & SEMBOL AVCISI -->
    <section id="view-dreams" class="view view-panel theme-dreams">
      <div class="panel-container">
        <div class="panel-header">
          <div>
            <h2>Rüya Günlüğü</h2>
            <p class="panel-sub">Rüyanı yaz ya da sesle anlat; SaMiRa sembolleri yakalayıp yorumlasın.</p>
          </div>
          <button type="button" id="btn-dream-mic" class="btn-ghost">Sesle Anlat</button>
        </div>

        <div class="card glass-card">
          <strong style="font-size:13px;">Tekrar Eden Rüya Sembolleri</strong>
          <div id="dream-symbol-stats" class="memory-chips" style="margin-top:8px;"></div>
        </div>

        <form id="dream-form" class="card glass-card form-grid">
          <input id="dream-title" type="text" class="input-dark span-2" placeholder="Rüya başlığı (ör. Uçan Mavi Kuş)..." required />
          <textarea id="dream-body" class="input-dark span-2" rows="3" placeholder="Rüyanda neler gördün, nasıl hissettin?" required></textarea>
          <button type="submit" class="btn-primary span-2">Rüyayı Kaydet & Sembolleri Çöz</button>
        </form>

        <div id="dream-list" class="stack-list"></div>
      </div>
    </section>

    <!-- 12. NEON KARAR ÇARKI -->
    <section id="view-wheel" class="view view-panel theme-wheel">
      <div class="panel-container">
        <div class="panel-header">
          <div>
            <h2>Karar Çarkı</h2>
            <p class="panel-sub">Kararsız mı kaldın? Seçeneklerini ekle, çarkı çevir ve SaMiRa seçsin.</p>
          </div>
          <div class="tab-pills">
            <button type="button" class="chip" data-wheel-preset="activity">Bugün Ne Yapsam?</button>
            <button type="button" class="chip" data-wheel-preset="food">Ne Yesem?</button>
            <button type="button" class="chip" data-wheel-preset="movie">Ne İzlesem?</button>
          </div>
        </div>

        <div class="card glass-card center-card wheel-stage-card">
          <div class="wheel-wrap">
            <div class="wheel-pointer">▼</div>
            <canvas id="wheel-canvas" width="320" height="320"></canvas>
          </div>
          <button type="button" id="btn-wheel-spin" class="btn-pill-cta">Çarkı Çevir</button>
          <p id="wheel-result" class="wheel-result">Seçeneklerini kontrol edip çarkı çevir!</p>
        </div>

        <div class="card glass-card">
          <form id="wheel-add-form" class="inline-form">
            <input id="wheel-new-option" type="text" class="input-dark" placeholder="Yeni seçenek ekle..." required />
            <button type="submit" class="btn-primary">Ekle</button>
          </form>
          <div id="wheel-options-list" class="memory-chips" style="margin-top:12px;"></div>
        </div>
      </div>
    </section>

    <!-- 13. KİŞİSEL MANİFESTO & VİZYON PANOSU -->
    <section id="view-vision" class="view view-panel theme-vision">
      <div class="panel-container">
        <div class="panel-header">
          <div>
            <h2>Vizyon Panosu & Olumlamalar</h2>
            <p class="panel-sub">Mottolarını, hayallerini ve günlük olumlamalarını bir araya getir.</p>
          </div>
          <button type="button" id="btn-vision-speak-all" class="btn-pill-cta small-cta">Sesli Oku</button>
        </div>

        <form id="vision-form" class="card glass-card form-grid">
          <select id="vision-category" class="input-dark">
            <option value="Olumlama">Olumlama</option>
            <option value="Hedef">Hedef</option>
            <option value="Motto">Motto</option>
            <option value="Hayal">Hayal</option>
          </select>
          <select id="vision-theme" class="input-dark">
            <option value="crimson">Kızıl – Mor</option>
            <option value="rose">Pembe – Lila</option>
            <option value="cosmic">Kozmik Mavi</option>
            <option value="gold">Altın – Kızıl</option>
          </select>
          <textarea id="vision-text" class="input-dark span-2" rows="2" placeholder="Kendine hatırlatmak istediğin güçlü cümle..." required></textarea>
          <button type="submit" class="btn-primary span-2">Panoya Ekle</button>
        </form>

        <div id="vision-grid" class="cards-grid"></div>
      </div>
    </section>
  </main>

  <!-- Sağ Üst Profil / Hafıza / API Ayarları Modalı -->
  <div id="profile-modal" class="modal hidden" role="dialog" aria-modal="true" aria-labelledby="profile-modal-title">
    <div class="modal-card glass-card">
      <div class="drawer-header">
        <h3 id="profile-modal-title">Profil, Hafıza & Ayarlar</h3>
        <button id="btn-close-profile" class="icon-btn small" aria-label="Kapat">✕</button>
      </div>

      <form id="profile-form" class="form-grid" style="margin-top: 12px;">
        <label class="field-label span-2">Adın (SaMiRa sana böyle hitap eder)
          <input id="pref-name" type="text" class="input-dark" placeholder="Örn: Edanur" />
        </label>
        <label class="field-label span-2">İlgi Alanların / Tercihlerin (Kalıcı Hafıza)
          <textarea id="pref-memory" class="input-dark" rows="3" placeholder="Örn: Astronomiyi severim, kahve içmeyi severim, yazılım öğrencisiyim..."></textarea>
        </label>
        <p class="panel-sub span-2" id="api-code-status-note">SaMiRa v1.2 • Verilerin tarayıcında saklanır, aşağıdan JSON olarak yedekleyebilirsin.</p>
        <button type="submit" class="btn-primary span-2">Bilgileri Kaydet</button>
      </form>

      <div class="backup-actions">
        <button type="button" id="btn-export-backup" class="btn-ghost">Verileri Yedekle (JSON)</button>
        <label class="btn-ghost" style="cursor:pointer;">
          Yedekten Geri Yükle
          <input id="input-import-backup" type="file" accept="application/json" class="hidden" />
        </label>
        <button type="button" id="btn-install-pwa" class="btn-primary hidden">Uygulama Olarak Yükle</button>
      </div>

      <p class="panel-sub" style="margin-top:10px; line-height:1.5;">
        <strong>PC Uygulaması:</strong> Klasördeki <code>SaMiRa-PC-Uygulama.bat</code> dosyasını çalıştır.<br />
        <strong>Mobil (Aynı Wi-Fi):</strong> <code>SaMiRa-Mobil-Baslat.bat</code> dosyasını açıp ekrandaki adresi telefonunda aç ve <em>Ana Ekrana Ekle</em> seç.
      </p>

      <div class="memory-chips-wrap">
        <h4>SaMiRa'nın Hatırladığı Detaylar</h4>
        <div id="learned-memories" class="memory-chips"></div>
      </div>
    </div>
  </div>

  <script src="js/config.js?v=20"></script>
  <script src="js/store.js?v=23"></script>
  <script src="js/orb.js?v=20"></script>
  <script src="js/voice.js?v=20"></script>
  <script src="js/commands.js?v=23"></script>
  <script src="js/agent.js?v=23"></script>
  <script src="js/notes.js?v=20"></script>
  <script src="js/coach.js?v=20"></script>
  <script src="js/period.js?v=20"></script>
  <script src="js/tarot.js?v=20"></script>
  <script src="js/horoscope.js?v=20"></script>
  <script src="js/games.js?v=22"></script>
  <script src="js/capsule.js?v=23"></script>
  <script src="js/dreams.js?v=23"></script>
  <script src="js/wheel.js?v=23"></script>
  <script src="js/vision.js?v=23"></script>
  <script src="js/notifications.js?v=23"></script>
  <script src="js/alterego_quiz.js?v=20"></script>
  <script src="js/modules.js?v=23"></script>
  <script src="js/app.js?v=23"></script>
</body>
</html>

```

---

## 11. Ana Görünüm & Animasyonlar (css/style.css)
- **Dosya Yolu:** `css/style.css` (1636 satır)
- **Günlük Hayat Benzetmesi:** Evin boyası, ışıkları, mobilyalarının rengi ve düzenidir.
- **Neden Yaptık?** Çizdiğin siyah arka plan + kırmızı–mor neon halka, cam efektli kartlar, butonlar, Regl Takvimi’nin pembe teması, 3D dönen Tarot kartları, Alter Ego, Notlarım ve Ajanda stillerini oluşturur.
- **Nasıl Çalışır?** :root içinde renk değişkenleri tanımlanır; @keyframes ile dönme/parlama/karıştırma animasyonları, @media ile mobil ekran uyumu yapılır.

```css
:root {
  --bg-black: #050508;
  --bg-surface: rgba(18, 16, 26, 0.85);
  --bg-card: rgba(24, 20, 36, 0.72);
  --border-subtle: rgba(255, 255, 255, 0.1);
  --accent-red: #ff1e56;
  --accent-purple: #8a2be2;
  --accent-grad: linear-gradient(135deg, var(--accent-red), var(--accent-purple));
  --text-main: #f4f4f8;
  --text-muted: #9b97b0;
  --shadow-glow: 0 0 36px rgba(255, 30, 86, 0.25), 0 0 72px rgba(138, 43, 226, 0.22);
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html, body {
  min-height: 100%;
  background: radial-gradient(circle at 50% 45%, #12091a 0%, var(--bg-black) 65%);
  background-color: var(--bg-black);
  color: var(--text-main);
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  overflow-x: hidden;
}

.hidden { display: none !important; }

/* Üst Bar */
.topbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 68px;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  z-index: 40;
  pointer-events: none;
}

.topbar > * { pointer-events: auto; }

.topbar-actions {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.icon-btn.recording {
  border-color: var(--accent-red);
  color: var(--accent-red);
  box-shadow: 0 0 18px rgba(255, 30, 86, 0.6);
}

.icon-btn {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(12, 10, 18, 0.65);
  color: var(--text-main);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  backdrop-filter: blur(10px);
  transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}

.icon-btn:hover {
  transform: scale(1.06);
  border-color: var(--accent-red);
  box-shadow: 0 0 18px rgba(255, 30, 86, 0.35);
}

.icon-btn.small {
  width: 34px;
  height: 34px;
  font-size: 14px;
}

.topbar-status {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 16px;
  border-radius: 999px;
  background: rgba(16, 14, 24, 0.78);
  border: 1px solid var(--border-subtle);
  backdrop-filter: blur(12px);
  font-size: 13px;
  color: var(--text-muted);
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--accent-grad);
  box-shadow: 0 0 10px var(--accent-red);
}

/* Sol Açılır Menü (Hamburger Drawer) */
.backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.65);
  backdrop-filter: blur(4px);
  z-index: 50;
}

.side-drawer {
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  width: 280px;
  background: rgba(10, 8, 16, 0.96);
  border-right: 1px solid rgba(255, 30, 86, 0.25);
  padding: 20px;
  display: flex;
  flex-direction: column;
  z-index: 60;
  transform: translateX(-105%);
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}

.side-drawer.open { transform: translateX(0); }

.drawer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--border-subtle);
}

.drawer-brand {
  font-family: 'Orbitron', sans-serif;
  font-size: 20px;
  letter-spacing: 2px;
  background: var(--accent-grad);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.drawer-menu {
  list-style: none;
  margin-top: 16px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
  overflow-y: auto;
}

.nav-item {
  width: 100%;
  text-align: left;
  padding: 11px 14px;
  border-radius: 12px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--text-muted);
  font-size: 14px;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.nav-item:hover {
  color: var(--text-main);
  background: rgba(255, 255, 255, 0.05);
}

.nav-item.active {
  color: #fff;
  background: linear-gradient(90deg, rgba(255, 30, 86, 0.22), rgba(138, 43, 226, 0.18));
  border-color: rgba(255, 30, 86, 0.4);
}

.drawer-footer {
  padding-top: 12px;
  border-top: 1px solid var(--border-subtle);
  color: var(--text-muted);
}

/* Ana Görünümler */
.app-main {
  min-height: 100vh;
  width: 100%;
}

.view {
  display: none;
  min-height: 100vh;
  padding: 84px 20px 32px;
  animation: fadeIn 0.3s ease;
}

.view.active { display: flex; }

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: translateY(0); }
}

/* 1. ANA SAYFA (SaMiRa Halkası & Haydi Başlayalım) */
.view-home {
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: 90px 20px 48px;
}

.home-center {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
  width: 100%;
}

.orb-stage {
  position: relative;
  width: min(76vw, 320px);
  height: min(76vw, 320px);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  user-select: none;
}

#orb-canvas {
  position: absolute;
  inset: -18%;
  width: 136%;
  height: 136%;
  pointer-events: none;
}

.hud-line {
  position: absolute;
  top: 50%;
  width: 24vw;
  max-width: 160px;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(255, 30, 86, 0.5), rgba(138, 43, 226, 0.65));
  pointer-events: none;
}

.hud-line-left {
  right: calc(100% + 10px);
}

.hud-line-right {
  left: calc(100% + 10px);
  background: linear-gradient(270deg, transparent, rgba(138, 43, 226, 0.5), rgba(255, 30, 86, 0.65));
}

.orb-ring {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  pointer-events: none;
}

.orb-ring-outer {
  border: 2.5px solid transparent;
  background: linear-gradient(var(--bg-black), var(--bg-black)) padding-box,
              linear-gradient(135deg, var(--accent-red), var(--accent-purple)) border-box;
  box-shadow: var(--shadow-glow), inset 0 0 40px rgba(138, 43, 226, 0.25);
  animation: spinSlow 14s linear infinite;
}

.orb-ring-inner {
  inset: 12px;
  border: 1.5px solid transparent;
  background: linear-gradient(rgba(8, 6, 14, 0.88), rgba(8, 6, 14, 0.88)) padding-box,
              linear-gradient(315deg, rgba(255, 30, 86, 0.8), rgba(138, 43, 226, 0.85)) border-box;
  transform: rotate(12deg) scaleX(1.03);
  animation: spinReverse 10s linear infinite;
}

.orb-stage.listening .orb-ring-outer {
  box-shadow: 0 0 55px rgba(255, 30, 86, 0.65), 0 0 95px rgba(138, 43, 226, 0.5);
  animation-duration: 3.5s;
}

.orb-stage.thinking .orb-ring-inner {
  animation-duration: 1.8s;
}

@keyframes spinSlow {
  to { transform: rotate(360deg); }
}

@keyframes spinReverse {
  from { transform: rotate(360deg) scaleX(1.03); }
  to { transform: rotate(0deg) scaleX(1.03); }
}

.orb-label {
  position: relative;
  z-index: 2;
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.orb-title {
  font-family: 'Orbitron', sans-serif;
  font-size: clamp(28px, 6vw, 42px);
  font-weight: 700;
  letter-spacing: 3px;
  color: #fff;
  text-shadow: 0 0 24px rgba(255, 30, 86, 0.65), 0 0 40px rgba(138, 43, 226, 0.5);
}

.orb-subtitle {
  font-size: 12px;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: var(--text-muted);
}

.home-greeting {
  color: var(--text-muted);
  font-size: 14px;
  text-align: center;
  max-width: 420px;
}

.home-bottom {
  width: 100%;
  display: flex;
  justify-content: center;
}

.btn-pill-cta {
  padding: 14px 44px;
  border-radius: 999px;
  border: 1.5px solid transparent;
  background: linear-gradient(rgba(14, 10, 22, 0.92), rgba(14, 10, 22, 0.92)) padding-box,
              var(--accent-grad) border-box;
  color: #fff;
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0.6px;
  cursor: pointer;
  box-shadow: 0 0 28px rgba(255, 30, 86, 0.25);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.btn-pill-cta:hover {
  transform: translateY(-2px) scale(1.02);
  box-shadow: 0 0 40px rgba(255, 30, 86, 0.45), 0 0 55px rgba(138, 43, 226, 0.35);
}

/* 2. SOHBET GÖRÜNÜMÜ */
.view-chat {
  justify-content: center;
  padding-bottom: 20px;
}

.chat-shell {
  width: 100%;
  max-width: 820px;
  height: calc(100vh - 108px);
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.chat-orb-header {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 18px;
  border-radius: 18px;
  background: var(--bg-card);
  border: 1px solid var(--border-subtle);
  backdrop-filter: blur(14px);
}

.mini-orb-wrap {
  position: relative;
  width: 54px;
  height: 54px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  cursor: pointer;
}

.mini-orb-ring {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 2px solid transparent;
  background: linear-gradient(var(--bg-black), var(--bg-black)) padding-box,
              var(--accent-grad) border-box;
  box-shadow: 0 0 18px rgba(255, 30, 86, 0.4);
  animation: spinSlow 8s linear infinite;
}

.mini-orb-wrap.active .mini-orb-ring {
  animation-duration: 1.5s;
  box-shadow: 0 0 28px rgba(255, 30, 86, 0.8);
}

.mini-orb-text {
  position: relative;
  font-family: 'Orbitron', sans-serif;
  font-size: 9px;
  letter-spacing: 0.5px;
}

.chat-meta { flex: 1; }
.chat-meta h2 { font-size: 16px; font-weight: 600; }
.chat-meta p { font-size: 12px; color: var(--text-muted); margin-top: 2px; }

.quick-prompts {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding-bottom: 2px;
}

.chip {
  white-space: nowrap;
  padding: 7px 13px;
  border-radius: 999px;
  border: 1px solid rgba(255, 30, 86, 0.35);
  background: rgba(255, 30, 86, 0.08);
  color: #f4d8e6;
  font-size: 12px;
  cursor: pointer;
  transition: background 0.2s ease;
}

.chip:hover { background: rgba(255, 30, 86, 0.22); }

.chat-messages {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
  border-radius: 18px;
  background: rgba(12, 10, 18, 0.72);
  border: 1px solid var(--border-subtle);
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.msg {
  max-width: 82%;
  padding: 12px 16px;
  border-radius: 16px;
  font-size: 14px;
  line-height: 1.55;
  white-space: pre-wrap;
}

.msg.user {
  align-self: flex-end;
  background: linear-gradient(135deg, rgba(255, 30, 86, 0.3), rgba(138, 43, 226, 0.32));
  border: 1px solid rgba(255, 30, 86, 0.4);
  border-bottom-right-radius: 4px;
}

.msg.assistant {
  align-self: flex-start;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--border-subtle);
  border-bottom-left-radius: 4px;
}

.msg-action-badge {
  display: inline-block;
  margin-top: 6px;
  font-size: 11px;
  color: #ffb3c9;
  background: rgba(255, 30, 86, 0.14);
  padding: 3px 8px;
  border-radius: 8px;
}

.chat-input-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border-radius: 999px;
  background: var(--bg-card);
  border: 1px solid rgba(255, 30, 86, 0.3);
}

.chat-input-bar input {
  flex: 1;
  background: transparent;
  border: none;
  outline: none;
  color: var(--text-main);
  font-size: 14px;
  padding: 6px 8px;
}

.mic-btn.recording {
  border-color: var(--accent-red);
  color: var(--accent-red);
  box-shadow: 0 0 18px rgba(255, 30, 86, 0.6);
}

.tts-btn:not(.active) { opacity: 0.45; }

.btn-send {
  padding: 10px 20px;
  border-radius: 999px;
  border: none;
  background: var(--accent-grad);
  color: #fff;
  font-weight: 600;
  font-size: 13px;
  cursor: pointer;
}

/* ORTAK PANEL & MODÜL KARTLARI */
.view-panel { justify-content: center; }

.panel-container {
  width: 100%;
  max-width: 920px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.panel-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.panel-header h2 {
  font-family: 'Orbitron', sans-serif;
  font-size: 22px;
  letter-spacing: 1px;
}

.panel-sub { font-size: 13px; color: var(--text-muted); margin-top: 4px; }

.glass-card {
  background: var(--bg-card);
  border: 1px solid var(--border-subtle);
  border-radius: 18px;
  padding: 18px;
  backdrop-filter: blur(14px);
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.span-2 { grid-column: span 2; }

.inline-form {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.inline-form .input-dark { flex: 1; min-width: 160px; }

.input-dark {
  width: 100%;
  padding: 11px 14px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(8, 7, 14, 0.8);
  color: var(--text-main);
  font-family: inherit;
  font-size: 14px;
  outline: none;
}

.input-dark:focus { border-color: var(--accent-red); }

.color-input { height: 42px; padding: 4px 8px; cursor: pointer; }

.field-label {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 12px;
  color: var(--text-muted);
}

.btn-primary {
  padding: 11px 20px;
  border-radius: 12px;
  border: none;
  background: var(--accent-grad);
  color: #fff;
  font-weight: 600;
  cursor: pointer;
}

.btn-ghost {
  padding: 9px 14px;
  border-radius: 10px;
  border: 1px solid var(--border-subtle);
  background: rgba(255, 255, 255, 0.04);
  color: var(--text-main);
  cursor: pointer;
  font-size: 13px;
}

.btn-danger {
  padding: 6px 10px;
  border-radius: 8px;
  border: 1px solid rgba(255, 30, 86, 0.4);
  background: rgba(255, 30, 86, 0.12);
  color: #ff9ab2;
  cursor: pointer;
  font-size: 12px;
}

.cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 14px;
}

.cards-grid.two-col { grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); }

.stack-list { display: flex; flex-direction: column; gap: 10px; }

.item-card {
  background: var(--bg-card);
  border: 1px solid var(--border-subtle);
  border-radius: 14px;
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.item-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.tag {
  font-size: 11px;
  padding: 3px 9px;
  border-radius: 999px;
  background: rgba(138, 43, 226, 0.22);
  border: 1px solid rgba(138, 43, 226, 0.4);
  color: #dec8ff;
}

/* Hayat Koçu İlerleme Çubuğu */
.progress-bar-track {
  width: 100%;
  height: 10px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  overflow: hidden;
}

.progress-bar-fill {
  height: 100%;
  width: 0%;
  background: var(--accent-grad);
  transition: width 0.35s ease;
}

.task-done { text-decoration: line-through; color: var(--text-muted); }

/* Regl Özet Kutuları */
.stats-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 12px;
}

.stat-box {
  background: var(--bg-card);
  border: 1px solid rgba(255, 30, 86, 0.28);
  border-radius: 14px;
  padding: 14px;
}

.stat-box small { color: var(--text-muted); display: block; font-size: 12px; }
.stat-box strong { font-size: 18px; margin-top: 4px; display: block; }

/* Fal & 3D Canlı Tarot */
.center-card { text-align: center; display: flex; flex-direction: column; align-items: center; gap: 16px; }

.tarot-stage-card {
  position: relative;
  overflow: hidden;
  background: radial-gradient(circle at 20% 20%, rgba(255, 30, 86, 0.18), transparent 45%),
              radial-gradient(circle at 80% 30%, rgba(138, 43, 226, 0.24), transparent 50%),
              radial-gradient(circle at 50% 90%, rgba(0, 210, 255, 0.16), transparent 50%),
              rgba(14, 10, 26, 0.9);
  border: 1px solid rgba(199, 125, 255, 0.4);
}

.tarot-status-text {
  font-size: 13.5px;
  color: #f0dcff;
  letter-spacing: 0.3px;
}

/* İnteraktif 3D Yelpaze (Fan) Karıştırma & Kart Seçimi */
.tarot-fan-spread {
  width: 100%;
  min-height: 170px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px;
  padding: 18px 8px 12px;
  perspective: 1000px;
}

.tarot-pick-card {
  position: relative;
  width: 78px;
  height: 122px;
  border-radius: 12px;
  border: 1.5px solid rgba(255, 215, 130, 0.65);
  background: linear-gradient(145deg, #1b0933, #5a189a, #ff1e56);
  background-size: 200% 200%;
  animation: tarotShimmer 4s ease infinite;
  color: #ffe29a;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  cursor: pointer;
  transform: translateY(var(--drop, 0px)) rotate(var(--angle, 0deg));
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.5), 0 0 16px rgba(138, 43, 226, 0.35);
  transition: transform 0.32s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.25s ease, opacity 0.3s ease;
}

.tarot-pick-card:hover:not(:disabled) {
  transform: translateY(calc(var(--drop, 0px) - 22px)) rotate(0deg) scale(1.12);
  box-shadow: 0 18px 34px rgba(255, 30, 86, 0.5), 0 0 26px rgba(255, 215, 130, 0.7);
  z-index: 5;
}

.tarot-pick-card.shuffling {
  animation: tarotRiffle 0.9s cubic-bezier(0.45, 0.05, 0.55, 0.95) both;
  animation-delay: calc(var(--i, 0) * 45ms);
}

.tarot-pick-card.picked {
  opacity: 0.16;
  transform: translateY(-28px) scale(0.84);
  cursor: default;
}

.pick-star {
  font-size: 26px;
  text-shadow: 0 0 14px rgba(255, 215, 130, 0.9);
}

.pick-num {
  font-family: 'Orbitron', sans-serif;
  font-size: 11px;
  opacity: 0.85;
}

@keyframes tarotRiffle {
  0% { transform: translateX(0) translateY(0) rotateY(0deg) scale(0.85); }
  35% { transform: translateX(calc((var(--i, 0) - 4) * -18px)) translateY(-18px) rotateY(180deg) scale(0.95); }
  70% { transform: translateX(calc((var(--i, 0) - 4) * 14px)) translateY(10px) rotateY(360deg) scale(1.04); }
  100% { transform: translateY(var(--drop, 0px)) rotate(var(--angle, 0deg)) rotateY(360deg) scale(1); }
}

.tarot-placeholder {
  width: 100%;
  max-width: 245px;
  height: 340px;
  border-radius: 18px;
  border: 1.5px dashed rgba(255, 215, 130, 0.35);
  background: rgba(255, 255, 255, 0.03);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  color: var(--text-muted);
}

.tarot-placeholder span {
  font-size: 28px;
  color: rgba(255, 215, 130, 0.5);
}

.tarot-card {
  width: 100%;
  max-width: 245px;
  height: 340px;
  perspective: 1200px;
  cursor: pointer;
}

.tarot-card:hover .tarot-card-inner {
  transform: rotateY(180deg) translateY(-6px) rotateX(4deg);
}

.tarot-card:not(.flipped):hover .tarot-card-inner {
  transform: translateY(-6px) rotateX(6deg);
}

.tarot-cards-grid {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  gap: 18px;
  margin-top: 8px;
}

.tarot-slot {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.tarot-pos-label {
  font-size: 11px;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: #e4c1ff;
}

.tarot-card {
  width: 100%;
  max-width: 245px;
  height: 330px;
  perspective: 1100px;
  cursor: pointer;
}

.tarot-card-inner {
  position: relative;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  transition: transform 0.85s cubic-bezier(0.22, 1, 0.36, 1);
}

.tarot-card.flipped .tarot-card-inner {
  transform: rotateY(180deg);
}

.tarot-face {
  position: absolute;
  inset: 0;
  border-radius: 18px;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  padding: 16px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  border: 1.5px solid rgba(255, 255, 255, 0.28);
  box-shadow: 0 12px 34px rgba(0, 0, 0, 0.45), 0 0 28px color-mix(in srgb, var(--card-glow, #8a2be2) 40%, transparent);
}

.tarot-back {
  background: linear-gradient(135deg, #1b0933, #3a0ca3, #ff1e56);
  background-size: 200% 200%;
  animation: tarotShimmer 5s ease infinite;
  align-items: center;
  justify-content: center;
}

.tarot-back-ornament {
  width: 84%;
  height: 88%;
  border-radius: 12px;
  border: 1px dashed rgba(255, 215, 130, 0.65);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  color: #ffe29a;
}

.tarot-back-star {
  font-size: 42px;
  text-shadow: 0 0 22px rgba(255, 215, 130, 0.85);
  animation: pulseStar 2.2s ease-in-out infinite;
}

.tarot-front {
  transform: rotateY(180deg);
  color: #fff;
  text-shadow: 0 1px 6px rgba(0, 0, 0, 0.45);
}

.tarot-front-top {
  display: flex;
  justify-content: space-between;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 1px;
  text-transform: uppercase;
  opacity: 0.92;
}

.tarot-symbol {
  font-size: 62px;
  line-height: 1;
  margin: 6px 0;
  filter: drop-shadow(0 0 18px rgba(255, 255, 255, 0.7));
}

.tarot-front-bottom {
  background: rgba(10, 6, 20, 0.56);
  backdrop-filter: blur(8px);
  border-radius: 12px;
  padding: 10px 12px;
  border: 1px solid rgba(255, 255, 255, 0.16);
}

.tarot-front-bottom h4 {
  font-family: 'Orbitron', sans-serif;
  font-size: 14px;
  margin-bottom: 4px;
}

.tarot-front-bottom p {
  font-size: 12px;
  line-height: 1.45;
  color: #f4ecff;
}

.tarot-result {
  width: 100%;
  max-width: 760px;
  padding: 16px 20px;
  border-radius: 16px;
  border: 1px solid rgba(255, 215, 130, 0.35);
  background: rgba(20, 12, 36, 0.75);
}

@keyframes tarotShimmer {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

@keyframes pulseStar {
  0%, 100% { transform: scale(1); opacity: 0.85; }
  50% { transform: scale(1.16); opacity: 1; }
}

.game-feedback { margin-top: 12px; font-size: 14px; color: #ffb3c9; }

.memory-board {
  margin-top: 12px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}

.memory-tile {
  aspect-ratio: 1;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.05);
  color: #fff;
  font-size: 20px;
  cursor: pointer;
}

.memory-tile.open, .memory-tile.matched {
  background: linear-gradient(135deg, rgba(255, 30, 86, 0.3), rgba(138, 43, 226, 0.35));
  border-color: var(--accent-red);
}

/* Modal */
.modal {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.72);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  z-index: 80;
}

.modal-card {
  width: 100%;
  max-width: 480px;
  max-height: 90vh;
  overflow-y: auto;
}

.memory-chips-wrap { margin-top: 16px; }
.memory-chips-wrap h4 { font-size: 13px; color: var(--text-muted); margin-bottom: 8px; }
.memory-chips { display: flex; flex-wrap: wrap; gap: 6px; }

.toggle-row {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  color: var(--text-main);
  cursor: pointer;
}

input[type="range"] {
  accent-color: var(--accent-red);
  width: 100%;
  cursor: pointer;
}

/* Alter Ego Testi & Yol Haritası */
.small-cta {
  padding: 10px 22px;
  font-size: 13px;
}

.quiz-question {
  font-size: 17px;
  font-weight: 600;
  margin-bottom: 14px;
}

.quiz-options {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 10px;
}

.quiz-option-btn {
  text-align: left;
  padding: 13px 15px;
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(255, 255, 255, 0.04);
  color: var(--text-main);
  font-size: 13.5px;
  line-height: 1.45;
  cursor: pointer;
  transition: transform 0.15s ease, border-color 0.2s ease, background 0.2s ease;
}

.quiz-option-btn:hover {
  transform: translateY(-2px);
  border-color: var(--accent-red);
  background: linear-gradient(135deg, rgba(255, 30, 86, 0.18), rgba(138, 43, 226, 0.18));
}

.roadmap-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--border-subtle);
}

.roadmap-motto {
  font-style: italic;
  color: #f3c4da;
  font-size: 13.5px;
  margin-top: 6px;
}

.roadmap-steps {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin: 14px 0;
}

.roadmap-step {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 12px 14px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--border-subtle);
  cursor: pointer;
}

.roadmap-step.done {
  opacity: 0.72;
  border-color: rgba(138, 43, 226, 0.45);
}

.roadmap-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.trait-bars {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  gap: 10px;
  margin-top: 12px;
}

.trait-row {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.small-track {
  height: 7px;
}

.micro-habit-box {
  margin-top: 12px;
  padding: 11px 14px;
  border-radius: 12px;
  background: linear-gradient(135deg, rgba(255, 30, 86, 0.14), rgba(138, 43, 226, 0.16));
  border: 1px solid rgba(255, 30, 86, 0.35);
  font-size: 13px;
  line-height: 1.5;
}

.mood-selector {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 10px;
}

.mood-btn.active {
  background: var(--accent-grad);
  color: #fff;
  border-color: transparent;
}

.backup-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 14px;
  padding-top: 12px;
  border-top: 1px solid var(--border-subtle);
}

/* Burçlar, Uyum & Mizah */
.tab-pills {
  display: flex;
  gap: 8px;
}

.tab-pills .chip.active {
  background: var(--accent-grad);
  color: #fff;
  border-color: transparent;
}

.zodiac-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(112px, 1fr));
  gap: 10px;
}

.zodiac-btn {
  padding: 11px 8px;
  border-radius: 14px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-card);
  color: var(--text-main);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  cursor: pointer;
  transition: transform 0.16s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}

.zodiac-btn:hover {
  transform: translateY(-2px);
  border-color: var(--accent-purple);
}

.zodiac-btn.active {
  background: linear-gradient(135deg, rgba(255, 30, 86, 0.28), rgba(138, 43, 226, 0.34));
  border-color: var(--accent-red);
  box-shadow: 0 0 18px rgba(255, 30, 86, 0.3);
}

.zodiac-sym {
  font-size: 22px;
}

.zodiac-btn small {
  font-size: 10px;
  color: var(--text-muted);
}

.horoscope-subgrid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 12px;
  margin-top: 12px;
}

.joke-card {
  background: linear-gradient(135deg, rgba(255, 30, 86, 0.14), rgba(138, 43, 226, 0.18));
  border-color: rgba(255, 215, 130, 0.35);
}

.joke-text {
  margin: 12px 0;
  font-size: 15px;
  line-height: 1.6;
  color: #fff3d6;
}

.compat-result {
  margin-top: 14px;
  padding-top: 14px;
  border-top: 1px solid var(--border-subtle);
}

.compat-score {
  font-family: 'Orbitron', sans-serif;
  font-size: 28px;
  font-weight: 700;
  background: var(--accent-grad);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

/* Regl Takvimi — Yumuşak Pembe / Gül Kurusu Tema */
.period-theme {
  background: radial-gradient(circle at 18% 20%, rgba(255, 118, 175, 0.16), transparent 48%),
              radial-gradient(circle at 85% 75%, rgba(217, 70, 239, 0.14), transparent 50%);
}

.period-heading {
  background: linear-gradient(135deg, #ffd1e4, #ff6ea6, #e29dff);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.period-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  border-radius: 999px;
  font-size: 12px;
  color: #ffe0ee;
  background: rgba(255, 110, 166, 0.18);
  border: 1px solid rgba(255, 166, 206, 0.45);
}

.period-hero-card {
  background: linear-gradient(135deg, rgba(64, 20, 48, 0.85), rgba(34, 15, 42, 0.85));
  border: 1px solid rgba(255, 150, 198, 0.38);
  box-shadow: 0 12px 32px rgba(255, 92, 160, 0.12);
}

.period-hero-inner {
  display: flex;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
}

.period-ring {
  width: 96px;
  height: 96px;
  border-radius: 50%;
  background: conic-gradient(#ff6ea6 0 var(--cycle-pct, 25%), rgba(255, 182, 213, 0.16) var(--cycle-pct, 25%) 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 0 24px rgba(255, 110, 166, 0.28);
}

.period-ring-core {
  width: 78px;
  height: 78px;
  border-radius: 50%;
  background: #1b0c1c;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #ffd7e8;
}

.period-ring-core strong { font-size: 16px; }
.period-ring-core small { font-size: 11px; color: #e2a9c4; }

.period-hero-copy { flex: 1; min-width: 220px; }
.period-hero-copy h3 { margin: 8px 0 4px; color: #ffe7f1; }

.period-stat {
  border-color: rgba(255, 148, 196, 0.34);
  background: rgba(44, 18, 38, 0.68);
}

.period-stat small { color: #f0b6d0; }

.period-cal-card {
  background: rgba(34, 14, 32, 0.78);
  border-color: rgba(255, 148, 196, 0.32);
}

.period-cal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
  color: #ffe0ee;
  font-size: 15px;
}

.period-nav-btn {
  border-color: rgba(255, 150, 198, 0.35);
  color: #ffd1e4;
}

.period-cal-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 6px;
  text-align: center;
}

.cal-weekday {
  font-size: 11px;
  color: #e2a9c4;
  padding-bottom: 6px;
  font-weight: 600;
}

.cal-day {
  aspect-ratio: 1;
  min-height: 36px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.06);
  background: rgba(255, 255, 255, 0.03);
  color: #f6e4ee;
  font-size: 13px;
  cursor: pointer;
  transition: transform 0.15s ease, border-color 0.2s ease, background 0.2s ease;
}

.cal-day.empty {
  border: none;
  background: transparent;
  cursor: default;
}

.cal-day:hover:not(.empty) {
  transform: scale(1.06);
  border-color: #ff8dc0;
}

.cal-day.today {
  border-color: #ffd1e4;
  box-shadow: 0 0 12px rgba(255, 182, 213, 0.35);
}

.cal-day.is-period {
  background: linear-gradient(135deg, rgba(255, 77, 138, 0.72), rgba(255, 130, 178, 0.65));
  border-color: #ff9bc4;
  color: #fff;
  font-weight: 600;
}

.cal-day.is-predicted {
  background: rgba(255, 110, 166, 0.22);
  border: 1px dashed rgba(255, 150, 198, 0.8);
  color: #ffd7e8;
}

.cal-day.is-ovulation {
  background: rgba(208, 125, 255, 0.28);
  border-color: rgba(224, 168, 255, 0.7);
  color: #f5e2ff;
}

.period-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 12px;
  font-size: 12px;
  color: #e8b8ce;
}

.period-legend .dot {
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  margin-right: 5px;
  vertical-align: middle;
}

.dot-period { background: #ff5f9e; }
.dot-predicted { border: 1.5px dashed #ff9bc4; background: rgba(255, 110, 166, 0.3); }
.dot-ovulation { background: #cf82ff; }

.period-form-card {
  background: rgba(34, 14, 32, 0.76);
  border-color: rgba(255, 148, 196, 0.3);
}

.period-input:focus {
  border-color: #ff8dc0;
}

.period-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}

.period-chip {
  border-color: rgba(255, 148, 196, 0.38);
  background: rgba(255, 110, 166, 0.1);
  color: #ffd7e8;
}

.period-chip.active,
.period-chip:hover {
  background: linear-gradient(135deg, rgba(255, 92, 156, 0.45), rgba(208, 125, 255, 0.42));
}

.btn-period-primary {
  padding: 12px 20px;
  border-radius: 12px;
  border: none;
  background: linear-gradient(135deg, #ff5e9c, #c084fc);
  color: #fff;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 6px 22px rgba(255, 94, 156, 0.32);
  transition: transform 0.18s ease, box-shadow 0.2s ease;
}

.btn-period-primary:hover {
  transform: translateY(-1px);
  box-shadow: 0 10px 28px rgba(255, 94, 156, 0.45);
}

.period-entry-card {
  border-color: rgba(255, 148, 196, 0.26);
  background: rgba(36, 16, 34, 0.72);
}

/* Notlarım — Renk Vurgulu & Sabitlemeli Kartlar */
.note-card {
  border-left: 3px solid var(--note-accent, #a29bfe);
  transition: transform 0.16s ease, box-shadow 0.2s ease;
}

.note-card:hover {
  transform: translateY(-2px);
}

.note-card.pinned {
  box-shadow: 0 0 20px rgba(255, 215, 130, 0.16);
  background: linear-gradient(135deg, rgba(44, 24, 52, 0.78), rgba(24, 20, 36, 0.78));
}

.note-card-title {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.note-card-body {
  font-size: 13.5px;
  line-height: 1.55;
  color: #e6e1f2;
  white-space: pre-wrap;
}

.pin-btn {
  border: none;
  background: transparent;
  color: var(--text-muted);
  font-size: 16px;
  cursor: pointer;
  line-height: 1;
}

.pin-btn.active {
  color: #ffd166;
  text-shadow: 0 0 10px rgba(255, 209, 102, 0.6);
}

.mini-btn {
  padding: 5px 10px;
  font-size: 12px;
}

/* Hayat Koçum & Günlük Ajanda */
.coach-greeting-card {
  background: linear-gradient(135deg, rgba(255, 30, 86, 0.14), rgba(138, 43, 226, 0.2));
  border-color: rgba(255, 130, 178, 0.35);
}

.agenda-card {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.agenda-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.agenda-nav {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.agenda-date-input {
  width: auto;
  padding: 6px 10px;
  font-size: 12.5px;
}

.agenda-form {
  display: grid;
  grid-template-columns: 110px 1.2fr 1fr auto;
  gap: 8px;
}

.agenda-timeline {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.agenda-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 11px 14px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--border-subtle);
  border-left: 3px solid var(--accent-purple);
}

.agenda-item.done {
  opacity: 0.68;
}

.agenda-time {
  font-family: 'Orbitron', sans-serif;
  font-size: 12px;
  color: #ffb3c9;
  min-width: 52px;
}

.agenda-content {
  display: flex;
  align-items: center;
  gap: 10px;
  flex: 1;
  cursor: pointer;
}

.agenda-empty {
  padding: 14px;
  border-radius: 12px;
  border: 1px dashed var(--border-subtle);
  text-align: center;
}

@media (max-width: 720px) {
  .agenda-form {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .form-grid { grid-template-columns: 1fr; }
  .span-2 { grid-column: span 1; }
  .hud-line { width: 14vw; }
  .msg { max-width: 92%; }
}

```

---

## 12. Özel Modül & Oyun Temaları (css/enhancements.css)
- **Dosya Yolu:** `css/enhancements.css` (531 satır)
- **Günlük Hayat Benzetmesi:** Evdeki her odanın kendi özel ışık rengi ve dekorasyonudur.
- **Neden Yaptık?** CSS dosyasının tek bir dev yığın olmaması için sonradan eklenen bildirim paneli, sohbet araçları, 6 oyun lobisi, duygu grafiği ve 4 özgün modülün (Zaman Kapsülü, Rüya Günlüğü, Karar Çarkı, Vizyon Panosu) renkli koyu-neon temaları bu ayrı dosyadadır.
- **Nasıl Çalışır?** theme-capsule, theme-dreams, theme-wheel ve theme-vision sınıflarıyla her sayfaya kendi atmosferi verilir.

```css
/* SaMiRa v1.2 Modüler Ek Stiller (css/enhancements.css) */

/* Üst Bar Bildirim Rozeti & Paneli */
.notif-btn {
  position: relative;
}

.notif-badge {
  position: absolute;
  top: -3px;
  right: -3px;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  border-radius: 999px;
  background: var(--accent-red);
  color: #fff;
  font-size: 10px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 0 10px rgba(255, 30, 86, 0.7);
}

.notif-panel {
  position: fixed;
  top: 72px;
  right: 20px;
  width: min(330px, calc(100vw - 32px));
  z-index: 75;
  padding: 14px;
  border-color: rgba(255, 30, 86, 0.35);
}

.notif-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 10px;
}

.notif-item {
  width: 100%;
  text-align: left;
  padding: 10px 12px;
  border-radius: 12px;
  border: 1px solid var(--border-subtle);
  background: rgba(255, 255, 255, 0.04);
  color: var(--text-main);
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.notif-item:hover {
  border-color: var(--accent-red);
  background: rgba(255, 30, 86, 0.12);
}

/* Ana Sayfa Sade Özet Hapları */
.home-bottom {
  flex-direction: column;
  align-items: center;
  gap: 14px;
}

.home-summary-pills {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
}

.home-pill {
  padding: 6px 14px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(18, 14, 28, 0.65);
  color: #ded8ef;
  font-size: 12px;
  cursor: pointer;
  backdrop-filter: blur(8px);
  transition: transform 0.16s ease, border-color 0.2s ease;
}

.home-pill:hover {
  transform: translateY(-1px);
  border-color: var(--accent-purple);
}

.home-pill.pink {
  border-color: rgba(255, 148, 196, 0.38);
  color: #ffd7e8;
}

/* Sohbet Komut Rehberi & Mesaj Aksiyonları */
.voice-help-card {
  padding: 12px 16px;
  font-size: 12.5px;
  line-height: 1.55;
  color: #e6dff5;
  border-color: rgba(138, 43, 226, 0.4);
}

.voice-help-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 6px 14px;
  margin-top: 8px;
}

.msg-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-top: 8px;
  font-size: 11px;
  color: var(--text-muted);
}

.msg-tools {
  display: inline-flex;
  gap: 6px;
}

.msg-tool-btn {
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(255, 255, 255, 0.05);
  color: #e5dcf5;
  border-radius: 8px;
  padding: 2px 8px;
  font-size: 11px;
  cursor: pointer;
}

.msg-tool-btn:hover {
  border-color: var(--accent-red);
}

/* Tarot Açılım Geçmişi */
.tarot-history-card {
  text-align: left;
  width: 100%;
}

.history-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 10px;
}

.history-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--border-subtle);
}

/* Haftalık Duygu & Enerji Mini Grafiği */
.mood-chart-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 8px;
  align-items: end;
  height: 92px;
  margin-top: 14px;
  padding: 8px 6px 2px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.03);
}

.mood-bar-col {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  gap: 4px;
  height: 100%;
}

.mood-bar-fill {
  width: 100%;
  max-width: 28px;
  border-radius: 8px 8px 4px 4px;
  background: var(--accent-grad);
  min-height: 8px;
  transition: height 0.3s ease;
}

.mood-bar-fill.empty {
  background: rgba(255, 255, 255, 0.1);
}

.mood-bar-col small {
  font-size: 10px;
  color: var(--text-muted);
}

/* Oyunlar 6 Kartlı Lobi & Ayrı Oyun Sayfaları */
.games-hub-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 14px;
}

.game-hub-card {
  text-align: left;
  padding: 18px;
  border-radius: 18px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-card);
  color: var(--text-main);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  cursor: pointer;
  backdrop-filter: blur(12px);
  transition: transform 0.18s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}

.game-hub-card:hover {
  transform: translateY(-3px);
  border-color: var(--accent-red);
  box-shadow: 0 10px 26px rgba(255, 30, 86, 0.22);
}

.game-hub-icon {
  font-size: 28px;
  background: var(--accent-grad);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.game-stage-bar {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 14px;
}

.game-panel {
  display: none;
}

.game-panel.active {
  display: block;
}

.game-panel.center-card.active {
  display: flex;
}

/* Refleks Oyunu */
.reflex-pad {
  width: min(260px, 72vw);
  height: min(260px, 72vw);
  border-radius: 50%;
  border: 3px solid rgba(255, 255, 255, 0.2);
  color: #fff;
  font-size: 17px;
  font-weight: 700;
  cursor: pointer;
  transition: transform 0.12s ease, background 0.15s ease, box-shadow 0.15s ease;
}

.reflex-pad.idle {
  background: linear-gradient(135deg, #2b1055, #8a2be2);
}

.reflex-pad.waiting {
  background: linear-gradient(135deg, #8e0e00, #ff1e56);
  box-shadow: 0 0 36px rgba(255, 30, 86, 0.5);
}

.reflex-pad.go {
  background: linear-gradient(135deg, #00b09b, #38ef7d);
  box-shadow: 0 0 46px rgba(56, 239, 125, 0.7);
  transform: scale(1.04);
}

/* 5 Harfli Kelime Avı */
.word-board {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 14px;
  align-items: center;
}

.word-row {
  display: grid;
  grid-template-columns: repeat(5, 48px);
  gap: 8px;
}

.word-cell {
  width: 48px;
  height: 48px;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(255, 255, 255, 0.04);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Orbitron', sans-serif;
  font-size: 18px;
  font-weight: 700;
  text-transform: uppercase;
}

.word-cell.correct {
  background: rgba(56, 239, 125, 0.45);
  border-color: #38ef7d;
}

.word-cell.present {
  background: rgba(255, 209, 102, 0.4);
  border-color: #ffd166;
}

.word-cell.absent {
  background: rgba(255, 255, 255, 0.1);
  color: var(--text-muted);
}

/* Taş – Kağıt – Makas */
.rps-choices {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin: 10px 0;
}

.rps-btn {
  padding: 16px 26px;
  border-radius: 16px;
  border: 1.5px solid rgba(255, 30, 86, 0.35);
  background: rgba(255, 255, 255, 0.05);
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.15s ease, border-color 0.2s ease, background 0.2s ease;
}

.rps-btn:hover {
  transform: translateY(-2px);
  border-color: var(--accent-red);
  background: linear-gradient(135deg, rgba(255, 30, 86, 0.25), rgba(138, 43, 226, 0.28));
}

/* ============================================
   4 Özgün Modül İçin Koyu Neon Ambiyans Temaları
   ============================================ */

/* Zaman Kapsülü — Gece Mavisi, Zümrüt & Altın Mühür */
.theme-capsule {
  background: radial-gradient(circle at 15% 22%, rgba(56, 239, 125, 0.14), transparent 46%),
              radial-gradient(circle at 86% 78%, rgba(255, 209, 102, 0.14), transparent 48%),
              radial-gradient(circle at 50% 50%, rgba(106, 17, 203, 0.12), transparent 60%);
}

.theme-capsule h2 {
  background: linear-gradient(135deg, #ffe29a, #38ef7d, #70e1f5);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.theme-capsule .glass-card {
  border-color: rgba(112, 225, 245, 0.24);
  background: linear-gradient(145deg, rgba(16, 28, 36, 0.78), rgba(22, 16, 38, 0.8));
}

.theme-capsule .chip:hover {
  background: linear-gradient(135deg, rgba(56, 239, 125, 0.28), rgba(255, 209, 102, 0.24));
  border-color: #38ef7d;
}

.capsule-card.locked {
  border-left: 3.5px solid #ffd166;
  background: linear-gradient(135deg, rgba(56, 32, 72, 0.72), rgba(18, 22, 38, 0.85));
  box-shadow: 0 8px 26px rgba(255, 209, 102, 0.1);
}

.capsule-card.unlocked {
  border-left: 3.5px solid #38ef7d;
  background: linear-gradient(135deg, rgba(14, 52, 44, 0.76), rgba(22, 18, 42, 0.84));
  box-shadow: 0 0 28px rgba(56, 239, 125, 0.22);
}

/* Rüya Günlüğü — Aurora Lavanta, Gece İndigosu & Yıldız Tozu */
.theme-dreams {
  background: radial-gradient(circle at 20% 18%, rgba(192, 132, 252, 0.2), transparent 48%),
              radial-gradient(circle at 82% 28%, rgba(96, 165, 250, 0.16), transparent 46%),
              radial-gradient(circle at 50% 85%, rgba(244, 114, 182, 0.14), transparent 52%);
}

.theme-dreams h2 {
  background: linear-gradient(135deg, #f5d0fe, #a78bfa, #60a5fa);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.theme-dreams .glass-card {
  border-color: rgba(167, 139, 250, 0.3);
  background: linear-gradient(145deg, rgba(28, 18, 56, 0.78), rgba(16, 22, 48, 0.82));
}

.dream-card {
  border-left: 3.5px solid #c084fc;
  background: linear-gradient(135deg, rgba(46, 24, 78, 0.78), rgba(18, 24, 54, 0.84));
  box-shadow: 0 8px 28px rgba(167, 139, 250, 0.14);
}

.dream-card .chip {
  border-color: rgba(192, 132, 252, 0.45);
  background: rgba(139, 92, 246, 0.18);
  color: #f3e8ff;
}

/* Neon Karar Çarkı — Kızıl, Fuşya & Elektrik Kehribar */
.theme-wheel {
  background: radial-gradient(circle at 50% 42%, rgba(255, 30, 86, 0.2), transparent 52%),
              radial-gradient(circle at 18% 76%, rgba(255, 209, 102, 0.14), transparent 44%),
              radial-gradient(circle at 86% 22%, rgba(217, 70, 239, 0.18), transparent 46%);
}

.theme-wheel h2 {
  background: linear-gradient(135deg, #ffd166, #ff4d8d, #c084fc);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.wheel-stage-card {
  border: 1px solid rgba(255, 110, 166, 0.38);
  background: radial-gradient(circle at 50% 45%, rgba(255, 30, 86, 0.16), rgba(20, 12, 34, 0.88) 70%);
  box-shadow: 0 12px 40px rgba(255, 30, 86, 0.18), 0 0 60px rgba(138, 43, 226, 0.14);
}

.wheel-wrap {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-top: 8px;
}

.wheel-pointer {
  position: absolute;
  top: -10px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 26px;
  color: #ffd166;
  text-shadow: 0 0 16px rgba(255, 209, 102, 0.95);
  z-index: 3;
}

#wheel-canvas {
  max-width: 100%;
  height: auto;
  filter: drop-shadow(0 0 32px rgba(255, 30, 86, 0.38));
}

.wheel-result {
  font-size: 16.5px;
  font-weight: 700;
  color: #ffe29a;
  text-shadow: 0 0 14px rgba(255, 209, 102, 0.45);
}

/* Vizyon Panosu — Pembe Altın, Mercan & Mor Işıltı */
.theme-vision {
  background: radial-gradient(circle at 18% 25%, rgba(255, 110, 166, 0.18), transparent 46%),
              radial-gradient(circle at 82% 72%, rgba(251, 191, 36, 0.14), transparent 46%),
              radial-gradient(circle at 52% 45%, rgba(168, 85, 247, 0.14), transparent 55%);
}

.theme-vision h2 {
  background: linear-gradient(135deg, #ffd7e8, #ff6ea6, #fbbf24);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.theme-vision .glass-card {
  border-color: rgba(255, 150, 198, 0.3);
  background: linear-gradient(145deg, rgba(44, 18, 42, 0.78), rgba(26, 16, 40, 0.82));
}

.vision-card {
  border-radius: 18px;
  border: 1px solid rgba(255, 255, 255, 0.22);
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-height: 155px;
  justify-content: space-between;
  backdrop-filter: blur(12px);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.35), 0 0 22px rgba(255, 110, 166, 0.14);
  transition: transform 0.2s ease, box-shadow 0.25s ease;
}

.vision-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 14px 34px rgba(0, 0, 0, 0.42), 0 0 30px rgba(192, 132, 252, 0.28);
}

.vision-text {
  font-size: 15.5px;
  line-height: 1.62;
  font-style: italic;
  color: #fff;
  text-shadow: 0 1px 6px rgba(0, 0, 0, 0.35);
}

```

---

## 13. Ön Yüz Ayar Dosyası (js/config.js)
- **Dosya Yolu:** `js/config.js` (9 satır)
- **Günlük Hayat Benzetmesi:** Kapıdaki isim tabelasıdır — içinde asla evin anahtarı durmaz.
- **Neden Yaptık?** Güvenlik kuralı gereği API anahtarı burada tutulmaz; yalnızca uygulamanın temel genel adı yer alır.
- **Nasıl Çalışır?** window.SAMIRA_CONFIG nesnesini tanımlar.

```javascript
/**
 * SaMiRa Ön Yüz Ayarları
 * Güvenlik nedeniyle API anahtarı kesinlikle burada tutulmaz;
 * yalnızca backend (.env -> server.js) içinde korunur.
 */
window.SAMIRA_CONFIG = {
  APP_NAME: 'SaMiRa'
};

```

---

## 14. Merkezi Hafıza & Kayıt Defteri (js/store.js)
- **Dosya Yolu:** `js/store.js` (603 satır)
- **Günlük Hayat Benzetmesi:** Bütün uygulamanın ortak defteridir. Not, görev, regl kaydı, rüya veya oyun rekoru fark etmeksizin her şey buraya yazılır ve buradan okunur.
- **Neden Yaptık?** Veriler tek bir yerde (Single Source of Truth) tutulduğunda hiçbir ekran birbirinden farklı bilgi göstermez; sayfa yenilense bile bilgiler tarayıcı hafızasında (localStorage) kalır.
- **Nasıl Çalışır?** add/update/delete fonksiyonlarını sunar, eski verileri bozmadan yeni alanları ekler, JSON yedek alıp geri yüklerken zararlı renk/ID değerlerini temizler.

```javascript
/**
 * SaMiRa Veri & Kalıcı Hafıza Yönetimi (LocalStorage)
 * Tüm modüllerin verilerini tek merkezden okuyup kaydeder.
 */
(function () {
  const STORAGE_KEY = 'samira_v1_state';

  const DEFAULT_STATE = {
    profile: {
      name: '',
      bioMemory: '',
      learnedMemories: []
    },
    zeroCostLock: false,
    ttsEnabled: true,
    voiceSettings: {
      engine: 'browser', // 'browser' | 'openai'
      preset: 'game_femme', // 'game_femme' | 'warm' | 'crisp'
      browserVoiceURI: '',
      openaiVoice: 'shimmer',
      rate: 0.92,
      pitch: 0.88,
      handsFree: false
    },
    activeAlterEgoId: 'default',
    alterEgoRoadmap: null,
    alterEgos: [
      {
        id: 'default',
        name: 'SaMiRa',
        color: '#ff1e56',
        prompt: 'Sen SaMiRa adında samimi, zeki, destekleyici ve pratik bir kişisel dijital arkadaşsın.',
        builtIn: true
      },
      {
        id: 'mentor',
        name: 'Bilge Mentor',
        color: '#8a2be2',
        prompt: 'Sen sakin, vizyoner ve motive edici bir yaşam ve kariyer koçusun. Net adımlar önerirsin.',
        builtIn: true
      },
      {
        id: 'funny',
        name: 'Neşeli Dost',
        color: '#ff4d94',
        prompt: 'Sen esprili, enerjik ve kullanıcının moralini her zaman yükselten yakın bir arkadaşsın.',
        builtIn: true
      }
    ],
    notes: [
      {
        id: 'n1',
        title: 'SaMiRa Projesine Hoş Geldin',
        tag: 'Proje',
        body: 'Sohbet ekranından "Not ekle: ..." diyerek bana doğrudan not kaydettirebilirsin.',
        createdAt: new Date().toLocaleDateString('tr-TR')
      }
    ],
    tasks: [
      {
        id: 't1',
        title: 'SaMiRa ile ilk sohbeti başlat',
        category: 'Günlük',
        done: false
      }
    ],
    periods: [],
    moods: [],
    agenda: [],
    tarotHistory: [],
    gameScores: {
      guessBest: null,
      memoryBest: null,
      quizBest: null,
      reflexBest: null,
      wordWins: 0,
      rpsStreakBest: 0
    },
    capsules: [],
    dreams: [],
    wheelOptions: ['Kahve molası', '25 dk ders', 'Kısa yürüyüş', 'Müzik dinle', 'Film izle', 'Notlarını düzenle'],
    visionItems: [
      {
        id: 'v1',
        category: 'Olumlama',
        text: 'Her küçük adım beni hayalini kurduğum güçlü ve huzurlu versiyonuma yaklaştırıyor.',
        theme: 'crimson'
      }
    ],
    chatHistory: []
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      const parsedVoice = parsed.voiceSettings || {};
      const voiceSettings = parsedVoice.preset
        ? { ...DEFAULT_STATE.voiceSettings, ...parsedVoice }
        : { ...DEFAULT_STATE.voiceSettings };
      const alterEgos = Array.isArray(parsed.alterEgos)
        ? parsed.alterEgos.map((e) => (e.id === 'default' ? { ...e, name: 'SaMiRa' } : e))
        : structuredClone(DEFAULT_STATE.alterEgos);
      const parsedNotes = Array.isArray(parsed.notes)
        ? parsed.notes.map((n) => ({ pinned: false, ...n }))
        : structuredClone(DEFAULT_STATE.notes);
      return {
        ...structuredClone(DEFAULT_STATE),
        ...parsed,
        notes: parsedNotes,
        agenda: Array.isArray(parsed.agenda) ? parsed.agenda : [],
        tarotHistory: Array.isArray(parsed.tarotHistory) ? parsed.tarotHistory : [],
        capsules: Array.isArray(parsed.capsules) ? parsed.capsules : [],
        dreams: Array.isArray(parsed.dreams) ? parsed.dreams : [],
        wheelOptions: Array.isArray(parsed.wheelOptions) && parsed.wheelOptions.length ? parsed.wheelOptions : structuredClone(DEFAULT_STATE.wheelOptions),
        visionItems: Array.isArray(parsed.visionItems) ? parsed.visionItems : structuredClone(DEFAULT_STATE.visionItems),
        gameScores: { ...DEFAULT_STATE.gameScores, ...(parsed.gameScores || {}) },
        alterEgos,
        profile: { ...DEFAULT_STATE.profile, ...(parsed.profile || {}) },
        voiceSettings
      };
    } catch {
      return structuredClone(DEFAULT_STATE);
    }
  }

  let state = loadState();

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function uid(prefix) {
    return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  }

  window.SaMiRaStore = {
    getState: () => state,
    saveState,

    updateProfile(patch) {
      state.profile = { ...state.profile, ...patch };
      saveState();
    },

    updateVoiceSettings(patch) {
      state.voiceSettings = { ...state.voiceSettings, ...patch };
      saveState();
    },

    addLearnedMemory(fact) {
      const clean = String(fact || '').trim();
      if (!clean) return false;
      if (!state.profile.learnedMemories.includes(clean)) {
        state.profile.learnedMemories.unshift(clean);
        state.profile.learnedMemories = state.profile.learnedMemories.slice(0, 20);
        saveState();
      }
      return true;
    },

    removeLearnedMemory(index) {
      state.profile.learnedMemories.splice(index, 1);
      saveState();
    },

    addNote(title, body, tag = 'Genel') {
      const note = {
        id: uid('n'),
        title: title.trim(),
        body: body.trim(),
        tag: tag.trim() || 'Genel',
        pinned: false,
        createdAt: new Date().toLocaleDateString('tr-TR')
      };
      state.notes.unshift(note);
      saveState();
      return note;
    },

    updateNote(id, patch) {
      const note = state.notes.find((n) => n.id === id);
      if (!note) return null;
      if (typeof patch.title === 'string' && patch.title.trim()) note.title = patch.title.trim();
      if (typeof patch.body === 'string' && patch.body.trim()) note.body = patch.body.trim();
      if (typeof patch.tag === 'string' && patch.tag.trim()) note.tag = patch.tag.trim();
      note.createdAt = new Date().toLocaleDateString('tr-TR');
      saveState();
      return note;
    },

    togglePinNote(id) {
      const note = state.notes.find((n) => n.id === id);
      if (!note) return null;
      note.pinned = !note.pinned;
      saveState();
      return note;
    },

    deleteNote(id) {
      state.notes = state.notes.filter((n) => n.id !== id);
      saveState();
    },

    updateNoteByKeyword(keyword, newContent) {
      const q = String(keyword || '').toLowerCase().trim();
      const note = state.notes.find(
        (n) => n.title.toLowerCase().includes(q) || n.body.toLowerCase().includes(q)
      );
      if (note && newContent.trim()) {
        note.body = newContent.trim();
        note.createdAt = new Date().toLocaleDateString('tr-TR');
        saveState();
        return note;
      }
      return null;
    },

    deleteNoteByKeyword(keyword) {
      const q = String(keyword || '').toLowerCase().trim();
      const idx = state.notes.findIndex(
        (n) => n.title.toLowerCase().includes(q) || n.body.toLowerCase().includes(q)
      );
      if (idx !== -1) {
        const [removed] = state.notes.splice(idx, 1);
        saveState();
        return removed;
      }
      return null;
    },

    addTask(title, category = 'Günlük') {
      const task = {
        id: uid('t'),
        title: title.trim(),
        category,
        done: false
      };
      state.tasks.unshift(task);
      saveState();
      return task;
    },

    toggleTask(id) {
      const t = state.tasks.find((item) => item.id === id);
      if (t) {
        t.done = !t.done;
        saveState();
      }
      return t;
    },

    completeTaskByKeyword(keyword) {
      const q = String(keyword || '').toLowerCase();
      const t = state.tasks.find((item) => !item.done && item.title.toLowerCase().includes(q));
      if (t) {
        t.done = true;
        saveState();
      }
      return t;
    },

    deleteTask(id) {
      state.tasks = state.tasks.filter((t) => t.id !== id);
      saveState();
    },

    updateTask(id, patch) {
      const task = state.tasks.find((t) => t.id === id);
      if (!task) return null;
      if (typeof patch.title === 'string' && patch.title.trim()) task.title = patch.title.trim();
      if (typeof patch.category === 'string' && patch.category.trim()) task.category = patch.category.trim();
      saveState();
      return task;
    },

    addAgendaItem(date, time, title, note = '') {
      if (!Array.isArray(state.agenda)) state.agenda = [];
      const item = {
        id: uid('ag'),
        date,
        time: time || '09:00',
        title: title.trim(),
        note: note.trim(),
        done: false
      };
      state.agenda.push(item);
      state.agenda.sort((a, b) => (a.date === b.date ? a.time.localeCompare(b.time) : a.date.localeCompare(b.date)));
      saveState();
      return item;
    },

    toggleAgendaItem(id) {
      const item = (state.agenda || []).find((a) => a.id === id);
      if (item) {
        item.done = !item.done;
        saveState();
      }
      return item;
    },

    deleteAgendaItem(id) {
      state.agenda = (state.agenda || []).filter((a) => a.id !== id);
      saveState();
    },

    updateTaskByKeyword(keyword, newTitle) {
      const q = String(keyword || '').toLowerCase().trim();
      const task = state.tasks.find((t) => t.title.toLowerCase().includes(q));
      if (task && newTitle.trim()) {
        task.title = newTitle.trim();
        saveState();
        return task;
      }
      return null;
    },

    deleteTaskByKeyword(keyword) {
      const q = String(keyword || '').toLowerCase().trim();
      const idx = state.tasks.findIndex((t) => t.title.toLowerCase().includes(q));
      if (idx !== -1) {
        const [removed] = state.tasks.splice(idx, 1);
        saveState();
        return removed;
      }
      return null;
    },

    addPeriod(startDate, cycleLength = 28, symptom = '') {
      const entry = {
        id: uid('p'),
        startDate,
        cycleLength: Number(cycleLength) || 28,
        symptom: symptom.trim()
      };
      state.periods.unshift(entry);
      state.periods.sort((a, b) => (a.startDate < b.startDate ? 1 : -1));
      saveState();
      return entry;
    },

    deletePeriod(id) {
      state.periods = state.periods.filter((p) => p.id !== id);
      saveState();
    },

    deleteLatestPeriod() {
      if (!state.periods.length) return null;
      const removed = state.periods.shift();
      saveState();
      return removed;
    },

    getPeriodPrediction() {
      if (!state.periods.length) return null;
      const latest = state.periods[0];
      const start = new Date(latest.startDate + 'T00:00:00');
      const next = new Date(start);
      next.setDate(next.getDate() + latest.cycleLength);
      const ovulation = new Date(next);
      ovulation.setDate(ovulation.getDate() - 14);
      const diffDays = Math.ceil((next - new Date()) / (1000 * 60 * 60 * 24));
      return {
        lastStart: latest.startDate,
        cycleLength: latest.cycleLength,
        nextDate: next.toISOString().slice(0, 10),
        ovulationDate: ovulation.toISOString().slice(0, 10),
        daysRemaining: diffDays
      };
    },

    getActiveAlterEgo() {
      return (
        state.alterEgos.find((e) => e.id === state.activeAlterEgoId) ||
        state.alterEgos[0]
      );
    },

    setActiveAlterEgo(id) {
      const found = state.alterEgos.find((e) => e.id === id);
      if (found) {
        state.activeAlterEgoId = found.id;
        saveState();
      }
      return found;
    },

    setActiveAlterEgoByName(nameQuery) {
      const q = String(nameQuery || '').toLowerCase().trim();
      const found = state.alterEgos.find((e) => e.name.toLowerCase().includes(q));
      if (found) {
        state.activeAlterEgoId = found.id;
        saveState();
      }
      return found || null;
    },

    addAlterEgo(name, prompt, color = '#ff1e56') {
      const ego = {
        id: uid('ego'),
        name: name.trim(),
        prompt: prompt.trim(),
        color,
        builtIn: false
      };
      state.alterEgos.push(ego);
      state.activeAlterEgoId = ego.id;
      saveState();
      return ego;
    },

    deleteAlterEgo(id) {
      state.alterEgos = state.alterEgos.filter((e) => e.id !== id || e.builtIn);
      if (state.activeAlterEgoId === id) {
        state.activeAlterEgoId = 'default';
      }
      saveState();
    },

    saveAlterEgoRoadmap(roadmap) {
      state.alterEgoRoadmap = roadmap;
      saveState();
      return state.alterEgoRoadmap;
    },

    toggleRoadmapStep(stepId) {
      if (!state.alterEgoRoadmap?.steps) return null;
      const step = state.alterEgoRoadmap.steps.find((s) => s.id === stepId);
      if (step) {
        step.done = !step.done;
        saveState();
      }
      return step;
    },

    clearAlterEgoRoadmap() {
      state.alterEgoRoadmap = null;
      saveState();
    },

    appendChat(role, content, actionNote = '') {
      state.chatHistory.push({
        role,
        content,
        actionNote,
        time: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })
      });
      if (state.chatHistory.length > 60) {
        state.chatHistory = state.chatHistory.slice(-60);
      }
      saveState();
    },

    clearChat() {
      state.chatHistory = [];
      saveState();
    },

    logMood(moodKey, label) {
      const now = new Date();
      const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
      if (!Array.isArray(state.moods)) state.moods = [];
      const existing = state.moods.find((m) => m.date === today);
      if (existing) {
        existing.mood = moodKey;
        existing.label = label;
      } else {
        state.moods.unshift({ date: today, mood: moodKey, label });
      }
      state.moods = state.moods.slice(0, 14);
      saveState();
      return state.moods;
    },

    addTarotHistory(entry) {
      if (!Array.isArray(state.tarotHistory)) state.tarotHistory = [];
      state.tarotHistory.unshift({
        id: uid('th'),
        date: new Date().toLocaleString('tr-TR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }),
        cards: entry.cards,
        summary: entry.summary
      });
      state.tarotHistory = state.tarotHistory.slice(0, 5);
      saveState();
      return state.tarotHistory;
    },

    recordGameScore(key, value, lowerIsBetter = true) {
      if (!state.gameScores) state.gameScores = { guessBest: null, memoryBest: null, quizBest: null };
      const current = state.gameScores[key];
      const isNewRecord =
        current === null ||
        current === undefined ||
        (lowerIsBetter ? value < current : value > current);
      if (isNewRecord) {
        state.gameScores[key] = value;
        saveState();
      }
      return { best: state.gameScores[key], isNewRecord };
    },

    addCapsule(title, body, unlockDate) {
      if (!Array.isArray(state.capsules)) state.capsules = [];
      const now = new Date();
      const createdAt = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
      const capsule = {
        id: uid('cap'),
        title: title.trim(),
        body: body.trim(),
        unlockDate,
        createdAt
      };
      state.capsules.unshift(capsule);
      saveState();
      return capsule;
    },

    deleteCapsule(id) {
      state.capsules = (state.capsules || []).filter((c) => c.id !== id);
      saveState();
    },

    addDream(title, body, symbols = [], interpretation = '') {
      if (!Array.isArray(state.dreams)) state.dreams = [];
      const now = new Date();
      const date = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
      const dream = {
        id: uid('drm'),
        date,
        title: title.trim() || 'Gece Rüyası',
        body: body.trim(),
        symbols,
        interpretation
      };
      state.dreams.unshift(dream);
      saveState();
      return dream;
    },

    deleteDream(id) {
      state.dreams = (state.dreams || []).filter((d) => d.id !== id);
      saveState();
    },

    setWheelOptions(options) {
      state.wheelOptions = options.map((s) => String(s || '').trim()).filter(Boolean).slice(0, 12);
      saveState();
      return state.wheelOptions;
    },

    addVisionItem(text, category = 'Olumlama', theme = 'crimson') {
      if (!Array.isArray(state.visionItems)) state.visionItems = [];
      const item = {
        id: uid('vis'),
        text: text.trim(),
        category,
        theme
      };
      state.visionItems.unshift(item);
      saveState();
      return item;
    },

    deleteVisionItem(id) {
      state.visionItems = (state.visionItems || []).filter((v) => v.id !== id);
      saveState();
    },

    exportBackupJson() {
      return JSON.stringify({ version: '1.3.0', exportedAt: new Date().toISOString(), data: state }, null, 2);
    },

    importBackupJson(rawText) {
      const parsed = JSON.parse(rawText);
      const payload = parsed?.data && typeof parsed.data === 'object' ? parsed.data : parsed;
      if (!payload || !Array.isArray(payload.notes) || !Array.isArray(payload.tasks)) {
        throw new Error('Geçersiz SaMiRa yedek dosyası.');
      }
      const sanitizeHex = (c, fb = '#ff1e56') => (/^#[0-9a-fA-F]{6}$/.test(String(c || '')) ? c : fb);
      const safeEgos = Array.isArray(payload.alterEgos)
        ? payload.alterEgos.map((e) => ({
            id: String(e.id || uid('ego')).replace(/[^a-zA-Z0-9_-]/g, ''),
            name: String(e.name || 'Karakter').slice(0, 80),
            prompt: String(e.prompt || '').slice(0, 600),
            color: sanitizeHex(e.color),
            builtIn: Boolean(e.builtIn)
          }))
        : structuredClone(DEFAULT_STATE.alterEgos);

      state = {
        ...structuredClone(DEFAULT_STATE),
        ...payload,
        alterEgos: safeEgos,
        profile: { ...DEFAULT_STATE.profile, ...(payload.profile || {}) },
        voiceSettings: { ...DEFAULT_STATE.voiceSettings, ...(payload.voiceSettings || {}) }
      };
      saveState();
      return state;
    }
  };
})();

```

---

## 15. Canlı Neon SaMiRa Halkası (js/orb.js)
- **Dosya Yolu:** `js/orb.js` (105 satır)
- **Günlük Hayat Benzetmesi:** SaMiRa’nın nefes alan ve sesle titreşen kalbidir.
- **Neden Yaptık?** 3D avatar yerine çizdiğin yuvarlak şeklin canlı, modern ve sese tepki veren bir enerji halkasına dönüşmesini sağlar.
- **Nasıl Çalışır?** HTML5 Canvas üzerinde saniyede 60 kez (requestAnimationFrame) sinüs/kosinüs dalgasıyla kırmızı–mor halka çizer; idle/listening/thinking/speaking durumuna göre hız ve dalga boyu değişir.

```javascript
/**
 * Dinamik SaMiRa Halkası (SaMiRa Orb)
 * Kırmızı-mor gradyan halkayı Canvas üzerinde duruma ve anlık ses seviyesine göre çizer.
 */
(function () {
  const canvas = document.getElementById('orb-canvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  const orbStage = document.getElementById('home-orb-trigger');
  const miniOrb = document.getElementById('chat-mini-orb');
  const stateText = document.getElementById('orb-state-text');

  let currentState = 'idle'; // idle | listening | thinking | speaking
  let accentPrimary = '#ff1e56';
  let accentSecondary = '#8a2be2';
  let audioLevel = 0; // 0..1 arası anlık ses genliği
  let tick = 0;

  const STATE_LABELS = {
    idle: 'Hazır',
    listening: 'Dinliyorum...',
    thinking: 'Düşünüyor...',
    speaking: 'Konuşuyor...'
  };

  function setState(nextState) {
    currentState = STATE_LABELS[nextState] ? nextState : 'idle';
    if (currentState === 'idle') audioLevel = 0;
    if (stateText) stateText.textContent = STATE_LABELS[currentState];
    if (orbStage) {
      orbStage.classList.remove('listening', 'thinking', 'speaking');
      if (currentState !== 'idle') orbStage.classList.add(currentState);
    }
    if (miniOrb) {
      miniOrb.classList.toggle('active', currentState !== 'idle');
    }
  }

  function setAudioLevel(level) {
    const clamped = Math.max(0, Math.min(1, Number(level) || 0));
    audioLevel = audioLevel * 0.65 + clamped * 0.35;
  }

  function setAccentColor(primary) {
    accentPrimary = primary || '#ff1e56';
    document.documentElement.style.setProperty('--accent-red', accentPrimary);
  }

  function drawOrb() {
    if (!ctx || !canvas) return;
    const w = canvas.width;
    const h = canvas.height;
    const cx = w / 2;
    const cy = h / 2;
    ctx.clearRect(0, 0, w, h);

    const speedMap = { idle: 0.02, listening: 0.08, thinking: 0.11, speaking: 0.09 };
    const ampMap = { idle: 4, listening: 14, thinking: 10, speaking: 18 };
    tick += speedMap[currentState] || 0.02;
    const baseAmp = ampMap[currentState] || 4;
    const amp = baseAmp + audioLevel * 22;

    const baseRadius = 152 + audioLevel * 8;
    const points = 90;

    ctx.save();
    ctx.beginPath();
    for (let i = 0; i <= points; i++) {
      const angle = (i / points) * Math.PI * 2;
      const wave =
        Math.sin(angle * 4 + tick * 2) * (amp * 0.55) +
        Math.cos(angle * 7 - tick * 3) * (amp * 0.45);
      const r = baseRadius + wave;
      const x = cx + Math.cos(angle) * r;
      const y = cy + Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();

    const grad = ctx.createLinearGradient(cx - baseRadius, cy - baseRadius, cx + baseRadius, cy + baseRadius);
    grad.addColorStop(0, accentPrimary);
    grad.addColorStop(1, accentSecondary);

    ctx.strokeStyle = grad;
    ctx.lineWidth = currentState === 'idle' ? 2 : 3.2 + audioLevel * 2;
    ctx.shadowColor = accentPrimary;
    ctx.shadowBlur = (currentState === 'idle' ? 16 : 26) + audioLevel * 18;
    ctx.stroke();
    ctx.restore();

    requestAnimationFrame(drawOrb);
  }

  if (ctx) {
    requestAnimationFrame(drawOrb);
  }

  window.SaMiRaOrb = {
    setState,
    setAudioLevel,
    setAccentColor,
    getState: () => currentState
  };
})();

```

---

## 16. Kulak ve Ağız Katmanı (js/voice.js)
- **Dosya Yolu:** `js/voice.js` (442 satır)
- **Günlük Hayat Benzetmesi:** SaMiRa’nın seni duyan kulağı (mikrofon) ve konuşan ağzıdır (hoparlör).
- **Neden Yaptık?** Söylediğin sözleri yazıya çevirir (STT), cevapları ücretsiz EmelNeural kadın sesiyle seslendirir (TTS) ve emojilerin sesli okunmasını engeller.
- **Nasıl Çalışır?** Web Speech API ile Türkçe dinleme yapar, Web Audio API ile mikrofon ses seviyesini ölçüp halkayı oynatır, stripForSpeech ile emojileri temizler ve /api/tts üzerinden ses çalar.

```javascript
/**
 * SaMiRa Tek Kadın Sesi Modülü (STT + TTS + Web Audio Canlı Ses Görselleştirici)
 * - SaMiRa için tek ve sabit bir güçlü/karizmatik kadın sesi kullanır.
 * - Öncelik sırası:
 *   1) ElevenLabs (koddan API anahtarı tanımlıysa)
 *   2) OpenAI Shimmer (koddan API anahtarı tanımlıysa)
 *   3) Tarayıcıdaki Türkçe Kadın Sesi (Microsoft Emel / Google Türkçe) — erkek seslerini (Tolga/Ahmet) seçmez.
 */
(function () {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  let recognition = null;
  let isListening = false;
  let currentAudio = null;
  let currentAudioUrl = null;
  let activeUtterance = null;
  let speakDelayTimer = null;
  const playerAudio = new Audio();
  playerAudio.preload = 'auto';

  let audioCtx = null;
  let micStream = null;
  let analyser = null;
  let rafId = null;
  let dataArray = null;

  const MALE_VOICE_PATTERN = /(tolga|ahmet|mehmet|mustafa|david|mark|george|daniel|male)/i;
  const FEMALE_TR_PATTERN = /(emel|seda|filiz|ayla|yelda|google türkçe|female)/i;

  function playChime(freq = 660, duration = 0.09) {
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.25, ctx.currentTime + duration);
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
      setTimeout(() => ctx.close().catch(() => {}), 200);
    } catch {
      // ignore
    }
  }

  function drawVisualizer(level, freqData) {
    const canvas = document.getElementById('voice-visualizer');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const bars = 36;
    const barW = (w - (bars - 1) * 4) / bars;
    const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent-red').trim() || '#ff1e56';

    const grad = ctx.createLinearGradient(0, h, w, 0);
    grad.addColorStop(0, accent);
    grad.addColorStop(1, '#8a2be2');
    ctx.fillStyle = grad;

    for (let i = 0; i < bars; i++) {
      let ratio = 0.08;
      if (freqData && freqData.length) {
        const idx = Math.floor((i / bars) * (freqData.length * 0.6));
        ratio = Math.max(0.08, freqData[idx] / 255);
      } else if (level > 0) {
        ratio = Math.max(0.1, Math.abs(Math.sin(Date.now() * 0.01 + i * 0.45)) * level);
      }
      const barH = Math.max(6, ratio * (h - 16));
      const x = i * (barW + 4);
      const y = (h - barH) / 2;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(x, y, barW, barH, 4);
      else ctx.rect(x, y, barW, barH);
      ctx.fill();
    }
  }

  async function startMicMonitor() {
    if (!navigator.mediaDevices?.getUserMedia) return;
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      audioCtx = new AudioContextClass();
      micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const source = audioCtx.createMediaStreamSource(micStream);
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 128;
      source.connect(analyser);
      dataArray = new Uint8Array(analyser.frequencyBinCount);

      const loop = () => {
        if (!analyser) return;
        analyser.getByteFrequencyData(dataArray);
        let sum = 0;
        for (let i = 0; i < dataArray.length; i++) sum += dataArray[i];
        const level = Math.min(1, sum / (dataArray.length * 140));
        window.SaMiRaOrb?.setAudioLevel(level);
        drawVisualizer(level, dataArray);
        rafId = requestAnimationFrame(loop);
      };
      loop();
    } catch {
      // ignore
    }
  }

  function stopMicMonitor() {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
    analyser = null;
    if (micStream) {
      micStream.getTracks().forEach((t) => t.stop());
      micStream = null;
    }
    if (audioCtx) {
      audioCtx.close().catch(() => {});
      audioCtx = null;
    }
    window.SaMiRaOrb?.setAudioLevel(0);
    drawVisualizer(0, null);
  }

  function getAllVoices() {
    if (!('speechSynthesis' in window)) return [];
    return window.speechSynthesis.getVoices() || [];
  }

  function findTurkishFemaleVoice() {
    const all = getAllVoices();
    const trVoices = all.filter(
      (v) =>
        v.lang.toLowerCase().startsWith('tr') ||
        v.name.toLowerCase().includes('turkish') ||
        v.name.toLowerCase().includes('türkçe')
    );
    const nonMaleTr = trVoices.filter((v) => !MALE_VOICE_PATTERN.test(v.name));
    if (!nonMaleTr.length) return null;

    return (
      nonMaleTr.find((v) => FEMALE_TR_PATTERN.test(v.name)) ||
      nonMaleTr[0]
    );
  }

  function getVoiceDiagnostics() {
    const info = window.SaMiRaAgent?.getModeInfo?.() || { localFemaleTtsReady: false, ttsReady: false, elevenReady: false, serverActive: false };
    const femaleTr = findTurkishFemaleVoice();
    return {
      hasSpeechSynthesis: 'speechSynthesis' in window,
      hasRecognition: Boolean(SpeechRecognition),
      isFileProtocol: window.location?.protocol === 'file:',
      serverActive: Boolean(info.serverActive),
      localFemaleTtsReady: Boolean(info.localFemaleTtsReady),
      cloudFemaleReady: Boolean(info.ttsReady),
      elevenReady: Boolean(info.elevenReady),
      browserFemaleVoice: femaleTr ? femaleTr.name : null
    };
  }

  function speakWithBrowserFemale(text, vs, onDone, onError) {
    if (!('speechSynthesis' in window)) {
      onError?.('Tarayıcı seslendirmeyi desteklemiyor.');
      onDone?.();
      return;
    }

    const femaleVoice = findTurkishFemaleVoice();
    if (!femaleVoice) {
      const isFile = window.location?.protocol === 'file:';
      onError?.(
        isFile
          ? 'Açık kaynak Türkçe kadın sesi (İlkiz) için klasördeki SaMiRa-Baslat.bat dosyasına çift tıklayıp http://localhost:3000 adresini aç.'
          : 'Yerel açık kaynak kadın sesi (İlkiz) henüz aktif değil; sunucuyu yeniden başlatmayı dene.'
      );
      onDone?.();
      return;
    }

    if (speakDelayTimer) clearTimeout(speakDelayTimer);
    const wasActive = window.speechSynthesis.speaking || window.speechSynthesis.pending;
    if (wasActive) window.speechSynthesis.cancel();

    const startUtterance = () => {
      try {
        window.speechSynthesis.resume();
      } catch {
        // ignore
      }

      const utter = new SpeechSynthesisUtterance(text);
      activeUtterance = utter;
      utter.voice = femaleVoice;
      utter.lang = femaleVoice.lang;
      utter.volume = 1.0;
      utter.rate = Number(vs.rate) || 0.92;
      utter.pitch = Number(vs.pitch) || 0.88;

      let speakTimer = null;
      utter.onstart = () => {
        window.SaMiRaOrb?.setState('speaking');
        speakTimer = setInterval(() => {
          const pulse = 0.25 + Math.random() * 0.55;
          window.SaMiRaOrb?.setAudioLevel(pulse);
          drawVisualizer(pulse, null);
        }, 90);
      };

      const cleanup = () => {
        if (speakTimer) clearInterval(speakTimer);
        activeUtterance = null;
        window.SaMiRaOrb?.setState('idle');
        drawVisualizer(0, null);
        onDone?.();
      };

      utter.onend = cleanup;
      utter.onerror = (ev) => {
        if (ev?.error && ev.error !== 'interrupted' && ev.error !== 'canceled') {
          onError?.(`Seslendirme hatası (${ev.error}).`);
        }
        cleanup();
      };

      window.speechSynthesis.speak(utter);
    };

    speakDelayTimer = setTimeout(startUtterance, wasActive ? 80 : 10);
  }

  async function speakWithCloudFemale(text, vs, onDone, onError) {
    const info = window.SaMiRaAgent?.getModeInfo?.() || { serverActive: false, localFemaleTtsReady: false };
    try {
      window.SaMiRaOrb?.setState('thinking');
      if (!info.serverActive || !info.localFemaleTtsReady) {
        throw new Error('Yerel İlkiz ses sunucusu aktif değil.');
      }
      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, speed: vs.rate || 0.92 })
      });

      if (!res.ok) {
        const errBody = await res.text();
        throw new Error(`Ses sunucusu hatası (${res.status}): ${errBody.slice(0, 100)}`);
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      stopSpeaking();
      currentAudioUrl = url;
      currentAudio = playerAudio;
      currentAudio.src = url;
      currentAudio.volume = 1.0;

      let timer = null;
      currentAudio.onplay = () => {
        window.SaMiRaOrb?.setState('speaking');
        timer = setInterval(() => {
          const pulse = 0.3 + Math.random() * 0.6;
          window.SaMiRaOrb?.setAudioLevel(pulse);
          drawVisualizer(pulse, null);
        }, 85);
      };
      const done = () => {
        if (timer) clearInterval(timer);
        if (currentAudioUrl) {
          URL.revokeObjectURL(currentAudioUrl);
          currentAudioUrl = null;
        }
        currentAudio = null;
        window.SaMiRaOrb?.setState('idle');
        drawVisualizer(0, null);
        onDone?.();
      };
      currentAudio.onended = done;
      currentAudio.onerror = (e) => {
        done();
        onError?.(`Ses oynatma hatası oluştu (${e?.type || 'audio'}).`);
      };
      await currentAudio.play();
    } catch (err) {
      window.SaMiRaOrb?.setState('idle');
      if (info.localFemaleTtsReady) {
        onError?.(`İlkiz sesi çalınamadı: ${err.message}`);
        onDone?.();
      } else {
        speakWithBrowserFemale(text, vs, onDone, onError);
      }
    }
  }

  const SILENT_WAV_DATA_URI = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

  function unlockPlayerAudio() {
    try {
      playerAudio.src = SILENT_WAV_DATA_URI;
      playerAudio.volume = 0;
      const p = playerAudio.play();
      if (p && p.catch) p.catch(() => {});
    } catch {
      // ignore
    }
  }

  function stripForSpeech(text) {
    return String(text || '')
      .replace(/[*#`_~]/g, '')
      .replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, '')
      .replace(/\s{2,}/g, ' ')
      .trim();
  }

  function speak(text, onDone, forceSpeak = false, onError = null) {
    const state = window.SaMiRaStore.getState();
    const cleanText = stripForSpeech(text);
    if (!cleanText || (!state.ttsEnabled && !forceSpeak)) {
      onDone?.();
      return;
    }

    const vs = state.voiceSettings || {};
    const info = window.SaMiRaAgent?.getModeInfo?.() || { ttsReady: false };
    if (info.ttsReady) {
      unlockPlayerAudio();
      speakWithCloudFemale(cleanText, vs, onDone, onError);
    } else {
      speakWithBrowserFemale(cleanText, vs, onDone, onError);
    }
  }

  function stopSpeaking() {
    if (speakDelayTimer) clearTimeout(speakDelayTimer);
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    if (currentAudio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
      currentAudio = null;
    }
    if (currentAudioUrl) {
      URL.revokeObjectURL(currentAudioUrl);
      currentAudioUrl = null;
    }
    activeUtterance = null;
    window.SaMiRaOrb?.setState('idle');
    drawVisualizer(0, null);
  }

  function startListening(onResult, onError, onStateChange, onInterim) {
    if (!SpeechRecognition) {
      onError?.('Tarayıcın ses tanımayı desteklemiyor (Edge veya Chrome kullanabilirsin).');
      return;
    }
    if (isListening && recognition) {
      recognition.stop();
      return;
    }

    stopSpeaking();
    playChime(740, 0.08);
    recognition = new SpeechRecognition();
    recognition.lang = 'tr-TR';
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      isListening = true;
      window.SaMiRaOrb?.setState('listening');
      startMicMonitor();
      onStateChange?.(true);
    };

    recognition.onresult = (event) => {
      let interim = '';
      let finalText = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const piece = event.results[i][0].transcript;
        if (event.results[i].isFinal) finalText += piece;
        else interim += piece;
      }
      if (interim) onInterim?.(interim);
      if (finalText.trim()) onResult?.(finalText.trim());
    };

    recognition.onerror = (event) => {
      const msg = event.error === 'not-allowed'
        ? 'Mikrofon izni verilmedi. Lütfen tarayıcıdan mikrofon iznini aç (veya http://localhost:3000 üzerinden aç).'
        : `Ses algılama hatası: ${event.error}`;
      onError?.(msg);
    };

    recognition.onend = () => {
      isListening = false;
      stopMicMonitor();
      window.SaMiRaOrb?.setState('idle');
      onStateChange?.(false);
    };

    recognition.start();
  }

  function stopListening() {
    if (isListening && recognition) recognition.stop();
  }

  function testVoice(onStatus, onError) {
    playChime(580, 0.08);
    const name = window.SaMiRaStore.getState().profile.name;
    const sample = name
      ? `Merhaba ${name}... Ben SaMiRa. Kontrol tamamen bende. Bugün senin için ne planlayalım?`
      : 'Merhaba... Ben SaMiRa. Kontrol tamamen bende. Senin için ne yapmamı istersin?';

    onStatus?.('SaMiRa konuşuyor...');
    speak(
      sample,
      () => onStatus?.('Hazır'),
      true,
      (err) => onError?.(err)
    );
  }

  drawVisualizer(0, null);

  window.SaMiRaVoice = {
    speak,
    stopSpeaking,
    startListening,
    stopListening,
    testVoice,
    playChime,
    getVoiceDiagnostics,
    isListening: () => isListening
  };
})();

```

---

## 17. Hızlı Sesli Komut & Tarih Beyni (js/commands.js)
- **Dosya Yolu:** `js/commands.js` (275 satır)
- **Günlük Hayat Benzetmesi:** Bir refleks gibidir; basit işleri hiç düşünmeye (API çağırmaya) gerek kalmadan anında yapar.
- **Neden Yaptık?** Sayfa geçişleri (“Notlarım’ı aç”), ekleme/düzenleme/silme (“Görevi tamamla”, “Notu düzenle”) ve “bi hafta önce regl oldum” gibi göreli tarihleri 0 maliyetle ve hatasız anlar.
- **Nasıl Çalışır?** Türkçe uyumlu düzenli ifadeler (regex) ve parseTurkishDate fonksiyonu ile yerel saate göre doğru YYYY-AA-GG tarihini hesaplar.

```javascript
/**
 * SaMiRa Sesli & Yazılı Komut Yönlendiricisi (Modüler, 0 API Maliyeti)
 * - Sayfalar arası sesli gezinme ("Notlarım'ı aç", "Ana sayfaya dön", "Alter Ego aç" vb.)
 * - Not, görev, regl takvimi ve alter ego üzerinde ekleme, düzenleme ve silme komutları
 * - Kapsam dışı güvenlik sınırı (tıbbi/psikolojik/finansal)
 */
(function () {
  const VIEW_ALIASES = [
    { view: 'home', label: 'Ana Sayfa', pattern: /(ana\s*sayfa|başlangıç|giriş\s*ekran)/i },
    { view: 'chat', label: 'Sohbet', pattern: /(sohbet|mesajlaşma|chat)/i },
    { view: 'notes', label: 'Notlarım', pattern: /(notlarım|notlara|notları|not\s*defter)/i },
    { view: 'coach', label: 'Hayat Koçum', pattern: /(hayat\s*koç|görevlerim|görevlere|hedeflerim)/i },
    { view: 'period', label: 'Regl Takvimi', pattern: /(regl\s*takvim|döngü\s*takvim|takvime|takvimi)/i },
    { view: 'alterego', label: 'Alter Ego', pattern: /(alter\s*ego|kişilik\s*test|karakter\s*test|karakterler)/i },
    { view: 'fortune', label: 'Fal Köşesi', pattern: /(fal\s*köşe|fal\s*bak|tarot)/i },
    { view: 'astronomy', label: 'Burçlar & Gökyüzü', pattern: /(astronomi|burç|burçlar|gökyüzü|gezegenler|ay\s*evresi)/i },
    { view: 'games', label: 'Oyunlar', pattern: /(oyunlar|oyuna|oyunu)/i },
    { view: 'capsule', label: 'Zaman Kapsülü', pattern: /(zaman\s*kapsül|geleceğe\s*mektup|kapsül)/i },
    { view: 'dreams', label: 'Rüya Günlüğü', pattern: /(rüya\s*günlüğ|rüyalarım|rüya\s*yorum)/i },
    { view: 'wheel', label: 'Karar Çarkı', pattern: /(karar\s*çark|çarkı|çark)/i },
    { view: 'vision', label: 'Vizyon Panosu', pattern: /(vizyon\s*pano|manifesto|olumlama)/i }
  ];

  // Türkçe karakter uyumlu gezinme fiili kontrolü (\b Türkçe ç/ö/ü/ı ile çalışmaz)
  const NAV_ACTION_PATTERN = /(^|[\s,.'"-])(aç|açar\s*mısın|geç|geçer\s*misin|git|dön|göster|getir|bak)($|[\s,.'"-?!])/i;

  function tryNavigate(text) {
    if (!NAV_ACTION_PATTERN.test(text)) return null;

    if (/(profil|ayarlar|hafıza)/i.test(text) && !/ses\s*ayar/i.test(text)) {
      window.SaMiRaApp?.openProfile?.();
      return { text: 'Profil ve hafıza penceresini açtım.', actionNote: 'Profil açıldı' };
    }

    for (const item of VIEW_ALIASES) {
      if (item.pattern.test(text)) {
        window.SaMiRaApp?.navigate?.(item.view);
        return {
          text: `${item.label} bölümüne geçtim.`,
          actionNote: `${item.label} açıldı`
        };
      }
    }
    return null;
  }

  // Yerel saat dilimine göre YYYY-AA-GG üretir (UTC saat farkı kaymasını önler)
  function toLocalIsoDate(dateObj) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, '0');
    const d = String(dateObj.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function parseTurkishDate(text) {
    const lower = String(text || '').toLowerCase();
    const base = new Date();
    base.setHours(12, 0, 0, 0); // Yaz/kış saati geçişlerinde gün kaymasını engelle

    const isoMatch = lower.match(/\b(\d{4})-(\d{2})-(\d{2})\b/);
    if (isoMatch) return isoMatch[0];

    const trDateMatch = lower.match(/\b(\d{1,2})[./](\d{1,2})[./](\d{4})\b/);
    if (trDateMatch) {
      const dd = trDateMatch[1].padStart(2, '0');
      const mm = trDateMatch[2].padStart(2, '0');
      return `${trDateMatch[3]}-${mm}-${dd}`;
    }

    const numWords = { bir: 1, bi: 1, iki: 2, üç: 3, uc: 3, dört: 4, dort: 4, beş: 5, bes: 5, altı: 6, alti: 6, yedi: 7, sekiz: 8, dokuz: 9, on: 10 };
    const toNum = (token) => (/^\d+$/.test(token) ? Number(token) : numWords[token] || 1);

    const weekMatch = lower.match(/(\d+|bir|bi|iki|üç|uc|dört|dort)\s*hafta\s*önce/);
    if (weekMatch) {
      base.setDate(base.getDate() - toNum(weekMatch[1]) * 7);
      return toLocalIsoDate(base);
    }

    if (/geçen\s*hafta/.test(lower)) {
      base.setDate(base.getDate() - 7);
      return toLocalIsoDate(base);
    }

    const dayMatch = lower.match(/(\d+|bir|bi|iki|üç|uc|dört|dort|beş|bes|altı|alti|yedi|sekiz|dokuz|on)\s*gün\s*önce/);
    if (dayMatch) {
      base.setDate(base.getDate() - toNum(dayMatch[1]));
      return toLocalIsoDate(base);
    }

    if (/evvelsi\s*gün|önceki\s*gün/.test(lower)) {
      base.setDate(base.getDate() - 2);
      return toLocalIsoDate(base);
    }

    if (/\bdün\b/.test(lower)) {
      base.setDate(base.getDate() - 1);
      return toLocalIsoDate(base);
    }

    return toLocalIsoDate(base);
  }

  function formatReadableTr(isoDate) {
    const dt = new Date(`${isoDate}T12:00:00`);
    return dt.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
  }

  window.SaMiRaDateUtil = {
    toLocalIsoDate,
    parseTurkishDate,
    formatReadableTr
  };

  function tryExecute(userMessage) {
    const store = window.SaMiRaStore;
    const state = store.getState();
    const namePrefix = state.profile.name ? `${state.profile.name}, ` : '';
    const raw = String(userMessage || '').trim();
    const lower = raw.toLowerCase();

    if (!raw) return null;

    // 1. Kapsam sınırı (Tıbbi / Psikolojik / Finansal)
    if (/teşhis|ilaç öner|yatırım tavsiyesi|hisse al|terapi uygula/.test(lower)) {
      return {
        text: `${namePrefix}bu konuda tıbbi, psikolojik veya finansal yatırım tavsiyesi veremem; bir uzmana danışman en doğrusu olur.`,
        actionNote: ''
      };
    }

    // 2. Sayfa Gezinme Komutları
    const navResult = tryNavigate(raw);
    if (navResult) return navResult;

    // 3. İsim ve Hafıza
    const nameMatch = raw.match(/(?:adım|ismim|benim adım)\s+([a-zA-ZçğıöşüÇĞİÖŞÜ]+)/i);
    if (nameMatch) {
      const learnedName = nameMatch[1];
      store.updateProfile({ name: learnedName });
      return {
        text: `Tanıştığıma çok memnun oldum ${learnedName}! Artık sana isminle hitap edeceğim.`,
        actionNote: `Hafızaya kaydedildi: ${learnedName}`
      };
    }

    const memMatch = raw.match(/(?:hatırla|unutma)\s*[:\-]?\s*(.+)/i);
    if (memMatch) {
      store.addLearnedMemory(memMatch[1]);
      return { text: `${namePrefix}bunu aklımda tutacağım.`, actionNote: `Hafızaya eklendi` };
    }

    // 4. Not Düzenleme / Silme / Ekleme
    const noteEditMatch = raw.match(/not(?:u|umu)?\s*(?:düzenle|güncelle|değiştir)\s*[:\-]?\s*(.+?)\s*(?:->|olarak|yerine|:)\s*(.+)/i);
    if (noteEditMatch) {
      const updated = store.updateNoteByKeyword(noteEditMatch[1], noteEditMatch[2]);
      if (updated) {
        return { text: `${namePrefix}"${updated.title}" notunu güncelledim.`, actionNote: `Not güncellendi` };
      }
      return { text: `${namePrefix}"${noteEditMatch[1].trim()}" ile eşleşen bir not bulamadım.`, actionNote: '' };
    }

    const noteDelMatch = raw.match(/not(?:u|umu)?\s*(?:sil|kaldır)\s*[:\-]?\s*(.+)/i);
    if (noteDelMatch) {
      const removed = store.deleteNoteByKeyword(noteDelMatch[1]);
      if (removed) {
        return { text: `${namePrefix}"${removed.title}" notunu sildim.`, actionNote: `Not silindi` };
      }
      return { text: `${namePrefix}"${noteDelMatch[1].trim()}" ile eşleşen bir not bulamadım.`, actionNote: '' };
    }

    const noteAddMatch = raw.match(/not\s*(?:ekle|al|kaydet)\s*[:\-]?\s*(.+)/i);
    if (noteAddMatch) {
      const content = noteAddMatch[1].trim();
      const note = store.addNote(
        content.slice(0, 32) + (content.length > 32 ? '...' : ''),
        content,
        'Genel'
      );
      return { text: `${namePrefix}notunu Notlarım bölümüne kaydettim.`, actionNote: `Not eklendi: "${note.title}"` };
    }

    // 5. Görev Düzenleme / Tamamlama / Silme / Ekleme
    const taskEditMatch = raw.match(/(?:görev|hedef)(?:i|imi)?\s*(?:düzenle|güncelle|değiştir)\s*[:\-]?\s*(.+?)\s*(?:->|olarak|yerine|:)\s*(.+)/i);
    if (taskEditMatch) {
      const updated = store.updateTaskByKeyword(taskEditMatch[1], taskEditMatch[2]);
      if (updated) {
        return { text: `${namePrefix}görevi "${updated.title}" olarak güncelledim.`, actionNote: `Görev güncellendi` };
      }
      return { text: `${namePrefix}"${taskEditMatch[1].trim()}" ile eşleşen bir görev bulamadım.`, actionNote: '' };
    }

    const taskDoneMatch = raw.match(/(?:görev|hedef)(?:i|imi)?\s*(?:tamamla|bitir|yapıldı)\s*[:\-]?\s*(.+)/i);
    if (taskDoneMatch) {
      const done = store.completeTaskByKeyword(taskDoneMatch[1]);
      if (done) {
        return { text: `${namePrefix}"${done.title}" görevini tamamlandı olarak işaretledim. Harikasın!`, actionNote: `Görev tamamlandı` };
      }
      return { text: `${namePrefix}"${taskDoneMatch[1].trim()}" ile eşleşen açık bir görev bulamadım.`, actionNote: '' };
    }

    const taskDelMatch = raw.match(/(?:görev|hedef)(?:i|imi)?\s*(?:sil|kaldır)\s*[:\-]?\s*(.+)/i);
    if (taskDelMatch) {
      const removed = store.deleteTaskByKeyword(taskDelMatch[1]);
      if (removed) {
        return { text: `${namePrefix}"${removed.title}" görevini listeden sildim.`, actionNote: `Görev silindi` };
      }
      return { text: `${namePrefix}"${taskDelMatch[1].trim()}" ile eşleşen bir görev bulamadım.`, actionNote: '' };
    }

    const taskAddMatch = raw.match(/(?:görev|hedef|yapılacak)\s*(?:ekle|oluştur)\s*[:\-]?\s*(.+)/i);
    if (taskAddMatch) {
      const task = store.addTask(taskAddMatch[1].trim(), 'Günlük');
      return { text: `${namePrefix}bunu Hayat Koçum listene ekledim.`, actionNote: `Görev eklendi: "${task.title}"` };
    }

    // 6. Regl Takvimi Komutları
    if (/son regl kaydını sil|regl kaydını sil/.test(lower)) {
      const removed = store.deleteLatestPeriod();
      return removed
        ? { text: `${namePrefix}${removed.startDate} tarihli regl kaydını sildim.`, actionNote: 'Kayıt silindi' }
        : { text: `${namePrefix}silinecek bir regl kaydı bulunmuyor.`, actionNote: '' };
    }

    if (/regl oldum|döngüm başladı|regl kaydet|regl olmuş|regl başladım/.test(lower)) {
      const targetDate = parseTurkishDate(raw);
      const readable = formatReadableTr(targetDate);
      store.addPeriod(targetDate, 28, '');
      return {
        text: `${namePrefix}${readable} tarihini Regl Takvimine kaydettim. Kendine iyi bak.`,
        actionNote: `Regl kaydı: ${targetDate}`
      };
    }

    if (/(?:regl|döngü).*(?:ne zaman|tahmin|kalan|kaç gün)|^(?:regl|döngü)$/.test(lower)) {
      const pred = store.getPeriodPrediction();
      if (!pred) {
        return { text: `${namePrefix}henüz Regl Takviminde bir kayıt yok. İstersen tarihini söyleyerek kaydedebilirsin.`, actionNote: '' };
      }
      return {
        text: `${namePrefix}son kaydına göre tahmini sonraki döngü tarihin ${formatReadableTr(pred.nextDate)}. Yaklaşık ${pred.daysRemaining} gün var.`,
        actionNote: ''
      };
    }

    // 7. Alter Ego Değiştirme
    const egoSwitchMatch = raw.match(/(?:karakter|kişilik|alter ego)\s*(?:değiştir|seç|geç)\s*[:\-]?\s*(.+)/i);
    if (egoSwitchMatch) {
      const ego = store.setActiveAlterEgoByName(egoSwitchMatch[1]);
      if (ego) {
        return { text: `Artık ${ego.name} kişiliğiyle seninleyim.`, actionNote: `Aktif karakter: ${ego.name}` };
      }
      return { text: `${namePrefix}"${egoSwitchMatch[1].trim()}" adında bir karakter bulamadım.`, actionNote: '' };
    }

    // 8. Günlük Özet
    if (/^(?:günlük özet|özet|görevlerim|notlarım|bugünkü özetimi.*)$/.test(lower)) {
      const openTasks = state.tasks.filter((t) => !t.done);
      const pred = store.getPeriodPrediction();
      const lines = [
        `${namePrefix}günlük özetin hazır:`,
        `• Açık görev sayısı: ${openTasks.length}${openTasks.length ? ` (İlk sıradaki: "${openTasks[0].title}")` : ''}`,
        `• Kayıtlı not sayısı: ${state.notes.length}`,
        pred ? `• Sonraki döngü tahmini: ${pred.nextDate} (${pred.daysRemaining} gün)` : '• Regl takvimi: Henüz kayıt yok'
      ];
      return { text: lines.join('\n'), actionNote: '' };
    }

    return null;
  }

  window.SaMiRaCommands = {
    tryExecute
  };
})();

```

---

## 18. Yapay Zeka Yöneticisi (js/agent.js)
- **Dosya Yolu:** `js/agent.js` (386 satır)
- **Günlük Hayat Benzetmesi:** SaMiRa’nın mantık yürüten ve doğru araçları çağıran asistan beynidir.
- **Neden Yaptık?** Komut yönlendiricinin çözemediği serbest sohbetleri kısa promptla sunucudaki /api/chat kapısına yollar ve aynı soruları tekrar sormamak için önbellekte tutar.
- **Nasıl Çalışır?** Güncel tarihi prompta ekleyerek tarih uydurma hatasını önler; Gemini’nin döndürdüğü araç çağrılarını (not_ekle, sayfa_ac vb.) yerel fonksiyonlarla çalıştırır.

```javascript
/**
 * SaMiRa AI Agent Çekirdeği (Modüler & Maliyet Optimize)
 * - 1. Adım: Sesli gezinme, ekleme/düzenleme/silme ve kapsam sınırlarını 0 maliyetle SaMiRaCommands çözer.
 * - 2. Adım: Aynı sohbet sorguları kısa süreli bellek önbelleğinden (0 istek) yanıtlanır.
 * - 3. Adım: Kısa tutulan sistem promptu ve son 3 mesajla güvenli backend (/api/chat) çağrılır.
 */
(function () {
  let serverStatus = {
    serverActive: false,
    localFemaleTtsReady: false,
    aiReady: false,
    provider: 'gemini',
    model: 'gemini-3.5-flash-lite',
    ttsVoice: 'ilkiz-piper',
    usage: null
  };

  // Aynı sorguları tekrar API'ye göndermemek için istemci önbelleği
  const CLIENT_CACHE = new Map();
  const CLIENT_CACHE_TTL_MS = 15 * 60 * 1000;
  const CLIENT_CACHE_MAX = 40;

  const TOOL_DECLARATIONS = [
    {
      name: 'sayfa_ac',
      description: 'Uygulamada belirli bir sayfayı açar.',
      parameters: {
        type: 'OBJECT',
        properties: {
          sayfa: { type: 'STRING', description: 'home, chat, notes, coach, period, alterego, fortune, astronomy, games, capsule, dreams, wheel, vision' }
        },
        required: ['sayfa']
      }
    },
    {
      name: 'not_ekle',
      description: 'Notlarım bölümüne not kaydeder.',
      parameters: {
        type: 'OBJECT',
        properties: {
          baslik: { type: 'STRING' },
          icerik: { type: 'STRING' },
          etiket: { type: 'STRING' }
        },
        required: ['baslik', 'icerik']
      }
    },
    {
      name: 'not_sil',
      description: 'Anahtar kelimeyle eşleşen notu siler.',
      parameters: {
        type: 'OBJECT',
        properties: { anahtar_kelime: { type: 'STRING' } },
        required: ['anahtar_kelime']
      }
    },
    {
      name: 'gorev_ekle',
      description: 'Hayat Koçum listesine görev ekler.',
      parameters: {
        type: 'OBJECT',
        properties: {
          baslik: { type: 'STRING' },
          kategori: { type: 'STRING' }
        },
        required: ['baslik']
      }
    },
    {
      name: 'gorev_tamamla',
      description: 'Görevi tamamlandı işaretler.',
      parameters: {
        type: 'OBJECT',
        properties: { anahtar_kelime: { type: 'STRING' } },
        required: ['anahtar_kelime']
      }
    },
    {
      name: 'gorev_sil',
      description: 'Anahtar kelimeyle eşleşen görevi siler.',
      parameters: {
        type: 'OBJECT',
        properties: { anahtar_kelime: { type: 'STRING' } },
        required: ['anahtar_kelime']
      }
    },
    {
      name: 'regl_kaydi_ekle',
      description: 'Regl takvimine başlangıç tarihi ekler.',
      parameters: {
        type: 'OBJECT',
        properties: {
          tarih: { type: 'STRING', description: 'YYYY-AA-GG' },
          semptom: { type: 'STRING' }
        },
        required: ['tarih']
      }
    },
    {
      name: 'hafizaya_ekle',
      description: 'Kullanıcı tercihini hafızaya ekler.',
      parameters: {
        type: 'OBJECT',
        properties: { bilgi: { type: 'STRING' } },
        required: ['bilgi']
      }
    }
  ];

  const TOOL_HANDLERS = {
    sayfa_ac({ sayfa }) {
      const allowed = new Set(['home', 'chat', 'notes', 'coach', 'period', 'alterego', 'fortune', 'astronomy', 'games', 'capsule', 'dreams', 'wheel', 'vision']);
      if (allowed.has(sayfa)) {
        window.SaMiRaApp?.navigate?.(sayfa);
        return { ok: true, badge: 'Sayfa açıldı', result: { opened: sayfa } };
      }
      return { ok: false, badge: '', result: { error: 'Geçersiz sayfa' } };
    },
    not_ekle({ baslik, icerik, etiket }) {
      const note = window.SaMiRaStore.addNote(baslik || 'Hızlı Not', icerik || baslik, etiket || 'Genel');
      return { ok: true, badge: `Not kaydedildi: "${note.title}"`, result: note };
    },
    not_sil({ anahtar_kelime }) {
      const removed = window.SaMiRaStore.deleteNoteByKeyword(anahtar_kelime);
      return removed
        ? { ok: true, badge: `Not silindi: "${removed.title}"`, result: removed }
        : { ok: false, badge: '', result: { error: 'Not bulunamadı' } };
    },
    gorev_ekle({ baslik, kategori }) {
      const task = window.SaMiRaStore.addTask(baslik, kategori || 'Günlük');
      return { ok: true, badge: `Görev eklendi: "${task.title}"`, result: task };
    },
    gorev_tamamla({ anahtar_kelime }) {
      const task = window.SaMiRaStore.completeTaskByKeyword(anahtar_kelime);
      return task
        ? { ok: true, badge: `Görev tamamlandı: "${task.title}"`, result: task }
        : { ok: false, badge: '', result: { error: 'Açık görev bulunamadı' } };
    },
    gorev_sil({ anahtar_kelime }) {
      const removed = window.SaMiRaStore.deleteTaskByKeyword(anahtar_kelime);
      return removed
        ? { ok: true, badge: `Görev silindi: "${removed.title}"`, result: removed }
        : { ok: false, badge: '', result: { error: 'Görev bulunamadı' } };
    },
    regl_kaydi_ekle({ tarih, semptom }) {
      const todayFallback = window.SaMiRaDateUtil?.toLocalIsoDate
        ? window.SaMiRaDateUtil.toLocalIsoDate(new Date())
        : new Date().toISOString().slice(0, 10);
      const cleanDate = /^\d{4}-\d{2}-\d{2}$/.test(tarih || '') ? tarih : todayFallback;
      const entry = window.SaMiRaStore.addPeriod(cleanDate, 28, semptom || '');
      return { ok: true, badge: `Regl kaydı: ${entry.startDate}`, result: entry };
    },
    hafizaya_ekle({ bilgi }) {
      window.SaMiRaStore.addLearnedMemory(bilgi);
      return { ok: true, badge: `Hafızaya eklendi`, result: { saved: bilgi } };
    }
  };

  function normalizeQueryKey(egoId, text) {
    return `${egoId}::${String(text || '').toLowerCase().replace(/\s+/g, ' ').trim()}`;
  }

  function getCachedReply(key) {
    const hit = CLIENT_CACHE.get(key);
    if (!hit) return null;
    if (Date.now() - hit.ts > CLIENT_CACHE_TTL_MS) {
      CLIENT_CACHE.delete(key);
      return null;
    }
    return { text: hit.text, actionNote: hit.actionNote };
  }

  function setCachedReply(key, reply) {
    if (!reply || !reply.text) return;
    if (CLIENT_CACHE.size >= CLIENT_CACHE_MAX) {
      const oldestKey = CLIENT_CACHE.keys().next().value;
      CLIENT_CACHE.delete(oldestKey);
    }
    CLIENT_CACHE.set(key, { text: reply.text, actionNote: reply.actionNote || '', ts: Date.now() });
  }

  async function refreshServerStatus() {
    if (!window.location || window.location.protocol === 'file:') {
      serverStatus = {
        serverActive: false,
        localFemaleTtsReady: false,
        aiReady: false,
        provider: 'gemini',
        model: 'gemini-3.5-flash-lite',
        ttsVoice: 'ilkiz-piper',
        usage: null
      };
      return serverStatus;
    }
    try {
      const res = await fetch('/api/status');
      if (res.ok) serverStatus = await res.json();
    } catch {
      serverStatus.serverActive = false;
    }
    return serverStatus;
  }

  function getModeInfo() {
    const localFemaleTtsReady = Boolean(serverStatus.serverActive && serverStatus.localFemaleTtsReady);
    const isOllama = Boolean(serverStatus.ollamaReady);
    const aiReady = Boolean(serverStatus.serverActive && (isOllama || serverStatus.aiReady));

    if (serverStatus.serverActive && isOllama) {
      return {
        mode: 'server',
        label: `SaMiRa v1.0 • Yerel AI`,
        serverActive: true,
        aiReady: true,
        quotaBlocked: false,
        ttsReady: localFemaleTtsReady,
        localFemaleTtsReady
      };
    }

    if (serverStatus.serverActive && serverStatus.aiReady) {
      return {
        mode: 'server',
        label: `SaMiRa v1.0 • Aktif`,
        serverActive: true,
        aiReady: true,
        quotaBlocked: false,
        ttsReady: localFemaleTtsReady,
        localFemaleTtsReady
      };
    }

    return {
      mode: 'local',
      label: 'SaMiRa v1.0 • Görev Odaklı',
      serverActive: serverStatus.serverActive,
      aiReady: false,
      quotaBlocked: false,
      ttsReady: localFemaleTtsReady,
      localFemaleTtsReady
    };
  }

  // Kısa ve öz sistem promptu (düşük token maliyeti + doğru tarih bilgisi)
  function buildSystemPrompt() {
    const store = window.SaMiRaStore;
    const state = store.getState();
    const ego = store.getActiveAlterEgo();
    const openCount = state.tasks.filter((t) => !t.done).length;
    const now = new Date();
    const todayIso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

    return [
      ego.prompt.slice(0, 180),
      `Bugün:${todayIso}.`,
      'Türkçe, sıcak, kısa ve doğal konuş; emoji ve teknik/yazılım terimleri kullanma.',
      'Tıbbi/psikolojik/finansal tavsiye verme.',
      state.profile.name ? `Ad:${state.profile.name}` : '',
      state.profile.bioMemory ? `İlgi:${state.profile.bioMemory.slice(0, 100)}` : '',
      state.profile.learnedMemories.length ? `Not:${state.profile.learnedMemories.slice(0, 4).join(',')}` : '',
      `AçıkGörev:${openCount},Not:${state.notes.length}`
    ]
      .filter(Boolean)
      .join(' ');
  }

  async function runGeminiBackend(userMessage) {
    const state = window.SaMiRaStore.getState();
    const ego = window.SaMiRaStore.getActiveAlterEgo();
    // Token tasarrufu: yalnızca son 3 mesaj gönderilir
    const contents = state.chatHistory.slice(-3).map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: String(m.content || '').slice(0, 260) }]
    }));
    contents.push({ role: 'user', parts: [{ text: String(userMessage || '').slice(0, 360) }] });

    const systemPrompt = buildSystemPrompt();
    const badges = [];
    let usedTool = false;

    for (let step = 0; step < 2; step++) {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemPrompt,
          contents,
          tools: TOOL_DECLARATIONS,
          cacheKey: step === 0 ? normalizeQueryKey(ego.id, userMessage) : ''
        })
      });

      const data = await res.json();
      if (data?.usage) serverStatus.usage = data.usage;

      if (!res.ok) {
        const err = new Error(data?.error || `Sunucu hatası (${res.status})`);
        err.quotaExceeded = Boolean(data?.quotaExceeded);
        throw err;
      }

      if (!data.toolCalls || data.toolCalls.length === 0) {
        const reply = {
          text: data.text || 'Buradayım, devam edebiliriz.',
          actionNote: badges.join(' • ')
        };
        if (!usedTool) {
          setCachedReply(normalizeQueryKey(ego.id, userMessage), reply);
        }
        return reply;
      }

      usedTool = true;
      contents.push({ rawContent: data.rawModelContent });
      const responseParts = [];
      for (const call of data.toolCalls) {
        const handler = TOOL_HANDLERS[call.name];
        const exec = handler
          ? handler(call.args || {})
          : { ok: false, badge: '', result: { error: 'Bilinmeyen araç' } };
        if (exec.badge) badges.push(exec.badge);
        responseParts.push({
          functionResponse: {
            name: call.name,
            response: exec.result
          }
        });
      }
      contents.push({ role: 'user', parts: responseParts });
    }

    return { text: 'İsteğini uyguladım.', actionNote: badges.join(' • ') };
  }

  function runTaskOnlyFallback(limitReached = false) {
    const state = window.SaMiRaStore.getState();
    const namePrefix = state.profile.name ? `${state.profile.name}, ` : '';
    if (limitReached) {
      return {
        text: `${namePrefix}limitinize ulaştınız, şu an sadece görev odaklıyım. Sayfalar arasında gezinebilir, not ve görev düzenleyebilirim.`,
        actionNote: ''
      };
    }
    return {
      text: `${namePrefix}şu an sadece görev odaklıyım. Not ekleme, düzenleme, silme veya sayfa değiştirme komutlarını hemen yapabilirim.`,
      actionNote: ''
    };
  }

  async function processMessage(userMessage) {
    // 1) Modüler sesli gezinme / düzenleme / görev komutları (0 API isteği)
    const cmdResult = window.SaMiRaCommands?.tryExecute?.(userMessage);
    if (cmdResult) return cmdResult;

    // 2) Aynı sorgu kısa süre önce sorulduysa önbellekten dön (0 API isteği)
    const ego = window.SaMiRaStore.getActiveAlterEgo();
    const cacheKey = normalizeQueryKey(ego.id, userMessage);
    const cached = getCachedReply(cacheKey);
    if (cached) return cached;

    if (!serverStatus.serverActive) {
      await refreshServerStatus();
    }

    const info = getModeInfo();
    window.SaMiRaOrb?.setState('thinking');
    try {
      if (info.aiReady) {
        return await runGeminiBackend(userMessage);
      }
      return runTaskOnlyFallback(Boolean(info.quotaBlocked));
    } catch (err) {
      console.error('SaMiRa sohbet hatası:', err);
      return runTaskOnlyFallback(Boolean(err.quotaExceeded));
    } finally {
      window.SaMiRaOrb?.setState('idle');
    }
  }

  window.SaMiRaAgent = {
    processMessage,
    refreshServerStatus,
    getModeInfo
  };
})();

```

---

## 19. Notlarım Modülü (js/notes.js)
- **Dosya Yolu:** `js/notes.js` (170 satır)
- **Günlük Hayat Benzetmesi:** Renkli ayraçlı ve yıldızlı sayfalı kişisel not defterindir.
- **Neden Yaptık?** Notları kategoriye göre renklendirir, arama ve filtreleme yapar, önemli notları en üste sabitler.
- **Nasıl Çalışır?** Düzenle butonuna basınca notu doğrudan yukarıdaki forma doldurur; kullanıcı rahatsız edici popup penceresi görmeden düzenleyip kaydeder.

```javascript
/**
 * SaMiRa Notlarım Modülü (js/notes.js)
 * - Etiket filtreleme (Tümü, Sabitlenenler, Genel, Proje, Kişisel, Fikir)
 * - Not sabitleme (pin) ve form üzerinde yumuşak düzenleme (prompt penceresi olmadan)
 */
(function () {
  const TAG_COLORS = {
    Genel: '#a29bfe',
    Proje: '#ff5e9c',
    Kişisel: '#64dfdf',
    Fikir: '#ffd166'
  };

  let activeFilter = 'Tümü';
  let editingNoteId = null;

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function setEditMode(note) {
    const titleInput = document.getElementById('note-title');
    const bodyInput = document.getElementById('note-body');
    const tagSelect = document.getElementById('note-tag');
    const submitBtn = document.getElementById('note-submit-btn');
    const cancelBtn = document.getElementById('note-cancel-edit');

    if (note) {
      editingNoteId = note.id;
      if (titleInput) titleInput.value = note.title;
      if (bodyInput) bodyInput.value = note.body;
      if (tagSelect) tagSelect.value = note.tag;
      if (submitBtn) submitBtn.textContent = 'Değişiklikleri Kaydet';
      cancelBtn?.classList.remove('hidden');
      titleInput?.focus();
    } else {
      editingNoteId = null;
      document.getElementById('note-form')?.reset();
      if (submitBtn) submitBtn.textContent = 'Notu Kaydet';
      cancelBtn?.classList.add('hidden');
    }
  }

  function render() {
    const store = window.SaMiRaStore;
    const listEl = document.getElementById('notes-list');
    const countEl = document.getElementById('notes-count-badge');
    if (!store || !listEl) return;

    const allNotes = store.getState().notes || [];
    const query = (document.getElementById('note-search')?.value || '').toLowerCase();

    if (countEl) {
      countEl.textContent = `${allNotes.length} not`;
    }

    document.querySelectorAll('#notes-filter-bar .chip').forEach((chip) => {
      chip.classList.toggle('active', chip.dataset.noteFilter === activeFilter);
    });

    const filtered = allNotes
      .filter((n) => {
        if (activeFilter === 'Sabitlenenler' && !n.pinned) return false;
        if (activeFilter !== 'Tümü' && activeFilter !== 'Sabitlenenler' && n.tag !== activeFilter) return false;
        if (!query) return true;
        return (
          n.title.toLowerCase().includes(query) ||
          n.body.toLowerCase().includes(query) ||
          n.tag.toLowerCase().includes(query)
        );
      })
      .sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)));

    if (!filtered.length) {
      listEl.innerHTML = `
        <div class="item-card note-empty">
          <p class="panel-sub">Burada henüz bir not yok. Aklından geçen küçük bir fikir ya da hatırlatma yazarak başlayabilirsin.</p>
        </div>`;
      return;
    }

    listEl.innerHTML = filtered
      .map((n) => {
        const accent = TAG_COLORS[n.tag] || '#a29bfe';
        return `
        <article class="item-card note-card ${n.pinned ? 'pinned' : ''}" style="--note-accent:${accent};">
          <div class="item-row">
            <div style="display:flex; align-items:center; gap:8px; min-width:0;">
              <button type="button" class="pin-btn ${n.pinned ? 'active' : ''}" data-pin-note="${n.id}" title="${n.pinned ? 'Sabitlemeyi kaldır' : 'Üste sabitle'}">${n.pinned ? '★' : '☆'}</button>
              <strong class="note-card-title">${escapeHtml(n.title)}</strong>
            </div>
            <span class="tag" style="border-color:${accent}; color:${accent};">${escapeHtml(n.tag)}</span>
          </div>
          <p class="note-card-body">${escapeHtml(n.body)}</p>
          <div class="item-row">
            <small class="panel-sub">${escapeHtml(n.createdAt)}</small>
            <div style="display:flex; gap:6px;">
              <button type="button" class="btn-ghost mini-btn" data-edit-note="${n.id}">Düzenle</button>
              <button type="button" class="btn-danger" data-del-note="${n.id}">Sil</button>
            </div>
          </div>
        </article>`;
      })
      .join('');
  }

  function init() {
    document.getElementById('note-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('note-title').value;
      const body = document.getElementById('note-body').value;
      const tag = document.getElementById('note-tag').value;

      if (editingNoteId) {
        window.SaMiRaStore.updateNote(editingNoteId, { title, body, tag });
        setEditMode(null);
      } else {
        window.SaMiRaStore.addNote(title, body, tag);
        e.target.reset();
      }
      render();
    });

    document.getElementById('note-cancel-edit')?.addEventListener('click', () => setEditMode(null));
    document.getElementById('note-search')?.addEventListener('input', render);

    document.getElementById('notes-filter-bar')?.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-note-filter]');
      if (!chip) return;
      activeFilter = chip.dataset.noteFilter;
      render();
    });

    document.getElementById('notes-list')?.addEventListener('click', (e) => {
      const pinBtn = e.target.closest('[data-pin-note]');
      if (pinBtn) {
        window.SaMiRaStore.togglePinNote(pinBtn.dataset.pinNote);
        render();
        return;
      }

      const editBtn = e.target.closest('[data-edit-note]');
      if (editBtn) {
        const note = window.SaMiRaStore.getState().notes.find((n) => n.id === editBtn.dataset.editNote);
        if (note) setEditMode(note);
        return;
      }

      const delBtn = e.target.closest('[data-del-note]');
      if (delBtn) {
        if (editingNoteId === delBtn.dataset.delNote) setEditMode(null);
        window.SaMiRaStore.deleteNote(delBtn.dataset.delNote);
        render();
      }
    });

    render();
  }

  window.SaMiRaNotesUI = {
    init,
    render
  };
})();

```

---

## 20. Hayat Koçum & Günlük Ajanda (js/coach.js)
- **Dosya Yolu:** `js/coach.js` (289 satır)
- **Günlük Hayat Benzetmesi:** Yanında oturan anlayışlı bir planlama arkadaşı ve saatli ajanda gibidir.
- **Neden Yaptık?** Günün saatine ve seçtiğin ruh haline göre sıcak bir karşılama mesajı verir; günler arası geçişli saatli planlayıcı ve görev filtreleri sunar.
- **Nasıl Çalışır?** Ajanda kayıtlarını saate göre kronolojik sıralar, görev ilerleme yüzdesini hesaplar ve form içi yumuşak düzenleme sağlar.

```javascript
/**
 * SaMiRa Hayat Koçum & Günlük Ajanda Modülü (js/coach.js)
 * - Saate ve seçili duygu durumuna göre insancıl karşılama ve destek mesajı
 * - Saatli günlük Ajanda planlayıcısı (Önceki Gün / Bugün / Sonraki Gün geçişli)
 * - Görev filtreleme (Tümü / Açık / Tamamlanan) ve form üzerinden yumuşak düzenleme
 */
(function () {
  function toIso(dateObj) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, '0');
    const d = String(dateObj.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function formatTrLong(isoDate) {
    const dt = new Date(`${isoDate}T12:00:00`);
    return dt.toLocaleDateString('tr-TR', { weekday: 'long', day: 'numeric', month: 'long' });
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  const MOOD_MESSAGES = {
    harika: 'Bugün ışığın çok güzel parlıyor. Bu enerjiyi seni en çok mutlu edecek tek bir hedefe yönlendirelim.',
    odakli: 'Zihnin berrak ve hazır. Ertelediğin önemli bir işi bitirmek için harika bir akış yakaladın.',
    sakin: 'Huzurlu bir tempo gibisi yok. Bugün az ama öz adımlarla ilerlemek sana çok iyi gelecek.',
    yorgun: 'Biraz yavaşlamak tembellik değildir. Bugün kendine nazik davranıp sadece en gerekli 1-2 şeye odaklanabilirsin.',
    stresli: 'Derin bir nefes al ve omuzlarını bırak. Her şeyi bir anda çözmek zorunda değilsin; adım adım beraber hallederiz.'
  };

  let agendaDate = toIso(new Date());
  let taskFilter = 'all'; // all | open | done
  let editingTaskId = null;

  function getGreeting(name) {
    const hour = new Date().getHours();
    const who = name ? ` ${name}` : '';
    if (hour >= 5 && hour < 12) return `Günaydın${who}, yeni bir gün başlıyor.`;
    if (hour >= 12 && hour < 18) return `Güzel bir öğleden sonra${who}.`;
    if (hour >= 18 && hour < 22) return `İyi akşamlar${who}, gününü birlikte toparlayalım.`;
    return `Sakin bir gece${who}, kendine biraz dinlenme alanı aç.`;
  }

  function renderGreeting() {
    const box = document.getElementById('coach-greeting-card');
    if (!box) return;
    const state = window.SaMiRaStore.getState();
    const today = toIso(new Date());
    const todayMood = (state.moods || []).find((m) => m.date === today);
    const openTasks = (state.tasks || []).filter((t) => !t.done).length;
    const todayAgenda = (state.agenda || []).filter((a) => a.date === today && !a.done).length;

    const moodMessage = todayMood
      ? MOOD_MESSAGES[todayMood.mood] || 'Bugün yanında olmaktan mutluyum.'
      : 'Güne nasıl başladığını aşağıdan seçersen sana göre daha sıcak bir ritim önerebilirim.';

    box.innerHTML = `
      <div class="item-row" style="align-items:flex-start;">
        <div>
          <h3>${escapeHtml(getGreeting(state.profile.name))}</h3>
          <p class="panel-sub" style="color:#efe6ff; margin-top:6px; line-height:1.55;">${escapeHtml(moodMessage)}</p>
        </div>
        <span class="tag">${todayAgenda} plan • ${openTasks} açık görev</span>
      </div>
    `;
  }

  function renderAgenda() {
    const dateInput = document.getElementById('agenda-date-picker');
    const labelEl = document.getElementById('agenda-day-label');
    const listEl = document.getElementById('agenda-list');
    if (!listEl) return;

    if (dateInput) dateInput.value = agendaDate;
    const isToday = agendaDate === toIso(new Date());
    if (labelEl) {
      labelEl.textContent = `${isToday ? 'Bugün • ' : ''}${formatTrLong(agendaDate)}`;
    }

    const items = (window.SaMiRaStore.getState().agenda || [])
      .filter((a) => a.date === agendaDate)
      .sort((a, b) => a.time.localeCompare(b.time));

    if (!items.length) {
      listEl.innerHTML = `
        <div class="agenda-empty">
          <p class="panel-sub">Bu gün için henüz saatli bir plan yok. Yukarıdan gününe küçük bir randevu veya çalışma bloğu ekleyebilirsin.</p>
        </div>`;
      return;
    }

    listEl.innerHTML = items
      .map(
        (item) => `
        <div class="agenda-item ${item.done ? 'done' : ''}">
          <span class="agenda-time">${escapeHtml(item.time)}</span>
          <label class="agenda-content">
            <input type="checkbox" data-toggle-agenda="${item.id}" ${item.done ? 'checked' : ''} />
            <div>
              <strong class="${item.done ? 'task-done' : ''}">${escapeHtml(item.title)}</strong>
              ${item.note ? `<small class="panel-sub" style="display:block;">${escapeHtml(item.note)}</small>` : ''}
            </div>
          </label>
          <button type="button" class="btn-danger" data-del-agenda="${item.id}">Sil</button>
        </div>`
      )
      .join('');
  }

  function setTaskEditMode(task) {
    const titleInput = document.getElementById('task-title');
    const catSelect = document.getElementById('task-category');
    const submitBtn = document.getElementById('task-submit-btn');
    const cancelBtn = document.getElementById('task-cancel-edit');

    if (task) {
      editingTaskId = task.id;
      if (titleInput) titleInput.value = task.title;
      if (catSelect) catSelect.value = task.category;
      if (submitBtn) submitBtn.textContent = 'Güncelle';
      cancelBtn?.classList.remove('hidden');
      titleInput?.focus();
    } else {
      editingTaskId = null;
      document.getElementById('task-form')?.reset();
      if (submitBtn) submitBtn.textContent = 'Ekle';
      cancelBtn?.classList.add('hidden');
    }
  }

  function renderTasks() {
    const tasks = window.SaMiRaStore.getState().tasks || [];
    const listEl = document.getElementById('tasks-list');
    if (!listEl) return;

    const doneCount = tasks.filter((t) => t.done).length;
    const pct = tasks.length ? Math.round((doneCount / tasks.length) * 100) : 0;

    document.getElementById('coach-progress-text').textContent = `%${pct} Tamamlandı (${doneCount}/${tasks.length})`;
    document.getElementById('coach-progress-fill').style.width = `${pct}%`;

    document.querySelectorAll('#task-filter-bar .chip').forEach((chip) => {
      chip.classList.toggle('active', chip.dataset.taskFilter === taskFilter);
    });

    const filtered = tasks.filter((t) => {
      if (taskFilter === 'open') return !t.done;
      if (taskFilter === 'done') return t.done;
      return true;
    });

    if (!filtered.length) {
      listEl.innerHTML = '<div class="item-card"><p class="panel-sub">Bu filtrede görev görünmüyor. İstersen küçük bir hedef ekleyebilirsin.</p></div>';
      return;
    }

    listEl.innerHTML = filtered
      .map(
        (t) => `
        <div class="item-card item-row">
          <label style="display:flex; align-items:center; gap:10px; cursor:pointer; flex:1;">
            <input type="checkbox" data-toggle-task="${t.id}" ${t.done ? 'checked' : ''} />
            <span class="${t.done ? 'task-done' : ''}">${escapeHtml(t.title)}</span>
          </label>
          <div style="display:flex; align-items:center; gap:8px;">
            <span class="tag">${escapeHtml(t.category)}</span>
            <button type="button" class="btn-ghost mini-btn" data-edit-task="${t.id}">Düzenle</button>
            <button type="button" class="btn-danger" data-del-task="${t.id}">Sil</button>
          </div>
        </div>`
      )
      .join('');
  }

  function render() {
    renderGreeting();
    renderAgenda();
    renderTasks();
  }

  function shiftAgendaDay(delta) {
    const dt = new Date(`${agendaDate}T12:00:00`);
    dt.setDate(dt.getDate() + delta);
    agendaDate = toIso(dt);
    renderAgenda();
  }

  function init() {
    document.getElementById('agenda-prev-day')?.addEventListener('click', () => shiftAgendaDay(-1));
    document.getElementById('agenda-next-day')?.addEventListener('click', () => shiftAgendaDay(1));
    document.getElementById('agenda-today-btn')?.addEventListener('click', () => {
      agendaDate = toIso(new Date());
      renderAgenda();
    });
    document.getElementById('agenda-date-picker')?.addEventListener('change', (e) => {
      if (e.target.value) {
        agendaDate = e.target.value;
        renderAgenda();
      }
    });

    document.getElementById('agenda-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const time = document.getElementById('agenda-time').value || '09:00';
      const title = document.getElementById('agenda-title').value;
      const note = document.getElementById('agenda-note').value;
      window.SaMiRaStore.addAgendaItem(agendaDate, time, title, note);
      e.target.reset();
      document.getElementById('agenda-time').value = '10:00';
      render();
    });

    document.getElementById('agenda-list')?.addEventListener('change', (e) => {
      const cb = e.target.closest('[data-toggle-agenda]');
      if (cb) {
        window.SaMiRaStore.toggleAgendaItem(cb.dataset.toggleAgenda);
        render();
      }
    });

    document.getElementById('agenda-list')?.addEventListener('click', (e) => {
      const del = e.target.closest('[data-del-agenda]');
      if (del) {
        window.SaMiRaStore.deleteAgendaItem(del.dataset.delAgenda);
        render();
      }
    });

    document.getElementById('task-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('task-title').value;
      const category = document.getElementById('task-category').value;
      if (editingTaskId) {
        window.SaMiRaStore.updateTask(editingTaskId, { title, category });
        setTaskEditMode(null);
      } else {
        window.SaMiRaStore.addTask(title, category);
        e.target.reset();
      }
      render();
    });

    document.getElementById('task-cancel-edit')?.addEventListener('click', () => setTaskEditMode(null));

    document.getElementById('task-filter-bar')?.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-task-filter]');
      if (!chip) return;
      taskFilter = chip.dataset.taskFilter;
      renderTasks();
    });

    document.getElementById('tasks-list')?.addEventListener('change', (e) => {
      const cb = e.target.closest('[data-toggle-task]');
      if (cb) {
        window.SaMiRaStore.toggleTask(cb.dataset.toggleTask);
        render();
      }
    });

    document.getElementById('tasks-list')?.addEventListener('click', (e) => {
      const editBtn = e.target.closest('[data-edit-task]');
      if (editBtn) {
        const task = window.SaMiRaStore.getState().tasks.find((t) => t.id === editBtn.dataset.editTask);
        if (task) setTaskEditMode(task);
        return;
      }
      const delBtn = e.target.closest('[data-del-task]');
      if (delBtn) {
        if (editingTaskId === delBtn.dataset.delTask) setTaskEditMode(null);
        window.SaMiRaStore.deleteTask(delBtn.dataset.delTask);
        render();
      }
    });

    render();
  }

  window.SaMiRaCoachUI = {
    init,
    render
  };
})();

```

---

## 21. Pembe Regl Takvimi Modülü (js/period.js)
- **Dosya Yolu:** `js/period.js` (298 satır)
- **Günlük Hayat Benzetmesi:** Döngünü nazikçe takip eden şık ve özel bir takvim defteridir.
- **Neden Yaptık?** Kayıtlı regl günlerini, tahmini sonraki dönemi ve yumurtlama penceresini aylık takvimde renkli gösterir; bulunduğun döngü fazına göre yumuşak bakım önerisi verir.
- **Nasıl Çalışır?** Tarih hesaplamalarını saat dilimi kayması olmaması için yerel öğle saati (T12:00:00) üzerinden yapar; hızlı semptom etiketlerini nota ekler.

```javascript
/**
 * SaMiRa Zarif Regl Takvimi & Döngü Rehberi Modülü (js/period.js)
 *
 * Programlama & Mimari Notları:
 * - Modularity (Modülerlik): Takvim ızgarası, döngü fazı hesabı ve semptom etiketleri ayrı dosyada yönetilir.
 * - Date Safety (Tarih Güvenliği): Tarih karşılaştırmaları yerel öğle saati (T12:00:00) üzerinden yapılır;
 *   böylece UTC/saat dilimi farkından kaynaklanan 1 gün kayma hataları (off-by-one bug) önlenir.
 */
(function () {
  const MONTH_NAMES = [
    'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
    'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'
  ];
  const WEEK_DAYS = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];
  const SYMPTOM_TAGS = [
    'Hafif ağrı', 'Yorgunluk', 'Şişkinlik', 'Baş ağrısı',
    'Tatlı isteği', 'Hassasiyet', 'Sakin & İyi', 'Enerjik'
  ];

  const todayNow = new Date();
  let viewYear = todayNow.getFullYear();
  let viewMonth = todayNow.getMonth();

  function toIso(dateObj) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, '0');
    const d = String(dateObj.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatTr(isoDate) {
    const dt = new Date(`${isoDate}T12:00:00`);
    return dt.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
  }

  function getCyclePhaseInfo(pred) {
    if (!pred) return null;
    const start = new Date(`${pred.lastStart}T12:00:00`);
    const today = new Date();
    today.setHours(12, 0, 0, 0);
    const dayOfCycle = Math.floor((today - start) / (1000 * 60 * 60 * 24)) + 1;
    const len = pred.cycleLength || 28;

    if (dayOfCycle < 1) {
      return {
        day: 1,
        name: 'Yaklaşan Kayıt',
        tip: 'Seçili başlangıç tarihine henüz ulaşılmadı. Kendine nazik bir rutin oluşturabilirsin.'
      };
    }

    const cycleDayMod = ((dayOfCycle - 1) % len) + 1;
    if (cycleDayMod <= 5) {
      return {
        day: cycleDayMod,
        name: 'Regl Dönemi',
        tip: 'Vücuduna dinlenme alanı tanı. Sıcak bitki çayı, bol su ve hafif esneme iyi gelebilir.'
      };
    }
    if (cycleDayMod <= len - 16) {
      return {
        day: cycleDayMod,
        name: 'Foliküler Faz',
        tip: 'Enerjin ve odağın yükselişte. Yeni planlar ve yaratıcı projeler için harika bir aralık.'
      };
    }
    if (cycleDayMod <= len - 12) {
      return {
        day: cycleDayMod,
        name: 'Yumurtlama Penceresi',
        tip: 'Sosyal enerjin ve özgüvenin en parlak halinde olabilir. Kendini ifade etmek için güzel günler.'
      };
    }
    return {
      day: cycleDayMod,
      name: 'Luteal Faz',
      tip: 'Daha sakin ve konfor odaklı bir tempo seçebilir, uyku ve beslenmene ekstra özen gösterebilirsin.'
    };
  }

  function buildDaySets(periods, pred) {
    const periodDays = new Set();
    const predictedDays = new Set();
    const ovulationDays = new Set();

    periods.forEach((p) => {
      const start = new Date(`${p.startDate}T12:00:00`);
      for (let i = 0; i < 5; i++) {
        const d = new Date(start);
        d.setDate(d.getDate() + i);
        periodDays.add(toIso(d));
      }
    });

    if (pred) {
      const nextStart = new Date(`${pred.nextDate}T12:00:00`);
      for (let i = 0; i < 5; i++) {
        const d = new Date(nextStart);
        d.setDate(d.getDate() + i);
        predictedDays.add(toIso(d));
      }
      const ovu = new Date(`${pred.ovulationDate}T12:00:00`);
      for (let i = -2; i <= 2; i++) {
        const d = new Date(ovu);
        d.setDate(d.getDate() + i);
        ovulationDays.add(toIso(d));
      }
    }

    return { periodDays, predictedDays, ovulationDays };
  }

  function renderCalendarGrid(periods, pred) {
    const titleEl = document.getElementById('period-cal-title');
    const gridEl = document.getElementById('period-cal-grid');
    if (!titleEl || !gridEl) return;

    titleEl.textContent = `${MONTH_NAMES[viewMonth]} ${viewYear}`;
    const { periodDays, predictedDays, ovulationDays } = buildDaySets(periods, pred);
    const todayIso = toIso(new Date());

    const firstDay = new Date(viewYear, viewMonth, 1);
    const startOffset = (firstDay.getDay() + 6) % 7; // Pazartesi = 0
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

    const cells = WEEK_DAYS.map((w) => `<div class="cal-weekday">${w}</div>`);
    for (let i = 0; i < startOffset; i++) {
      cells.push('<div class="cal-day empty"></div>');
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const iso = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const classes = ['cal-day'];
      if (iso === todayIso) classes.push('today');
      if (periodDays.has(iso)) classes.push('is-period');
      else if (predictedDays.has(iso)) classes.push('is-predicted');
      else if (ovulationDays.has(iso)) classes.push('is-ovulation');

      cells.push(`<button type="button" class="${classes.join(' ')}" data-cal-date="${iso}" title="${formatTr(iso)}">${day}</button>`);
    }

    gridEl.innerHTML = cells.join('');
  }

  function render() {
    const store = window.SaMiRaStore;
    if (!store) return;
    const periods = store.getState().periods || [];
    const pred = store.getPeriodPrediction();
    const phase = getCyclePhaseInfo(pred);

    const heroEl = document.getElementById('period-phase-hero');
    if (heroEl) {
      if (pred && phase) {
        const pct = Math.min(100, Math.round((phase.day / (pred.cycleLength || 28)) * 100));
        heroEl.innerHTML = `
          <div class="period-hero-inner">
            <div class="period-ring" style="--cycle-pct:${pct}%;">
              <div class="period-ring-core">
                <strong>${phase.day}. Gün</strong>
                <small>/${pred.cycleLength}</small>
              </div>
            </div>
            <div class="period-hero-copy">
              <span class="period-pill">❀ ${escapeHtml(phase.name)}</span>
              <h3>${pred.daysRemaining >= 0 ? `Tahmini sonraki döngüye ${pred.daysRemaining} gün` : 'Tahmini döngü tarihi geçti'}</h3>
              <p class="panel-sub" style="color:#f8dce8;">${escapeHtml(phase.tip)}</p>
            </div>
          </div>
        `;
      } else {
        heroEl.innerHTML = `
          <div class="period-hero-inner">
            <div class="period-ring" style="--cycle-pct:12%;">
              <div class="period-ring-core">
                <strong>❀</strong>
                <small>Yeni</small>
              </div>
            </div>
            <div class="period-hero-copy">
              <span class="period-pill">SaMiRa Döngü Rehberi</span>
              <h3>İlk döngü tarihini ekleyerek başla</h3>
              <p class="panel-sub" style="color:#f8dce8;">Takvim üzerinden bir güne dokunabilir veya "Bir hafta önce regl oldum" diyerek sesli kaydedebilirsin.</p>
            </div>
          </div>
        `;
      }
    }

    const summaryEl = document.getElementById('period-summary');
    if (summaryEl) {
      if (pred) {
        summaryEl.innerHTML = `
          <div class="stat-box period-stat"><small>Son Başlangıç</small><strong>${formatTr(pred.lastStart)}</strong></div>
          <div class="stat-box period-stat"><small>Tahmini Sonraki Döngü</small><strong>${formatTr(pred.nextDate)}</strong></div>
          <div class="stat-box period-stat"><small>Tahmini Yumurtlama</small><strong>${formatTr(pred.ovulationDate)}</strong></div>
          <div class="stat-box period-stat"><small>Kalan Gün</small><strong>${pred.daysRemaining} gün</strong></div>
        `;
      } else {
        summaryEl.innerHTML = `
          <div class="stat-box period-stat"><small>Durum</small><strong>Henüz kayıt yok</strong></div>
        `;
      }
    }

    renderCalendarGrid(periods, pred);

    const listEl = document.getElementById('period-list');
    if (listEl) {
      listEl.innerHTML = periods.length
        ? periods
            .map(
              (p) => `
            <div class="item-card item-row period-entry-card">
              <div>
                <strong style="color:#ffd1e4;">❀ ${escapeHtml(formatTr(p.startDate))}</strong>
                <span class="panel-sub"> • Döngü: ${p.cycleLength} gün ${p.symptom ? `• ${escapeHtml(p.symptom)}` : ''}</span>
              </div>
              <button class="btn-danger" data-del-period="${p.id}">Sil</button>
            </div>`
            )
            .join('')
        : '<div class="item-card period-entry-card"><p class="panel-sub">İlk döngü tarihini takvimden veya aşağıdaki formdan ekleyebilirsin.</p></div>';
    }
  }

  function init() {
    const startInput = document.getElementById('period-start');
    if (startInput && !startInput.value) {
      startInput.value = toIso(new Date());
    }

    const chipsEl = document.getElementById('period-symptom-chips');
    if (chipsEl) {
      chipsEl.innerHTML = SYMPTOM_TAGS.map(
        (tag) => `<button type="button" class="chip period-chip" data-symptom="${escapeHtml(tag)}">${escapeHtml(tag)}</button>`
      ).join('');

      chipsEl.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-symptom]');
        if (!btn) return;
        const input = document.getElementById('period-symptom');
        if (!input) return;
        const existing = input.value
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);
        if (!existing.includes(btn.dataset.symptom)) {
          existing.push(btn.dataset.symptom);
          input.value = existing.join(', ');
        }
        btn.classList.add('active');
      });
    }

    document.getElementById('period-prev-month')?.addEventListener('click', () => {
      viewMonth--;
      if (viewMonth < 0) {
        viewMonth = 11;
        viewYear--;
      }
      render();
    });

    document.getElementById('period-next-month')?.addEventListener('click', () => {
      viewMonth++;
      if (viewMonth > 11) {
        viewMonth = 0;
        viewYear++;
      }
      render();
    });

    document.getElementById('period-cal-grid')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cal-date]');
      if (!btn || !startInput) return;
      startInput.value = btn.dataset.calDate;
      startInput.focus();
    });

    render();
  }

  window.SaMiRaPeriodUI = {
    init,
    render
  };
})();

```

---

## 22. 20 Soruluk Alter Ego Testi (js/alterego_quiz.js)
- **Dosya Yolu:** `js/alterego_quiz.js` (543 satır)
- **Günlük Hayat Benzetmesi:** İçindeki güçlü karakteri keşfetmene yardım eden etkileşimli bir kişilik pusulasıdır.
- **Neden Yaptık?** 20 soruluk çok eksenli testle birincil + ikincil karakterini, yüzdelik dağılımını, günlük mikro alışkanlığını ve 5 aşamalı yol haritanı çıkarır.
- **Nasıl Çalışır?** Her seçenek 4 eksene ağırlıklı puan ekler; sonuç tek tıkla aktif Alter Ego yapılabilir ve adımlar Hayat Koçum’a aktarılabilir.

```javascript
/**
 * Alter Ego Gelişmiş Keşif Testi & 5 Aşamalı Yol Haritası (js/alterego_quiz.js)
 * Programlama & Mimari Notları:
 * - Çok boyutlu ağırlıklı puanlama (Weighted Multi-Axis Scoring): 8 soru üzerinden 4 ana kişilik ekseni
 *   puanlanır, yüzdelik profil dağılımı + birincil & ikincil arketip çıkarılır.
 * - Veri Odaklı Tasarım (Data-Driven Design): Sorular ve planlar sabit dizilerde tutulur, yeni soru/arketip eklemek kolaydır.
 */
(function () {
  const DIMENSION_LABELS = {
    commander: 'Liderlik & Strateji',
    sage: 'Bilgelik & İçsel Denge',
    rebel: 'Cesaret & Özgünlük',
    creator: 'Yaratıcılık & Vizyon'
  };

  const ARCHETYPES = {
    commander: {
      name: 'Nova — Kızıl Stratejist',
      short: 'Nova',
      color: '#ff1e56',
      motto: 'Kararlı duruşun, senin en güçlü imzandır.',
      summary: 'Net sınırları olan, kriz anında soğukkanlı kalabilen ve hedefe stratejik adımlarla yürüyen güçlü lider.',
      microHabit: 'Her sabah güne başlamadan tek bir ana hedef seç ve ilk 30 dakikayı ona ayır.',
      prompt: 'Sen Nova adında kararlı, özgüvenli, net sınırları olan ve kullanıcıyı stratejik adımlar atmaya yönlendiren karizmatik bir alter egosun.'
    },
    sage: {
      name: 'Aria — Mor Bilge',
      short: 'Aria',
      color: '#8a2be2',
      motto: 'Sakin zihin, en karmaşık yolu bile aydınlatır.',
      summary: 'Derin analiz yapabilen, duygularını dengede tutan ve uzun vadeli berrak kararlar alan bilge rehber.',
      microHabit: 'Akşamları 5 dakika ekranı bırakıp günün en önemli dersini tek cümleyle not al.',
      prompt: 'Sen Aria adında sakin, bilge, odaklanmış ve kullanıcının zihnini berraklaştıran derin bir rehbersin.'
    },
    rebel: {
      name: 'Raven — Korkusuz Öncü',
      short: 'Raven',
      color: '#e6196b',
      motto: 'Cesaret ettiğin an sınırlar ortadan kalkar.',
      summary: 'Özgür ruhlu, çekinmeden fikrini söyleyen, enerjik ve kalıpların dışına çıkarak kendi yolunu çizen öncü.',
      microHabit: 'Haftada en az bir kez ertelediğin cesur bir adımı (mesaj atmak, fikir söylemek) anında uygula.',
      prompt: 'Sen Raven adında cesur, enerjik, esprili ve kullanıcının konfor alanından çıkmasını sağlayan korkusuz bir alter egosun.'
    },
    creator: {
      name: 'Lyra — Kozmik Yaratıcı',
      short: 'Lyra',
      color: '#b14aed',
      motto: 'Hayal ettiğin her şeyi gerçeğe dönüştürebilirsin.',
      summary: 'İlham verici, estetik bakış açısına sahip, fikirlerini somut projelere ve özgün işlere dönüştüren yaratıcı.',
      microHabit: 'Her gün 15 dakika mükemmel olmasını beklemeden yeni bir fikir, tasarım veya satır üret.',
      prompt: 'Sen Lyra adında sıcak, ilham verici, yaratıcı ve kullanıcının üretkenliğini ateşleyen zarif bir alter egosun.'
    }
  };

  const FOCUS_PLANS = {
    discipline: {
      label: 'Disiplin & Başarı Odağı',
      steps: [
        { phase: 'Bugün', title: 'Altın 1 Hedef kuralı', detail: 'Günün en kritik tek işini belirle ve diğer her şeyden önce ona 25 dakika ayır.' },
        { phase: '1. Hafta', title: 'Kesintisiz odak blokları', detail: 'Günde 2 adet 25 dakikalık telefonsuz odak bloğu yap ve Hayat Koçumda işaretle.' },
        { phase: '2. Hafta', title: 'Akşam başarı günlüğü', detail: 'Her akşam Notlarıma bugün ileriye taşıdığın somut bir adımı yaz.' },
        { phase: '3. Hafta', title: 'Zor görevi önce bitir', detail: 'Ertelediğin en büyük işi günün ilk saatine alarak direncini kır.' },
        { phase: '1. Ay', title: '21 günlük kalıcı rutin', detail: 'Seçtiğin ana alışkanlığı kesintisiz sürdürerek yeni kimliğine dönüştür.' }
      ]
    },
    confidence: {
      label: 'Özgüven & İfade Gücü Odağı',
      steps: [
        { phase: 'Bugün', title: 'Güçlü ses ve duruş pratiği', detail: 'SaMiRa ile sesli konuşurken tane tane, sakin ve kendinden emin bir ton kullan.' },
        { phase: '1. Hafta', title: 'Net sınır koyma adımı', detail: 'İstemediğin bir talebe kibar ama bahane üretmeden hayır demeyi dene.' },
        { phase: '2. Hafta', title: 'İlk sözü alan ol', detail: 'Derste, ekipte veya sohbet ortamında fikrini çekinmeden ilk paylaşan kişi ol.' },
        { phase: '3. Hafta', title: 'Geri bildirim ve duruş analizi', detail: 'Kendini güçlü hissettiğin 3 anı Notlarıma yaz ve ortak noktalarını incele.' },
        { phase: '1. Ay', title: 'Yeni sahnede liderlik', detail: 'Seni heyecanlandıran bir sunum, proje veya sosyal ortamda aktif rol üstlen.' }
      ]
    },
    balance: {
      label: 'İçsel Denge & Zihin Berraklığı Odağı',
      steps: [
        { phase: 'Bugün', title: '5 dakikalık zihin boşaltma', detail: 'Aklını meşgul eden tüm düşünceleri Notlarım ekranına döküp zihnini hafiflet.' },
        { phase: '1. Hafta', title: 'Duygu ve enerji haritası', detail: 'Her gün Duygu Durumu bölümünden ruh halini işaretle ve enerjini yükseltenleri gör.' },
        { phase: '2. Hafta', title: 'Uyku öncesi ekran detoksu', detail: 'Uyumadan 30 dakika önce bildirimleri kapatıp kendine sakin bir kapanış rutini kur.' },
        { phase: '3. Hafta', title: 'Bilinçli mola kuralı', detail: 'Yorulduğunu hissettiğinde suçluluk duymadan 15 dakikalık gerçek bir mola ver.' },
        { phase: '1. Ay', title: 'Sürdürülebilir yaşam ritmi', detail: 'Çalışma, dinlenme ve kişisel bakım dengesini koruyan haftalık şablonunu sabitle.' }
      ]
    },
    creativity: {
      label: 'Yaratıcılık & Üretim Odağı',
      steps: [
        { phase: 'Bugün', title: 'Cesur fikir havuzu aç', detail: 'Aklındaki en özgün 3 proje veya tasarım fikrini filtrelemeden Notlarıma kaydet.' },
        { phase: '1. Hafta', title: 'Günlük 15 dakika üretim', detail: 'Eleştirmeden her gün 15 dakika yeni bir tasarım, kod veya metin taslağı çıkar.' },
        { phase: '2. Hafta', title: 'İlham kaynaklarını derle', detail: 'Seni etkileyen renk, müzik, kitap veya proje örneklerini tek bir notta topla.' },
        { phase: '3. Hafta', title: 'İlk prototipi paylaş', detail: 'Üzerinde çalıştığın fikrin küçük bir demosunu güvendiğin birine gösterip görüş al.' },
        { phase: '1. Ay', title: 'İmza projeni tamamla', detail: 'Ay sonunda kendi karakterini yansıtan somut bir çalışmayı sunuma hazır hale getir.' }
      ]
    }
  };

  const QUESTIONS = [
    {
      text: '1. Günlük hayatında en çok hangi enerjiyi yansıtmak istiyorsun?',
      options: [
        { label: 'Güçlü, kararlı ve kontrolü elinde tutan lider', scores: { commander: 3 } },
        { label: 'Sakin, bilge ve her durumu analiz edebilen rehber', scores: { sage: 3 } },
        { label: 'Cesur, özgür ruhlu ve kalıpları yıkan öncü', scores: { rebel: 3 } },
        { label: 'Zarif, ilham verici ve üretken yaratıcı', scores: { creator: 3 } }
      ]
    },
    {
      text: '2. Stresli veya belirsiz bir kriz anında nasıl tepki vermek istersin?',
      options: [
        { label: 'Soğukkanlı kalıp hemen net bir eylem planı kurmak', scores: { commander: 3, sage: 1 } },
        { label: 'Duygularımı dengeleyip büyük resmi sakinlikle görmek', scores: { sage: 3 } },
        { label: 'Korkmadan sınırlarımı çizip doğrudan harekete geçmek', scores: { rebel: 3, commander: 1 } },
        { label: 'Bu krizi yeni bir fikre ve yaratıcı çözüme dönüştürmek', scores: { creator: 3 } }
      ]
    },
    {
      text: '3. Alter egon seninle konuşurken nasıl bir üslup kullansın?',
      options: [
        { label: 'Net, karizmatik, doğrudan ve motive edici', scores: { commander: 2, rebel: 1 } },
        { label: 'Huzurlu, derin, düşündürücü ve yol gösterici', scores: { sage: 3 } },
        { label: 'Enerjik, esprili ve cesaretlendirici', scores: { rebel: 3 } },
        { label: 'Sıcak, estetik ve hayal gücünü besleyen', scores: { creator: 3 } }
      ]
    },
    {
      text: '4. Sosyal ortamlarda ve ilişkilerde en çok neyi güçlendirmek istiyorsun?',
      options: [
        { label: 'Otorite, saygınlık ve net sınırlar koyabilmek', scores: { commander: 2 } },
        { label: 'Dinleme derinliği ve sakin iletişim kurabilmek', scores: { sage: 2 } },
        { label: 'Çekinmeden fikrimi söyleyip kendim gibi olabilmek', scores: { rebel: 2 } },
        { label: 'İnsanlara ilham veren özgün bir iz bırakabilmek', scores: { creator: 2 } }
      ]
    },
    {
      text: '5. Seni en çok ne motive eder ve harekete geçirir?',
      options: [
        { label: 'Somut başarılar, hedefleri tek tek tamamlamak', scores: { commander: 2 } },
        { label: 'Yeni şeyler öğrenmek ve kendimi derinlemesine tanımak', scores: { sage: 2 } },
        { label: 'Meydan okumalar, rekabet ve kendi rekorumu kırmak', scores: { rebel: 2 } },
        { label: 'Sıfırdan güzel ve anlamlı bir eser ortaya koymak', scores: { creator: 2 } }
      ]
    },
    {
      text: '6. Günlük alışkanlıklarını nasıl kurmayı seversin?',
      options: [
        { label: 'Net saatli, disiplinli ve takip edilebilir listelerle', scores: { commander: 2, sage: 1 } },
        { label: 'Esnek ama farkındalığı yüksek sakin rutinlerle', scores: { sage: 2 } },
        { label: 'Kısa süreli yüksek enerjili sprintlerle', scores: { rebel: 2 } },
        { label: 'İlham geldiğinde derinleşen yaratıcı bloklarla', scores: { creator: 2 } }
      ]
    },
    {
      text: '7. Önemli bir karar alırken önceliğin ne olur?',
      options: [
        { label: 'Hedefe en hızlı ve kesin götüren strateji', scores: { commander: 2 } },
        { label: 'Tüm verileri inceleyip uzun vadeli dengeyi gözetmek', scores: { sage: 2 } },
        { label: 'İçimdeki cesareti dinleyip risk almaktan çekinmemek', scores: { rebel: 2 } },
        { label: 'Ruhuma ve estetik vizyonuma en çok uyan seçenek', scores: { creator: 2 } }
      ]
    },
    {
      text: '8. Birisi sana haksız bir eleştiri yaptığında nasıl durmak istersin?',
      options: [
        { label: 'Duygusallaşmadan net ve sarsılmaz bir cevapla sınır çizmek', scores: { commander: 2, rebel: 1 } },
        { label: 'Kişisel almadan sakin kalıp içinden işime yarayanı ayırmak', scores: { sage: 2 } },
        { label: 'Tavrımı açıkça ortaya koyup kendimi güçlüce savunmak', scores: { rebel: 2 } },
        { label: 'Sessizce daha iyi bir iş çıkararak cevabımı üretimle vermek', scores: { creator: 2, commander: 1 } }
      ]
    },
    {
      text: '9. Kalabalık bir odaya girdiğinde nasıl bir izlenim bırakmak istersin?',
      options: [
        { label: 'Güven veren, net duruşlu ve lider ruhlu', scores: { commander: 2 } },
        { label: 'Gizemli, sakin ama her detayı fark eden', scores: { sage: 2 } },
        { label: 'Enerjisi yüksek, özgüvenli ve dikkat çekici', scores: { rebel: 2 } },
        { label: 'Zarif, farklı tarzı olan ve merak uyandıran', scores: { creator: 2 } }
      ]
    },
    {
      text: '10. Erteleme alışkanlığın olduğunda seni ne en çabuk toparlar?',
      options: [
        { label: 'Büyük işi küçük adımlara bölüp hemen ilkini yapmak', scores: { commander: 2 } },
        { label: 'Neden ertelediğimi sakinlikle anlayıp zihnimi boşaltmak', scores: { sage: 2 } },
        { label: 'Kendime kısa bir süre sınırı koyup meydan okumak', scores: { rebel: 2 } },
        { label: 'İşi daha keyifli ve yaratıcı bir oyuna dönüştürmek', scores: { creator: 2 } }
      ]
    },
    {
      text: '11. Bir fikir çatışmasında veya tartışmada ideal rolün nedir?',
      options: [
        { label: 'Çözümü netleştirip grubu sonuca yönlendiren', scores: { commander: 2 } },
        { label: 'İki tarafı da dinleyip ortak zemini bulan arabulucu', scores: { sage: 2 } },
        { label: 'Doğru bildiğini çekinmeden söyleyen cesur ses', scores: { rebel: 2 } },
        { label: 'Kimsenin düşünmediği yeni bir alternatif öneren', scores: { creator: 2 } }
      ]
    },
    {
      text: '12. Enerjin tükendiğinde kendini en iyi nasıl yenilersin?',
      options: [
        { label: 'Düzeni toparlayıp yeni haftanın planını yaparak', scores: { commander: 2 } },
        { label: 'Sessizlikte kalıp, kitap okuyarak veya yürüyüş yaparak', scores: { sage: 2 } },
        { label: 'Müzik açıp dışarı çıkarak ya da yeni bir deneyim yaşayarak', scores: { rebel: 2 } },
        { label: 'Çizim, tasarım, yazı veya hayal kurma alanına çekilerek', scores: { creator: 2 } }
      ]
    },
    {
      text: '13. Bir hata veya başarısızlık yaşadığında ne düşünmek istersin?',
      options: [
        { label: 'Hemen hatayı analiz edip daha güçlü bir plan kurmalıyım', scores: { commander: 2 } },
        { label: 'Her deneyim bana değerli bir bilgelik kazandırır', scores: { sage: 2 } },
        { label: 'Düşmek sorun değil, ayağa kalkışım daha gürültülü olacak', scores: { rebel: 2 } },
        { label: 'Bu terslik belki de çok daha özgün bir yolun başlangıcı', scores: { creator: 2 } }
      ]
    },
    {
      text: '14. Yeni bir şey öğrenirken hangi yöntem sana daha çok uyar?',
      options: [
        { label: 'Adım adım müfredat ve ölçülebilir hedeflerle', scores: { commander: 2 } },
        { label: 'Derinlemesine okuyup neden-sonuç ilişkisini kavrayarak', scores: { sage: 2 } },
        { label: 'Deneme-yanılma yaparak hemen uygulamaya atlayarak', scores: { rebel: 2 } },
        { label: 'Görselleştirerek ve kendi projem üzerinde üreterek', scores: { creator: 2 } }
      ]
    },
    {
      text: '15. Sınırlarını ve huzurunu korumak için hangi kural sana daha yakın?',
      options: [
        { label: 'Zamanım değerlidir; önceliklerime uymayanı elerim', scores: { commander: 2 } },
        { label: 'Enerjimi düşüren ortamlardan sakinlikle mesafe alırım', scores: { sage: 2 } },
        { label: 'Beni kısıtlamaya çalışan herkese anında dur derim', scores: { rebel: 2 } },
        { label: 'İlhamımı ve neşemi koruyan insanlara alan açarım', scores: { creator: 2 } }
      ]
    },
    {
      text: '16. 1 yıl sonraki ideal versiyonun seni görse en çok neyiyle gurur duyardı?',
      options: [
        { label: 'Kendi sözünün arkasında duran çelik disipliniyle', scores: { commander: 2 } },
        { label: 'Olgunluğu, soğukkanlılığı ve iç huzuruyla', scores: { sage: 2 } },
        { label: 'Korkmadan denediği cesur kararlarıyla', scores: { rebel: 2 } },
        { label: 'Hayata geçirdiği özgün projeleri ve tarzıyla', scores: { creator: 2 } }
      ]
    },
    {
      text: '17. Teknoloji ve sosyal medya kullanımında ideal dengen hangisi?',
      options: [
        { label: 'Sadece hedeflerime hizmet eden araçları bilinçli kullanmak', scores: { commander: 2 } },
        { label: 'Gürültüden uzaklaşıp zihnimi berrak tutan sakin sınırlar', scores: { sage: 2 } },
        { label: 'Kendi sesimi ve fikirlerimi cesurca paylaşmak', scores: { rebel: 2 } },
        { label: 'İlham toplayıp kendi ürettiklerimi sergilemek', scores: { creator: 2 } }
      ]
    },
    {
      text: '18. Bir takım projesinde seni en çok hangi katkı mutlu eder?',
      options: [
        { label: 'Planı kurmak, zamanı yönetmek ve işi zamanında bitirmek', scores: { commander: 2 } },
        { label: 'Riskleri önceden görüp akıllıca denge sağlamak', scores: { sage: 2 } },
        { label: 'Kimsenin cesaret edemediği iddialı fikri savunmak', scores: { rebel: 2 } },
        { label: 'Tasarım, hikâye ve özgün detaylarla fark yaratmak', scores: { creator: 2 } }
      ]
    },
    {
      text: '19. Bu karakterin sana en çok hangi alanda yol göstermesini istersin?',
      options: [
        { label: 'Okul, kariyer ve kişisel disiplin', focus: 'discipline', scores: { commander: 1 } },
        { label: 'Sosyal özgüven, duruş ve ifade gücü', focus: 'confidence', scores: { rebel: 1 } },
        { label: 'İçsel denge, stres yönetimi ve farkındalık', focus: 'balance', scores: { sage: 1 } },
        { label: 'Yeni fikirler, tasarım ve yaratıcı projeler', focus: 'creativity', scores: { creator: 1 } }
      ]
    },
    {
      text: '20. Yol haritanda nasıl bir ilerleme temposu sana daha uygun?',
      options: [
        { label: 'Küçük ama her gün aksatmadan düzenli adımlar', pace: 'steady' },
        { label: 'Hızlı meydan okumalar ve cesur sıçramalar', pace: 'bold' }
      ]
    }
  ];

  let currentIndex = 0;
  let answers = [];
  let onAppUpdate = null;

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function buildRoadmap(selectedAnswers) {
    const tally = { commander: 0, sage: 0, rebel: 0, creator: 0 };
    let focusKey = 'confidence';
    let pace = 'steady';

    selectedAnswers.forEach((opt) => {
      if (opt.scores) {
        Object.entries(opt.scores).forEach(([k, v]) => {
          tally[k] = (tally[k] || 0) + v;
        });
      }
      if (opt.focus) focusKey = opt.focus;
      if (opt.pace) pace = opt.pace;
    });

    const sorted = Object.entries(tally).sort((a, b) => b[1] - a[1]);
    const totalPoints = Object.values(tally).reduce((a, b) => a + b, 0) || 1;
    const topKey = sorted[0][0];
    const secondKey = sorted[1][0];
    const archetype = ARCHETYPES[topKey];
    const secondary = ARCHETYPES[secondKey];
    const plan = FOCUS_PLANS[focusKey];
    const paceNote =
      pace === 'bold'
        ? 'Cesur Tempo: Her adımı sınırlarını biraz daha zorlayarak uygula.'
        : 'İstikrarlı Tempo: Günde 10-15 dakika ayırarak kalıcı alışkanlık kur.';

    const breakdown = sorted.map(([key, val]) => ({
      key,
      label: DIMENSION_LABELS[key],
      pct: Math.round((val / totalPoints) * 100)
    }));

    return {
      archetypeKey: topKey,
      secondaryName: secondary.name,
      name: archetype.name,
      color: archetype.color,
      motto: archetype.motto,
      summary: archetype.summary,
      microHabit: archetype.microHabit,
      breakdown,
      prompt: `${archetype.prompt} İkincil güçlü yönün: ${secondary.short}. Odak alanın: ${plan.label}.`,
      focusLabel: `${plan.label} • ${paceNote}`,
      steps: plan.steps.map((s, idx) => ({
        id: `rm_${Date.now()}_${idx}`,
        phase: s.phase,
        title: s.title,
        detail: s.detail,
        done: false
      }))
    };
  }

  function renderStage(mode) {
    const intro = document.getElementById('ego-quiz-intro');
    const quiz = document.getElementById('ego-quiz-stage');
    const roadmap = document.getElementById('ego-roadmap-stage');
    if (!intro || !quiz || !roadmap) return;

    intro.classList.toggle('hidden', mode !== 'intro');
    quiz.classList.toggle('hidden', mode !== 'quiz');
    roadmap.classList.toggle('hidden', mode !== 'roadmap');
  }

  function renderQuestion() {
    const q = QUESTIONS[currentIndex];
    if (!q) return;
    renderStage('quiz');

    document.getElementById('ego-quiz-progress').textContent = `Soru ${currentIndex + 1} / ${QUESTIONS.length}`;
    document.getElementById('ego-quiz-bar').style.width = `${Math.round(((currentIndex + 1) / QUESTIONS.length) * 100)}%`;
    document.getElementById('ego-quiz-question').textContent = q.text;
    document.getElementById('btn-ego-quiz-back').disabled = currentIndex === 0;

    const optsEl = document.getElementById('ego-quiz-options');
    optsEl.innerHTML = q.options
      .map((opt, idx) => `<button type="button" class="quiz-option-btn" data-opt-idx="${idx}">${escapeHtml(opt.label)}</button>`)
      .join('');
  }

  function renderRoadmap() {
    const rm = window.SaMiRaStore.getState().alterEgoRoadmap;
    if (!rm) {
      renderStage('intro');
      return;
    }
    renderStage('roadmap');

    const doneCount = rm.steps.filter((s) => s.done).length;
    const pct = rm.steps.length ? Math.round((doneCount / rm.steps.length) * 100) : 0;
    const stageEl = document.getElementById('ego-roadmap-stage');

    const barsHtml = Array.isArray(rm.breakdown)
      ? `<div class="trait-bars">
          ${rm.breakdown
            .map(
              (b) => `
            <div class="trait-row">
              <div class="item-row"><small>${escapeHtml(b.label)}</small><small>%${b.pct}</small></div>
              <div class="progress-bar-track small-track"><div class="progress-bar-fill" style="width:${b.pct}%"></div></div>
            </div>`
            )
            .join('')}
        </div>`
      : '';

    stageEl.innerHTML = `
      <div class="roadmap-header">
        <div>
          <span class="tag" style="border-color:${escapeHtml(rm.color)}">${escapeHtml(rm.focusLabel)}</span>
          <h3 style="margin-top:8px;">${escapeHtml(rm.name)}</h3>
          ${rm.secondaryName ? `<small class="panel-sub">Destekleyici İkincil Enerji: ${escapeHtml(rm.secondaryName)}</small>` : ''}
          <p class="panel-sub">${escapeHtml(rm.summary)}</p>
          <p class="roadmap-motto">"${escapeHtml(rm.motto)}"</p>
        </div>
        <div class="progress-badge">
          <span class="tag">İlerleme: %${pct}</span>
        </div>
      </div>

      ${barsHtml}

      ${rm.microHabit ? `<div class="micro-habit-box"><strong>✦ Günlük Mikro Alışkanlığın:</strong> ${escapeHtml(rm.microHabit)}</div>` : ''}

      <div class="progress-bar-track" style="margin-top:12px;">
        <div class="progress-bar-fill" style="width:${pct}%"></div>
      </div>

      <div class="roadmap-steps">
        ${rm.steps
          .map(
            (s) => `
          <label class="roadmap-step ${s.done ? 'done' : ''}">
            <input type="checkbox" data-rm-step="${s.id}" ${s.done ? 'checked' : ''} />
            <div>
              <strong>${escapeHtml(s.phase)} — ${escapeHtml(s.title)}</strong>
              <p class="panel-sub">${escapeHtml(s.detail)}</p>
            </div>
          </label>`
          )
          .join('')}
      </div>

      <div class="roadmap-actions">
        <button type="button" id="btn-rm-activate" class="btn-primary">Bu Karakteri Oluştur & Aktifleştir</button>
        <button type="button" id="btn-rm-to-coach" class="btn-ghost">Adımları Hayat Koçum'a Aktar</button>
        <button type="button" id="btn-rm-retake" class="btn-ghost">Baştan Başla</button>
      </div>
    `;
  }

  function startQuiz() {
    currentIndex = 0;
    answers = [];
    renderQuestion();
  }

  function init(updateCallback) {
    onAppUpdate = updateCallback;

    document.getElementById('btn-begin-ego-quiz')?.addEventListener('click', startQuiz);
    document.getElementById('btn-start-ego-quiz')?.addEventListener('click', () => {
      startQuiz();
      document.getElementById('ego-quiz-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    document.getElementById('btn-ego-quiz-back')?.addEventListener('click', () => {
      if (currentIndex > 0) {
        currentIndex--;
        answers.pop();
        renderQuestion();
      }
    });

    document.getElementById('btn-ego-quiz-restart')?.addEventListener('click', () => {
      window.SaMiRaStore.clearAlterEgoRoadmap();
      startQuiz();
    });

    document.getElementById('ego-quiz-options')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-opt-idx]');
      if (!btn) return;
      const opt = QUESTIONS[currentIndex].options[Number(btn.dataset.optIdx)];
      answers.push(opt);

      if (currentIndex + 1 < QUESTIONS.length) {
        currentIndex++;
        renderQuestion();
      } else {
        const roadmap = buildRoadmap(answers);
        window.SaMiRaStore.saveAlterEgoRoadmap(roadmap);
        renderRoadmap();
      }
    });

    document.getElementById('ego-roadmap-stage')?.addEventListener('change', (e) => {
      const cb = e.target.closest('[data-rm-step]');
      if (!cb) return;
      window.SaMiRaStore.toggleRoadmapStep(cb.dataset.rmStep);
      renderRoadmap();
    });

    document.getElementById('ego-roadmap-stage')?.addEventListener('click', (e) => {
      if (e.target.id === 'btn-rm-retake') {
        window.SaMiRaStore.clearAlterEgoRoadmap();
        startQuiz();
        return;
      }

      if (e.target.id === 'btn-rm-activate') {
        const rm = window.SaMiRaStore.getState().alterEgoRoadmap;
        if (!rm) return;
        const existing = window.SaMiRaStore.getState().alterEgos.find((x) => x.name === rm.name);
        if (existing) {
          window.SaMiRaStore.setActiveAlterEgo(existing.id);
        } else {
          window.SaMiRaStore.addAlterEgo(rm.name, rm.prompt, rm.color);
        }
        onAppUpdate?.();
        e.target.textContent = 'Karakter Aktifleştirildi!';
        return;
      }

      if (e.target.id === 'btn-rm-to-coach') {
        const rm = window.SaMiRaStore.getState().alterEgoRoadmap;
        if (!rm) return;
        const existingTitles = new Set(window.SaMiRaStore.getState().tasks.map((t) => t.title));
        let added = 0;
        rm.steps.forEach((s) => {
          const title = `[${rm.name.split('—')[0].trim()}] ${s.title}`;
          if (!existingTitles.has(title)) {
            window.SaMiRaStore.addTask(title, 'Hedef');
            added++;
          }
        });
        onAppUpdate?.();
        e.target.textContent = added ? `${added} Adım Hayat Koçum'a Eklendi` : 'Adımlar Zaten Listede';
      }
    });

    renderRoadmap();
  }

  window.SaMiRaAlterEgoQuiz = {
    init,
    renderRoadmap,
    buildRoadmap,
    QUESTION_COUNT: QUESTIONS.length
  };
})();

```

---

## 23. 22 Büyük Arkana 3D Tarot (js/tarot.js)
- **Dosya Yolu:** `js/tarot.js` (455 satır)
- **Günlük Hayat Benzetmesi:** Masada 3 boyutlu karılan gerçek bir Tarot destesi gibidir.
- **Neden Yaptık?** 9.240 farklı sıralı 3 kartlı kombinasyon sunar, deste bitene kadar aynı kartı tekrar etmez ve pozisyona göre farklı yorumlar verir.
- **Nasıl Çalışır?** Fisher-Yates karıştırma algoritması ve 4 aşamalı durum makinesi (idle → shuffling → picking → revealed) ile güvenli ve akıcı bir deneyim kurar.

```javascript
/**
 * SaMiRa 22 Kartlı Büyük Arkana 3D İnteraktif Tarot Modülü (js/tarot.js)
 *
 * Programlama & Algoritma Kavramları:
 * 1) Finite State Machine (Sonlu Durum Makinesi):
 *    Tarot ekranı 4 net durum arasında geçiş yapar: 'idle' -> 'shuffling' -> 'picking' -> 'revealed'.
 *    Bu sayede kullanıcı karıştırma sırasında yanlışlıkla kart seçemez (yarış durumu / race condition önlenir).
 * 2) Fisher-Yates Karıştırma + Tekrarsız Deste Havuzu:
 *    22 Büyük Arkana kartıyla 22 x 21 x 20 = 9.240 farklı sıralı 3'lü kombinasyon oluşur.
 *    Deste bitene kadar aynı kart tekrar çıkmaz.
 * 3) Pozisyon Duyarlı & Element Sentez Motoru:
 *    Her kartın Geçmiş, Şimdi ve Gelecek için ayrı metni vardır; ayrıca 3 kartın element dengesine göre
 *    dinamik bir birleşik kehanet üretilir.
 */
(function () {
  const DECK = [
    {
      id: 'fool', numeral: '0', name: 'Deli — Yeni Ufuk', symbol: '★', element: 'Hava', tone: 'light',
      grad: 'linear-gradient(145deg, #ff0844, #6a11cb, #00d2ff)', glow: '#00d2ff',
      past: 'Yakın geçmişte bilmediğin bir sulara cesurca adım attın; bu saf merak bugün seni taşıyan kıvılcım oldu.',
      present: 'Şu an önünde tertemiz, yazılmamış bir sayfa duruyor. Mükemmel anı beklemek yerine hafiflikle başlama zamanı.',
      future: 'Beklemediğin bir kapı aralanacak; spontane ama kalpten gelen bir karar seni taze bir serüvene taşıyacak.'
    },
    {
      id: 'magician', numeral: 'I', name: 'Büyücü — İrade', symbol: '❖', element: 'Hava', tone: 'power',
      grad: 'linear-gradient(145deg, #8e0e00, #ff1e56, #8a2be2)', glow: '#ff1e56',
      past: 'Kendi yeteneklerini fark edip ipleri eline aldığın bir dönem geride kaldı; artık neye kadir olduğunu biliyorsun.',
      present: 'İhtiyacın olan tüm araçlar masanda ve hazır. Zihnindeki fikri gerçeğe dönüştürecek büyü senin odağında.',
      future: 'Ustalıkla attığın bir adım dikkatleri üzerine çekecek; kendi gerçekliğini bizzat sen şekillendireceksin.'
    },
    {
      id: 'priestess', numeral: 'II', name: 'Başrahibe — Gizli Bilgelik', symbol: '◈', element: 'Su', tone: 'mystic',
      grad: 'linear-gradient(145deg, #1b0036, #5f0a87, #a4508b)', glow: '#c77dff',
      past: 'Söylenmeyenleri hissettiğin, sessizce gözlem yapıp içsel olarak olgunlaştığın bir süreçten geçtin.',
      present: 'Cevap dışarıdaki gürültüde değil, sezgilerinin derinliğinde. Acele etme; perde kendiliğinden aralanıyor.',
      future: 'Gizli kalmış bir gerçek veya parlak bir içgörü su yüzüne çıkacak ve sana büyük bir stratejik avantaj verecek.'
    },
    {
      id: 'empress', numeral: 'III', name: 'İmparatoriçe — Bereket', symbol: '❀', element: 'Toprak', tone: 'light',
      grad: 'linear-gradient(145deg, #0f3443, #34e89e, #f6d365)', glow: '#38ef7d',
      past: 'Emekle beslediğin bir fikir, ilişki veya proje kök saldı; sabrının meyveleri yavaş yavaş olgunlaştı.',
      present: 'Yaratıcı enerjin ve çekim gücün zirvede. Kendine zarafetle özen gösterdiğinde etrafındaki her şey canlanıyor.',
      future: 'Bolluk, estetik ve tatmin dolu bir hasat dönemi yaklaşıyor; ürettiklerin hem seni hem çevreni besleyecek.'
    },
    {
      id: 'emperor', numeral: 'IV', name: 'İmparator — Hükümdarlık', symbol: '▲', element: 'Ateş', tone: 'power',
      grad: 'linear-gradient(145deg, #5c0029, #c31432, #ff6a00)', glow: '#ff416c',
      past: 'Kaosu düzene çevirmek için sağlam sınırlar çizdin ve sorumluluk alarak kendi tahtını kurdun.',
      present: 'Şimdi netlik, disiplin ve güçlü duruş zamanı. Kuralları sen belirlediğinde belirsizlik ortadan kalkıyor.',
      future: 'Kalıcı ve sarsılmaz bir başarı inşa edeceksin; otoriten ve kararlılığın sana saygı ve güven getirecek.'
    },
    {
      id: 'hierophant', numeral: 'V', name: 'Aziz — Kadim Rehber', symbol: '☥', element: 'Toprak', tone: 'mystic',
      grad: 'linear-gradient(145deg, #2c1654, #8e54e9, #f7b733)', glow: '#f7b733',
      past: 'Değerli bir eğitim, mentorluk veya köklü bir deneyim sana sağlam bir pusula kazandırdı.',
      present: 'Değerlerinle uyumlu hareket etmek seni güvende tutuyor. Bilgini derinleştirmek için harika bir eşiktesin.',
      future: 'Güvenilir bir rehberlik veya köklü bir kurum/proje sayesinde uzun vadeli ve prestijli bir yol açılacak.'
    },
    {
      id: 'lovers', numeral: 'VI', name: 'Aşıklar — Kalp Uyumu', symbol: '♥', element: 'Hava', tone: 'light',
      grad: 'linear-gradient(145deg, #ff0844, #ff758c, #8a2be2)', glow: '#ff4d8d',
      past: 'Kalbinle mantığın arasında önemli bir yol ayrımından geçtin ve sana iyi geleni seçmeyi öğrendin.',
      present: 'Güçlü bir çekim, uyum ve samimi bir bağ gündeminde. Gerçekten neyi istediğini dürüstçe seçme anındasın.',
      future: 'Ruhuna hitap eden bir ortaklık, aşk veya tutkuyla bağlanacağın bir seçim hayatını renklendirecek.'
    },
    {
      id: 'chariot', numeral: 'VII', name: 'Savaş Arabası — Zafer', symbol: '⚡', element: 'Su', tone: 'power',
      grad: 'linear-gradient(145deg, #141e30, #00b4db, #8a2be2)', glow: '#00d2ff',
      past: 'Zıt duyguları ve engelleri iradenle dizginleyerek hız kazandığın zorlu ama öğretici bir virajı döndün.',
      present: 'Direksiyon tamamen sende. Odaklandığın hedefe doğru durdurulamaz bir ivmeyle ilerliyorsun.',
      future: 'Yakın gelecekte net ve gurur verici bir zafer var; kararlılığın tüm engelleri geride bırakacak.'
    },
    {
      id: 'strength', numeral: 'VIII', name: 'Güç — Zarif Kudret', symbol: '♛', element: 'Ateş', tone: 'power',
      grad: 'linear-gradient(145deg, #b31217, #ff512f, #f9d423)', glow: '#ff9a44',
      past: 'İçindeki fırtınaları zorbalıkla değil, öz şefkat ve sabırla evcilleştirerek gerçek gücünü keşfettin.',
      present: 'Sakin ama sarsılmaz bir cesaret taşıyorsun. En zorlu düğümü bile zarif bir soğukkanlılıkla çözebilirsin.',
      future: 'Özgüvenin öyle doğal bir parlaklığa kavuşacak ki, en çetin sınavlardan bile başın dik çıkacaksın.'
    },
    {
      id: 'hermit', numeral: 'IX', name: 'Ermiş — İçsel Fener', symbol: '✧', element: 'Toprak', tone: 'mystic',
      grad: 'linear-gradient(145deg, #0f172a, #312e81, #a855f7)', glow: '#a78bfa',
      past: 'Kalabalıktan biraz geri çekilip kendi sesini dinlediğin bir arınma süreci sana derin bir farkındalık kattı.',
      present: 'Kendi fenerinle yolunu aydınlatıyorsun. Başkalarının hızına değil, kendi iç ritmine güvenme vaktindesin.',
      future: 'Aradığın o büyük netlik sessiz bir ilham anında gelecek ve sonraki adımlarını kristal gibi berraklaştıracak.'
    },
    {
      id: 'wheel', numeral: 'X', name: 'Kader Çarkı — Dönüm Noktası', symbol: '◎', element: 'Ateş', tone: 'change',
      grad: 'linear-gradient(145deg, #3a0ca3, #f72585, #ffd166)', glow: '#ffd166',
      past: 'Kontrolün dışındaki beklenmedik bir değişim taşları yerinden oynattı ama seni bugünkü noktaya taşıdı.',
      present: 'Çark senin lehine dönüyor! Tesadüf gibi görünen eşzamanlılıklar aslında yeni bir döngünün habercisi.',
      future: 'Şanslı bir kırılma anı kapıda; değişime direnmek yerine rüzgarı arkana alırsan büyük bir sıçrama yapacaksın.'
    },
    {
      id: 'justice', numeral: 'XI', name: 'Adalet — Kozmik Terazi', symbol: '⚖', element: 'Hava', tone: 'power',
      grad: 'linear-gradient(145deg, #1d4350, #a43931, #f7971e)', glow: '#f7971e',
      past: 'Geçmişte gösterdiğin dürüstlük ve verdiğin emekler şimdi terazide hak ettiği karşılığı bulmaya hazırlanıyor.',
      present: 'Net, objektif ve adil bir karar aşamasındasın. Gerçekleri tüm çıplaklığıyla görmek seni özgürleştirecek.',
      future: 'Hak ettiğin denge ve karşılık sana ulaşacak; imzalanacak kararlar uzun vadede senin lehine işleyecek.'
    },
    {
      id: 'hanged', numeral: 'XII', name: 'Asılan Adam — Yeni Bakış', symbol: '⧖', element: 'Su', tone: 'change',
      grad: 'linear-gradient(145deg, #0b132b, #1c2541, #5bc0be)', glow: '#5bc0be',
      past: 'Bir süre askıda kalan veya yavaşlayan bir durum seni zorunlu bir bekleyişe ama derin bir sorgulamaya itti.',
      present: 'Olaylara alışılmış açıdan değil, tam tersi bir perspektiften bakarsan kilitli sandığın kapının açık olduğunu göreceksin.',
      future: 'Bilinçli bir vazgeçiş veya bakış açısı değişikliği seni büyük bir yükten kurtarıp bambaşka bir yol açacak.'
    },
    {
      id: 'death', numeral: 'XIII', name: 'Dönüşüm — Küllerden Doğuş', symbol: '☽', element: 'Su', tone: 'change',
      grad: 'linear-gradient(145deg, #120024, #4a0e4e, #ff1e56)', glow: '#ff2a85',
      past: 'Artık sana hizmet etmeyen eski bir alışkanlık, korku veya dönem kapandı; kabuğunu kırdın.',
      present: 'Derin bir yenilenme eşiğindesin. Eskiyi zarafetle uğurladıkça hayatına taze ve güçlü bir enerji akıyor.',
      future: 'Tıpkı anka kuşu gibi çok daha güçlü, özgür ve yenilenmiş bir benlikle bambaşka bir evreye uyanacaksın.'
    },
    {
      id: 'temperance', numeral: 'XIV', name: 'Denge — Simya', symbol: '∞', element: 'Ateş', tone: 'mystic',
      grad: 'linear-gradient(145deg, #0072ff, #00c6ff, #b14aed)', glow: '#48dbfb',
      past: 'Aşırılıkları törpüleyip farklı yönlerini uyum içinde birleştirmeyi öğrendiğin şifalı bir dönemden çıktın.',
      present: 'Ruhunda ve planlarında altın bir denge kuruyorsun. Sabır ve ölçülülük şu an en güçlü simyan.',
      future: 'Huzurlu, akışkan ve uyumlu bir süreç seni bekliyor; parçalar zahmetsizce yerli yerine oturacak.'
    },
    {
      id: 'devil', numeral: 'XV', name: 'Gölge & Tutku — Zinciri Kır', symbol: '⛧', element: 'Toprak', tone: 'change',
      grad: 'linear-gradient(145deg, #1a000d, #7a0026, #ff1e56)', glow: '#ff1e56',
      past: 'Seni tutsak eden bir takıntı, aşırı kontrol veya çekim gücünün etkisinde kalmış olabilirsin.',
      present: 'Tutkun çok yüksek ama kontrolü elinde tutmalısın. Seni sınırlayan görünmez zincirlerin anahtarı zaten cebinde.',
      future: 'Gölgelerinle yüzleşip özgürleştiğinde, o yoğun tutku yıkıcı değil seni zirveye taşıyan yakıta dönüşecek.'
    },
    {
      id: 'tower', numeral: 'XVI', name: 'Kule — Şimşek Aydınlanması', symbol: '⟁', element: 'Ateş', tone: 'change',
      grad: 'linear-gradient(145deg, #2b0a3d, #ff0844, #ffb199)', glow: '#ff4b5c',
      past: 'Temeli sağlam olmayan bir beklenti veya düzen beklenmedik şekilde sarsıldı ama seni yanılsamadan kurtardı.',
      present: 'Ani bir farkındalık şimşeği eski duvarları yıkıyor. İlk anda sarsıcı gelse de bu yıkım sana ferah bir alan açıyor.',
      future: 'Eski kalıplar geride kaldığında, gerçeğin üzerine çok daha sağlam ve özgür bir gelecek kuracaksın.'
    },
    {
      id: 'star', numeral: 'XVII', name: 'Yıldız — Kozmik Umut', symbol: '✦', element: 'Hava', tone: 'light',
      grad: 'linear-gradient(145deg, #240b36, #6a11cb, #ff6fd8)', glow: '#e0aaff',
      past: 'Zorlu bir gecenin ardından yeniden umut etmeye ve kendi ışığına inanmaya başladığın bir şifa süreci yaşadın.',
      present: 'Gökyüzü seninle hizalanmış durumda. İlhamın açık, kalbin ferah; dileklerin için evrenle uyum içindesin.',
      future: 'Parlak, huzurlu ve ilham dolu bir dönem ufukta; uzun zamandır hayalini kurduğun bir ışık gerçek olacak.'
    },
    {
      id: 'moon', numeral: 'XVIII', name: 'Ay — Rüya & Sezgi', symbol: '☾', element: 'Su', tone: 'mystic',
      grad: 'linear-gradient(145deg, #0f2027, #2c5364, #8a2be2)', glow: '#9d8df1',
      past: 'Sisli belirsizlikler ve yoğun rüyalar arasında yönünü bulmaya çalıştığın duygusal bir dönemden geçtin.',
      present: 'Gecenin ışığında gölgeler olduğundan büyük görünebilir. Korkuyla değil, keskin sezgilerinle hareket et.',
      future: 'Sis dağıldığında bilinçaltının sana fısıldadığı gizli bir yetenek veya derin bir gerçek aydınlığa kavuşacak.'
    },
    {
      id: 'sun', numeral: 'XIX', name: 'Güneş — Altın Parıltı', symbol: '☀', element: 'Ateş', tone: 'light',
      grad: 'linear-gradient(145deg, #ff512f, #f09819, #ffd200)', glow: '#ffd200',
      past: 'Seni gülümseten, özgüvenini tazeleyen ve kalbini ısıtan parlak bir başarı veya anı enerjini yükseltti.',
      present: 'Şu an hayatının en berrak ve canlı ışığındasın. Neşeni ve yeteneğini saklama; sahne senin.',
      future: 'Tartışmasız bir başarı, neşe ve görünürlük geliyor. Gölgeler tamamen çekilecek ve emeklerin parlayacak.'
    },
    {
      id: 'judgement', numeral: 'XX', name: 'Uyanış — Çağrı', symbol: '✺', element: 'Ateş', tone: 'power',
      grad: 'linear-gradient(145deg, #4b1248, #c31432, #00d2ff)', glow: '#f72585',
      past: 'Geçmiş deneyimlerini affedip onlardan çıkardığın derslerle kendini yeniden değerlendirdiğin bir eşik aştın.',
      present: 'İçinden gelen yüksek bir çağrı seni bir üst seviyeye davet ediyor. Artık eski küçük hedefler sana dar geliyor.',
      future: 'Hayatında ses getiren bir sıçrama ve yeniden doğuş yaşanacak; gerçek potansiyelinle bütünleşeceksin.'
    },
    {
      id: 'world', numeral: 'XXI', name: 'Dünya — Kusursuz Bütünlük', symbol: '◉', element: 'Toprak', tone: 'light',
      grad: 'linear-gradient(145deg, #11998e, #38ef7d, #8a2be2)', glow: '#38ef7d',
      past: 'Uzun soluklu bir yolculuğu olgunlukla olgunlaştırdın; artık büyük resmin tüm parçalarını görebiliyorsun.',
      present: 'Tamamlanma ve gurur anındasın. Çabalarının birleşip anlamlı bir bütüne dönüştüğünü hissediyorsun.',
      future: 'Büyük bir döngü zaferle kapanırken, seni çok daha geniş ufuklara ve yeni dünyalara taşıyacak kapı açılacak.'
    }
  ];

  const POSITIONS = [
    { key: 'past', label: '1. Kart • Geçmiş' },
    { key: 'present', label: '2. Kart • Şimdi' },
    { key: 'future', label: '3. Kart • Yakın Gelecek' }
  ];

  const ELEMENT_SYNERGY = {
    Ateş: 'Açılımında Ateş elementi baskın: tutku, cesaret ve hızlı aksiyon dönemindesin. Fikirlerini bekletmeden harekete geçir.',
    Su: 'Açılımında Su elementi baskın: sezgilerin, kalbin ve duygusal derinliğin pusulan olacak. İç sesine güven.',
    Hava: 'Açılımında Hava elementi baskın: zihin berraklığı, güçlü iletişim ve stratejik kararlar seni öne çıkaracak.',
    Toprak: 'Açılımında Toprak elementi baskın: somut başarı, sabır, istikrar ve kalıcı sonuçlar inşa ediyorsun.'
  };

  // Durum makinesi: idle | shuffling | picking | revealed
  let phase = 'idle';
  let remainingDeck = [];
  let lastReadingIds = new Set();
  let tableCards = []; // Masaya yayılan 9 benzersiz kart
  let selectedCards = []; // Kullanıcının seçtiği 3 kart

  function shuffle(array) {
    const copy = [...array];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function pullUniqueTableCards(count = 9) {
    if (remainingDeck.length < count) {
      const fresh = shuffle(DECK);
      const nonRecent = fresh.filter((c) => !lastReadingIds.has(c.id));
      const recent = fresh.filter((c) => lastReadingIds.has(c.id));
      remainingDeck = [...nonRecent, ...recent];
    }
    return remainingDeck.splice(0, count);
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function updateCounter() {
    const counterEl = document.getElementById('tarot-deck-counter');
    if (counterEl) {
      counterEl.textContent = `22 Büyük Arkana • Havuzda kalan: ${remainingDeck.length} kart`;
    }
  }

  function setStatus(text) {
    const statusEl = document.getElementById('tarot-status-text');
    if (statusEl) statusEl.textContent = text;
  }

  function buildSynergyReading(cards) {
    const [c1, c2, c3] = cards;
    const elemCount = {};
    cards.forEach((c) => {
      elemCount[c.element] = (elemCount[c.element] || 0) + 1;
    });
    const topElem = Object.entries(elemCount).sort((a, b) => b[1] - a[1])[0];
    const elementNote =
      topElem[1] >= 2
        ? ELEMENT_SYNERGY[topElem[0]]
        : 'Üç farklı elementin birleşimi nadir bir kozmik denge kuruyor; zihin, kalp ve eylem aynı anda hizalanıyor.';

    let arcNote = '';
    if (c1.tone === 'change' && (c3.tone === 'light' || c3.tone === 'power')) {
      arcNote = 'Geçmişteki dönüşüm ve sarsıntıların ardından ufukta net bir yükseliş ve parıltı görünüyor.';
    } else if (c2.tone === 'mystic' && c3.tone === 'power') {
      arcNote = 'Şu anki derin sezgin, yakın gelecekte kontrolü eline alacağın güçlü bir hamleye dönüşecek.';
    } else if (c3.tone === 'change') {
      arcNote = 'Yaklaşan değişim rüzgarı eski kabukları kırman için geliyor; esnek kalırsan kazanan sen olacaksın.';
    } else {
      arcNote = `${c1.name.split('—')[0].trim()} kökünden doğan yolculuğun, ${c2.name.split('—')[0].trim()} odağıyla güçlenip ${c3.name.split('—')[0].trim()} enerjisinde zirveye ulaşıyor.`;
    }

    return { elementNote, arcNote };
  }

  function renderFanSpread() {
    const fanEl = document.getElementById('tarot-fan-spread');
    if (!fanEl) return;
    fanEl.classList.remove('hidden');

    const total = tableCards.length;
    const mid = (total - 1) / 2;

    fanEl.innerHTML = tableCards
      .map((card, idx) => {
        const offset = idx - mid;
        const angle = offset * 6.5;
        const drop = Math.abs(offset) * Math.abs(offset) * 2.2;
        const picked = selectedCards.some((s) => s.id === card.id);
        return `
        <button type="button"
          class="tarot-pick-card ${phase === 'shuffling' ? 'shuffling' : ''} ${picked ? 'picked' : ''}"
          data-pick-idx="${idx}"
          style="--angle:${angle}deg; --drop:${drop}px; --i:${idx};"
          ${picked || phase !== 'picking' ? 'disabled' : ''}
          aria-label="Tarot kartı ${idx + 1}">
          <span class="pick-star">✦</span>
          <span class="pick-num">${idx + 1}</span>
        </button>`;
      })
      .join('');
  }

  function renderChosenSlots() {
    const stage = document.getElementById('tarot-cards-stage');
    if (!stage) return;

    stage.innerHTML = POSITIONS.map((pos, i) => {
      const card = selectedCards[i];
      if (!card) {
        return `
        <div class="tarot-slot">
          <span class="tarot-pos-label">${pos.label}</span>
          <div class="tarot-placeholder">
            <span>✦</span>
            <small>${i === selectedCards.length && phase === 'picking' ? 'Yukarıdan kartını seç' : 'Bekleniyor'}</small>
          </div>
        </div>`;
      }

      const posText = card[pos.key];
      return `
      <div class="tarot-slot">
        <span class="tarot-pos-label">${pos.label}</span>
        <div class="tarot-card" data-chosen-idx="${i}" style="--card-glow:${card.glow};">
          <div class="tarot-card-inner">
            <div class="tarot-face tarot-back">
              <div class="tarot-back-ornament">
                <span class="tarot-back-star">✦</span>
                <small>Açılıyor...</small>
              </div>
            </div>
            <div class="tarot-face tarot-front" style="background:${card.grad};">
              <div class="tarot-front-top">
                <span>${card.numeral}</span>
                <span>${card.element}</span>
              </div>
              <div class="tarot-symbol">${card.symbol}</div>
              <div class="tarot-front-bottom">
                <h4>${escapeHtml(card.name)}</h4>
                <p>${escapeHtml(posText)}</p>
              </div>
            </div>
          </div>
        </div>
      </div>`;
    }).join('');

    // Yeni eklenen kartı 3D animasyonla çevir
    stage.querySelectorAll('.tarot-card').forEach((el, idx) => {
      const isNewest = idx === selectedCards.length - 1;
      if (!isNewest) {
        el.classList.add('flipped');
      } else {
        setTimeout(() => el.classList.add('flipped'), 90);
      }
      el.addEventListener('click', () => el.classList.toggle('flipped'));
    });
  }

  function renderHistory() {
    const histEl = document.getElementById('tarot-history-list');
    if (!histEl) return;
    const list = window.SaMiRaStore?.getState?.()?.tarotHistory || [];
    if (!list.length) {
      histEl.innerHTML = '<small class="panel-sub">Henüz kayıtlı bir tarot açılımı yok.</small>';
      return;
    }
    histEl.innerHTML = list
      .map(
        (item) => `
        <div class="history-row">
          <div>
            <strong>${escapeHtml(item.cards.join(' • '))}</strong>
            <small class="panel-sub" style="display:block;">${escapeHtml(item.summary)}</small>
          </div>
          <span class="tag">${escapeHtml(item.date)}</span>
        </div>`
      )
      .join('');
  }

  function renderSummary() {
    const summaryEl = document.getElementById('tarot-summary');
    if (!summaryEl || selectedCards.length < 3) return;
    const { elementNote, arcNote } = buildSynergyReading(selectedCards);
    const shortNames = selectedCards.map((c) => c.name.split('—')[0].trim());

    window.SaMiRaStore?.addTarotHistory?.({
      cards: shortNames,
      summary: arcNote
    });

    summaryEl.classList.remove('hidden');
    summaryEl.innerHTML = `
      <h4>✦ 3 Kartlık Kozmik Sentez (${shortNames.map(escapeHtml).join(' • ')})</h4>
      <p class="panel-sub" style="color:#f5ebff; margin-top:8px; line-height:1.65;">${escapeHtml(arcNote)}</p>
      <p class="panel-sub" style="color:#ffe29a; margin-top:6px; line-height:1.55;">${escapeHtml(elementNote)}</p>
    `;
    renderHistory();
  }

  function startShuffleAndPick() {
    if (phase === 'shuffling') return;
    window.SaMiRaVoice?.playChime?.(520, 0.14);

    selectedCards = [];
    document.getElementById('tarot-summary')?.classList.add('hidden');
    tableCards = pullUniqueTableCards(9);
    updateCounter();

    phase = 'shuffling';
    setStatus('22 Büyük Arkana karılıyor... Niyetine odaklan.');
    renderFanSpread();
    renderChosenSlots();

    setTimeout(() => {
      phase = 'picking';
      setStatus('Kartlar hazır! Sezgilerinle 3 kart seç (1/3 — Geçmiş).');
      renderFanSpread();
      renderChosenSlots();
    }, 950);
  }

  function handleCardPick(idx) {
    if (phase !== 'picking') return;
    const card = tableCards[idx];
    if (!card || selectedCards.some((c) => c.id === card.id)) return;

    window.SaMiRaVoice?.playChime?.(620 + selectedCards.length * 90, 0.09);
    selectedCards.push(card);

    if (selectedCards.length < 3) {
      const nextLabels = ['', '2/3 — Şimdi', '3/3 — Yakın Gelecek'];
      setStatus(`Harika! Şimdi sıradaki kartını seç (${nextLabels[selectedCards.length]}).`);
      renderFanSpread();
      renderChosenSlots();
    } else {
      phase = 'revealed';
      lastReadingIds = new Set(selectedCards.map((c) => c.id));
      // Seçilmeyen 6 kartı tekrar desteye geri iade et ki havuz gereksiz yere tükenmesin
      const unpicked = tableCards.filter((c) => !lastReadingIds.has(c.id));
      remainingDeck.push(...shuffle(unpicked));
      updateCounter();

      setStatus('3 kartın açıldı! Kartlara dokunarak ön/arka yüzü inceleyebilirsin.');
      document.getElementById('tarot-fan-spread')?.classList.add('hidden');
      renderChosenSlots();
      renderSummary();
    }
  }

  function init() {
    updateCounter();
    renderHistory();
    document.getElementById('btn-draw-tarot')?.addEventListener('click', startShuffleAndPick);
    document.getElementById('tarot-fan-spread')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-pick-idx]');
      if (!btn || btn.disabled) return;
      handleCardPick(Number(btn.dataset.pickIdx));
    });
  }

  window.SaMiRaTarot = {
    init,
    startShuffleAndPick,
    pullUniqueTableCards,
    buildSynergyReading,
    DECK_SIZE: DECK.length
  };
})();

```

---

## 24. Burçlar, Uyum & Mizah Modülü (js/horoscope.js)
- **Dosya Yolu:** `js/horoscope.js` (359 satır)
- **Günlük Hayat Benzetmesi:** Her gün değişen küçük bir astroloji ve tebessüm köşesidir.
- **Neden Yaptık?** 12 burç için günlük/haftalık yorum, 144 kombinasyonlu uyum analizi, sesli okuma ve Türkçe burç şakaları sunar.
- **Nasıl Çalışır?** Yılın gün/hafta sayısına göre sabit indeksleme (deterministic seeding) kullanarak 0 API maliyetiyle gün içi tutarlı yorumlar üretir.

```javascript
/**
 * SaMiRa Burçlar, Uyum Analizi & Burç Mizahı Modülü (js/horoscope.js)
 *
 * Programlama & Algoritma Kavramları:
 * 1) Deterministic Seeding (Tarih Tabanlı Sabit İndeksleme):
 *    Günlük yorumlar yılın gününe (dayOfYear), haftalık yorumlar yılın haftasına (weekOfYear) göre hesaplanır.
 *    Böylece aynı gün sayfayı yenileyince yorum değişmez, ertesi gün otomatik güncellenir (0 API maliyeti).
 * 2) Kural Tabanlı Uyum Matrisi (Element + Zıtlık + Açı Analizi):
 *    12x12 = 144 burç ikilisi için statik 144 paragraf yazmak yerine astrolojik element/açı kurallarıyla
 *    dinamik puan ve yorum üretilir (DRY — Don't Repeat Yourself prensibi).
 */
(function () {
  const SIGNS = [
    { id: 'koc', name: 'Koç', symbol: '♈', dates: '21 Mar – 19 Nis', element: 'Ateş', planet: 'Mars', luckyColor: 'Kızıl', luckyNum: 9, trait: 'cesur ve hızlı' },
    { id: 'boga', name: 'Boğa', symbol: '♉', dates: '20 Nis – 20 May', element: 'Toprak', planet: 'Venüs', luckyColor: 'Zümrüt', luckyNum: 6, trait: 'kararlı ve konforuna düşkün' },
    { id: 'ikizler', name: 'İkizler', symbol: '♊', dates: '21 May – 20 Haz', element: 'Hava', planet: 'Merkür', luckyColor: 'Sarı', luckyNum: 5, trait: 'zeki ve meraklı' },
    { id: 'yengec', name: 'Yengeç', symbol: '♋', dates: '21 Haz – 22 Tem', element: 'Su', planet: 'Ay', luckyColor: 'Gümüş', luckyNum: 2, trait: 'sezgisel ve koruyucu' },
    { id: 'aslan', name: 'Aslan', symbol: '♌', dates: '23 Tem – 22 Ağu', element: 'Ateş', planet: 'Güneş', luckyColor: 'Altın', luckyNum: 1, trait: 'karizmatik ve lider' },
    { id: 'basak', name: 'Başak', symbol: '♍', dates: '23 Ağu – 22 Eyl', element: 'Toprak', planet: 'Merkür', luckyColor: 'Lacivert', luckyNum: 4, trait: 'detaycı ve analitik' },
    { id: 'terazi', name: 'Terazi', symbol: '♎', dates: '23 Eyl – 22 Eki', element: 'Hava', planet: 'Venüs', luckyColor: 'Pudra Mor', luckyNum: 7, trait: 'zarif ve dengeli' },
    { id: 'akrep', name: 'Akrep', symbol: '♏', dates: '23 Eki – 21 Kas', element: 'Su', planet: 'Plüton', luckyColor: 'Bordo', luckyNum: 8, trait: 'derin ve stratejik' },
    { id: 'yay', name: 'Yay', symbol: '♐', dates: '22 Kas – 21 Ara', element: 'Ateş', planet: 'Jüpiter', luckyColor: 'Mor', luckyNum: 3, trait: 'özgür ve iyimser' },
    { id: 'oglak', name: 'Oğlak', symbol: '♑', dates: '22 Ara – 19 Oca', element: 'Toprak', planet: 'Satürn', luckyColor: 'Antrasit', luckyNum: 10, trait: 'disiplinli ve hırslı' },
    { id: 'kova', name: 'Kova', symbol: '♒', dates: '20 Oca – 18 Şub', element: 'Hava', planet: 'Uranüs', luckyColor: 'Turkuaz', luckyNum: 11, trait: 'özgün ve vizyoner' },
    { id: 'balik', name: 'Balık', symbol: '♓', dates: '19 Şub – 20 Mar', element: 'Su', planet: 'Neptün', luckyColor: 'Lila', luckyNum: 12, trait: 'hayalperest ve empatik' }
  ];

  const DAILY_GENERAL = [
    'Bugün enerjin yüksek ve dikkat çekici. Uzun süredir aklında dönen bir fikri somutlaştırmak için harika bir zemin var.',
    'Sakin ama keskin bir gözlem gücün devrede. Acele etmeden attığın küçük bir adım günün sonunda büyük fark yaratacak.',
    'İletişim trafiğin hızlanıyor; beklenmedik bir mesaj veya sohbet gününün yönünü keyifli bir tarafa çevirebilir.',
    'Kendine sınır koymak ve önceliklerini netleştirmek sana müthiş bir hafiflik verecek. Her şeye yetişmek zorunda değilsin.',
    'Sezgilerin bugün radar gibi çalışıyor. Mantığının yanında iç sesine de kulak verirsen en doğru kararı yakalarsın.',
    'Küçük bir rutin değişikliği yaratıcılığını ateşleyecek. Yeni bir mekan, yeni bir müzik veya taze bir plan sana çok iyi gelecek.'
  ];

  const DAILY_LOVE = [
    'Duygularını açık ve net ifade etmek aradaki buzları eritiyor; samimiyetin bugün en büyük çekim gücün.',
    'Küçük jestler ve içten bir ilgi karşı tarafta düşündüğünden çok daha derin bir etki bırakacak.',
    'Geçmişe takılmak yerine bugünün enerjisine odaklan; yeni ve taze bir sohbet kalbini ısıtabilir.',
    'Kendi değerini bilerek durduğunda doğru insanlar zaten sana doğal olarak çekiliyor.'
  ];

  const DAILY_WORK = [
    'Okul veya iş tarafında ertelediğin tek bir işi bitirmek günün geri kalanında motivasyonunu ikiye katlayacak.',
    'Detaylara gösterdiğin özen bugün fark edilecek; planlı ilerlemek sana ekstra zaman kazandıracak.',
    'Ekip çalışmasında fikirlerini net söylemekten çekinme; pratik çözümün herkesin işini kolaylaştırabilir.',
    'Kısa bir mola verip büyük resme bakmak tıkandığın bir konuda anında yeni bir yol görmeni sağlayacak.'
  ];

  const WEEKLY_THEMES = [
    'Bu hafta senin için netleşme ve hızlanma haftası. Haftanın ilk yarısında planlarını toparlayıp, perşembe itibarıyla somut sonuçlar almaya başlayacaksın. Hafta sonu ise sosyal enerjin tavan yapıyor.',
    'Bu hafta içsel denge ve stratejik hamleler ön planda. Gereksiz yükleri eleyip gerçekten seni büyüten hedeflere odaklandığında, hafta bitmeden kendinle gurur duyacağın bir eşik aşacaksın.',
    'İletişim, yeni bağlantılar ve sürpriz gelişmeler haftası! Özellikle çarşamba ve cuma günleri beklenmedik bir fırsat veya güzel bir haber moralini yükseltebilir.',
    'Yaratıcılığının ve sezgilerinin parladığı bir haftadasın. Hem kişisel projelerinde hem ilişkilerinde kendi tarzını ortaya koyduğunda etkileyici bir iz bırakacaksın.'
  ];

  // Türkçe Burç Mizahı / Günlük Burç Şakaları
  const ZODIAC_JOKES = [
    { sign: 'Akrep', text: 'Mahalle yanarken Akrep burçları: "Yangını kimin çıkardığını 3 ay önceden biliyordum, şimdi kahvemi aldım sadece izliyorum."' },
    { sign: 'Koç', text: 'Mahalle yanarken Koç burçları: İtfaiyeyi beklemeden hortumu eline alıp "Çekilin ben hallediyorum!" diye olay yerine dalar.' },
    { sign: 'Boğa', text: 'Mahalle yanarken Boğa burçları: "Bir dakika, önce buzdolabındaki sarmaları kurtaralım, aç karnına panik yapamam."' },
    { sign: 'İkizler', text: 'Mahalle yanarken İkizler burçları: Aynı anda 3 farklı WhatsApp grubuna canlı yayın açıp her birine olayı farklı açıdan anlatır.' },
    { sign: 'Yengeç', text: 'Mahalle yanarken Yengeç burçları: "Ya komşunun kedisi korktuysa? Gelin hepiniz bize geçin, sıcak çorba yaptım."' },
    { sign: 'Aslan', text: 'Mahalle yanarken Aslan burçları: Alevlerin ışığı yüzüne en güzel nereden vuruyor diye bakıp havalı bir duruşla röportaj verir.' },
    { sign: 'Başak', text: 'Mahalle yanarken Başak burçları: "Ben size geçen hafta o priz gevşek demiştim, dinlemediniz. Şimdi sıraya girin, tahliyeyi alfabetik yapıyoruz."' },
    { sign: 'Terazi', text: 'Mahalle yanarken Terazi burçları: "Acaba yangına mı üzülsem yoksa itfaiyecilerin üniforması çok şık mı desem, karar veremiyorum."' },
    { sign: 'Yay', text: 'Mahalle yanarken Yay burçları: "Vay be ne aksiyon! Hazır evden çıkmışken bu gece başka şehre mi kaçsak?"' },
    { sign: 'Oğlak', text: 'Mahalle yanarken Oğlak burçları: Sigorta poliçesini PDF olarak açar, zarar tablosunu Excelde hesaplamaya başlar.' },
    { sign: 'Kova', text: 'Mahalle yanarken Kova burçları: "Aslında geleneksel su yerine ultrasonik ses dalgasıyla söndüren bir sistem tasarlasak..."' },
    { sign: 'Balık', text: 'Mahalle yanarken Balık burçları: Kulaklığını takmış, dumanlara bakıp "Hayat ne kadar geçici..." diye kafasında hüzünlü klip çeker.' },
    { sign: 'Akrep', text: 'Akrep burcuna "Sana bir sırrım var" dediğinde: "Anlat bakalım, benim bildiğim versiyonla tutuyor mu kontrol edeyim."' },
    { sign: 'Başak', text: 'Başak burcunun "Hızlıca bir göz atayım" dediği proje 4 saat sonra 12 sayfalık hata raporuyla geri döner.' },
    { sign: 'Terazi', text: 'Terazi burcuyla akşam yemeği seçmek: 45 dakika menü inceleyip "Sen ne istersen onu yiyelim ama o olmasın" cevabını almak.' },
    { sign: 'İkizler', text: 'İkizler burcu bir planı iptal edip 10 dakika sonra "Hadi hazırlan çıkıyoruz!" diye seni kapıda bekleyebilir.' }
  ];

  let selectedSignId = 'akrep';
  let activePeriodTab = 'daily'; // 'daily' | 'weekly'
  let jokePool = [];

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getDayOfYear() {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    return Math.floor((now - start) / (1000 * 60 * 60 * 24));
  }

  function getSignById(id) {
    return SIGNS.find((s) => s.id === id) || SIGNS[0];
  }

  function getReading(signId, period = 'daily') {
    const idx = SIGNS.findIndex((s) => s.id === signId);
    const sign = SIGNS[idx >= 0 ? idx : 0];
    const day = getDayOfYear();
    const week = Math.floor(day / 7);

    if (period === 'weekly') {
      const wIdx = (week + idx * 3) % WEEKLY_THEMES.length;
      const loveIdx = (week + idx) % DAILY_LOVE.length;
      const workIdx = (week + idx * 2) % DAILY_WORK.length;
      return {
        title: `${sign.symbol} ${sign.name} — Haftalık Yorum`,
        general: `${sign.trait.charAt(0).toUpperCase() + sign.trait.slice(1)} doğanla bu hafta öne çıkıyorsun. ${WEEKLY_THEMES[wIdx]}`,
        love: DAILY_LOVE[loveIdx],
        work: DAILY_WORK[workIdx],
        meta: `Element: ${sign.element} • Yönetici: ${sign.planet} • Şanslı Renk: ${sign.luckyColor}`
      };
    }

    const gIdx = (day + idx * 2) % DAILY_GENERAL.length;
    const lIdx = (day + idx) % DAILY_LOVE.length;
    const wIdx = (day + idx * 3) % DAILY_WORK.length;
    return {
      title: `${sign.symbol} ${sign.name} — Günlük Yorum`,
      general: `${DAILY_GENERAL[gIdx]} (${sign.planet} etkisiyle ${sign.trait} yönün bugün parlıyor.)`,
      love: DAILY_LOVE[lIdx],
      work: DAILY_WORK[wIdx],
      meta: `Element: ${sign.element} • Şanslı Renk: ${sign.luckyColor} • Şanslı Sayı: ${(sign.luckyNum + (day % 5))}`
    };
  }

  function calculateCompatibility(idA, idB) {
    const idxA = SIGNS.findIndex((s) => s.id === idA);
    const idxB = SIGNS.findIndex((s) => s.id === idB);
    const a = SIGNS[idxA >= 0 ? idxA : 0];
    const b = SIGNS[idxB >= 0 ? idxB : 0];

    const dist = Math.min(Math.abs(idxA - idxB), 12 - Math.abs(idxA - idxB));
    const pairElem = new Set([a.element, b.element]);

    let overall = 72;
    let headline = 'Dengeli & Öğretici Uyum';
    let summary = `${a.name} ve ${b.name} farklı pencerelerden bakarak birbirini geliştiren ilginç bir ikili oluşturur.`;

    if (a.id === b.id) {
      overall = 86;
      headline = 'Ayna Etkisi — Aynı Frekans';
      summary = `İki ${a.name} bir araya geldiğinde birbirini tek bakışta anlar; tek risk inatlaşma anlarında ikinizin de geri adım atmaması!`;
    } else if (a.element === b.element) {
      overall = 92;
      headline = `Aynı Element (${a.element}) — Doğal Çekim`;
      summary = `${a.name} ile ${b.name} aynı ${a.element} enerjisini paylaşır. Zahmetsiz bir akış, güçlü anlayış ve yüksek sinerji var.`;
    } else if ((pairElem.has('Ateş') && pairElem.has('Hava')) || (pairElem.has('Toprak') && pairElem.has('Su'))) {
      overall = 88;
      headline = 'Birbirini Besleyen Elementler';
      summary = `${a.element} ve ${b.element} uyumu şahane! ${a.name} ile ${b.name} birbirinin eksiklerini zarafetle tamamlar.`;
    } else if (dist === 6) {
      overall = 84;
      headline = 'Zıt Burçların Mıknatıs Çekimi';
      summary = `Astrolojide zıt kutuplar birbirini çeker! ${a.name} ve ${b.name} arasında yüksek tutku ve yoğun bir elektrik var.`;
    } else if (dist === 3) {
      overall = 64;
      headline = 'Kıvılcımlı & Heyecanlı Açı';
      summary = `${a.name} ve ${b.name} arasında tempo farkı olabilir; ama iletişim açık tutulursa çok güçlü ve dinamik bir bağa dönüşür.`;
    } else {
      overall = 74;
      headline = 'Sürprizli & Merak Uyandıran İkili';
      summary = `${a.name} (${a.element}) ve ${b.name} (${b.element}) birbirine farklı dünyaların kapısını açar; sabırla çok keyifli bir denge kurulur.`;
    }

    const love = Math.min(99, Math.max(52, overall + ((idxA + idxB) % 7) - 2));
    const friend = Math.min(99, Math.max(55, overall + ((idxA * 2 + idxB) % 9) - 3));
    const comm = Math.min(99, Math.max(50, overall + (a.element === 'Hava' || b.element === 'Hava' ? 6 : -2)));

    return { a, b, overall, love, friend, comm, headline, summary };
  }

  function getNextJoke(preferSignName = '') {
    if (!jokePool.length) {
      jokePool = [...ZODIAC_JOKES].sort(() => Math.random() - 0.5);
    }
    if (preferSignName) {
      const matchIdx = jokePool.findIndex((j) => j.sign === preferSignName);
      if (matchIdx !== -1) {
        return jokePool.splice(matchIdx, 1)[0];
      }
    }
    return jokePool.pop();
  }

  function renderMoonBanner() {
    const moonEl = document.getElementById('astronomy-moon');
    if (!moonEl) return;
    const knownNewMoon = new Date('2024-01-11T11:57:00Z').getTime();
    const synodicMonth = 29.53058867 * 24 * 60 * 60 * 1000;
    const phaseRatio = (((Date.now() - knownNewMoon) % synodicMonth) + synodicMonth) % synodicMonth / synodicMonth;
    let phaseName = 'Yeni Ay';
    if (phaseRatio > 0.06 && phaseRatio <= 0.22) phaseName = 'Hilal (Büyüyen)';
    else if (phaseRatio <= 0.28) phaseName = 'İlk Dördün';
    else if (phaseRatio <= 0.47) phaseName = 'Şişkin Ay (Büyüyen)';
    else if (phaseRatio <= 0.53) phaseName = 'Dolunay';
    else if (phaseRatio <= 0.72) phaseName = 'Şişkin Ay (Küçülen)';
    else if (phaseRatio <= 0.78) phaseName = 'Son Dördün';
    else if (phaseRatio <= 0.94) phaseName = 'Hilal (Küçülen)';

    const illum = Math.round((1 - Math.cos(phaseRatio * 2 * Math.PI)) * 50);
    moonEl.innerHTML = `
      <div class="item-row">
        <div>
          <strong>☾ Gökyüzü Notu: ${phaseName}</strong>
          <small class="panel-sub"> • Aydınlanma %${illum} • ${new Date().toLocaleDateString('tr-TR')}</small>
        </div>
        <span class="tag">Canlı Evre</span>
      </div>
    `;
  }

  function renderSignPicker() {
    const grid = document.getElementById('zodiac-grid');
    if (!grid) return;
    grid.innerHTML = SIGNS.map(
      (s) => `
      <button type="button" class="zodiac-btn ${s.id === selectedSignId ? 'active' : ''}" data-sign-id="${s.id}">
        <span class="zodiac-sym">${s.symbol}</span>
        <strong>${s.name}</strong>
        <small>${s.dates}</small>
      </button>`
    ).join('');
  }

  function renderReading() {
    const box = document.getElementById('horoscope-reading');
    if (!box) return;
    const r = getReading(selectedSignId, activePeriodTab);

    document.querySelectorAll('[data-horoscope-tab]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.horoscopeTab === activePeriodTab);
    });

    box.innerHTML = `
      <div class="item-row" style="flex-wrap:wrap; gap:8px;">
        <h3>${escapeHtml(r.title)}</h3>
        <div style="display:flex; align-items:center; gap:8px;">
          <button type="button" class="btn-ghost mini-btn" id="btn-listen-horoscope">Dinle</button>
          <span class="tag">${activePeriodTab === 'daily' ? 'Günlük' : 'Haftalık'}</span>
        </div>
      </div>
      <p class="panel-sub" style="color:#f4ecff; margin-top:8px; line-height:1.6;">${escapeHtml(r.general)}</p>
      <div class="horoscope-subgrid">
        <div class="stat-box"><small>♥ Aşk & İlişkiler</small><p class="panel-sub" style="color:#eee;">${escapeHtml(r.love)}</p></div>
        <div class="stat-box"><small>✦ Kariyer & Okul</small><p class="panel-sub" style="color:#eee;">${escapeHtml(r.work)}</p></div>
      </div>
      <small class="panel-sub" style="display:block; margin-top:10px; color:#ffe29a;">${escapeHtml(r.meta)}</small>
    `;

    document.getElementById('btn-listen-horoscope')?.addEventListener('click', () => {
      const spoken = `${r.title}. ${r.general} Aşk ve ilişkiler: ${r.love} Kariyer ve okul: ${r.work}`;
      window.SaMiRaVoice?.speak?.(spoken, null, true);
    });
  }

  function renderJoke(preferCurrentSign = false) {
    const box = document.getElementById('zodiac-joke-text');
    const tag = document.getElementById('zodiac-joke-sign');
    if (!box) return;
    const signName = preferCurrentSign ? getSignById(selectedSignId).name : '';
    const joke = getNextJoke(signName);
    if (tag) tag.textContent = joke.sign;
    box.textContent = joke.text;
  }

  function renderCompatibility() {
    const selA = document.getElementById('compat-sign-a');
    const selB = document.getElementById('compat-sign-b');
    const out = document.getElementById('compat-result');
    if (!selA || !selB || !out) return;

    const res = calculateCompatibility(selA.value, selB.value);
    out.classList.remove('hidden');
    out.innerHTML = `
      <div class="item-row">
        <div>
          <strong>${res.a.symbol} ${res.a.name} + ${res.b.symbol} ${res.b.name}</strong>
          <p class="panel-sub" style="color:#ffe29a;">${escapeHtml(res.headline)}</p>
        </div>
        <span class="compat-score">%${res.overall}</span>
      </div>
      <p class="panel-sub" style="color:#f4ecff; margin:10px 0; line-height:1.55;">${escapeHtml(res.summary)}</p>
      <div class="trait-bars">
        <div class="trait-row">
          <div class="item-row"><small>Aşk Uyumu</small><small>%${res.love}</small></div>
          <div class="progress-bar-track small-track"><div class="progress-bar-fill" style="width:${res.love}%"></div></div>
        </div>
        <div class="trait-row">
          <div class="item-row"><small>Arkadaşlık</small><small>%${res.friend}</small></div>
          <div class="progress-bar-track small-track"><div class="progress-bar-fill" style="width:${res.friend}%"></div></div>
        </div>
        <div class="trait-row">
          <div class="item-row"><small>İletişim</small><small>%${res.comm}</small></div>
          <div class="progress-bar-track small-track"><div class="progress-bar-fill" style="width:${res.comm}%"></div></div>
        </div>
      </div>
    `;
  }

  function init() {
    const savedSign = window.SaMiRaStore?.getState?.()?.profile?.zodiacSign;
    if (savedSign && SIGNS.some((s) => s.id === savedSign)) {
      selectedSignId = savedSign;
    }

    const selA = document.getElementById('compat-sign-a');
    const selB = document.getElementById('compat-sign-b');
    if (selA && selB) {
      const opts = SIGNS.map((s) => `<option value="${s.id}">${s.symbol} ${s.name}</option>`).join('');
      selA.innerHTML = opts;
      selB.innerHTML = opts;
      selA.value = selectedSignId;
      selB.value = selectedSignId === 'akrep' ? 'balik' : 'akrep';
    }

    document.getElementById('zodiac-grid')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-sign-id]');
      if (!btn) return;
      selectedSignId = btn.dataset.signId;
      window.SaMiRaStore?.updateProfile?.({ zodiacSign: selectedSignId });
      if (selA) selA.value = selectedSignId;
      renderSignPicker();
      renderReading();
      renderJoke(true);
    });

    document.querySelectorAll('[data-horoscope-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activePeriodTab = btn.dataset.horoscopeTab;
        renderReading();
      });
    });

    document.getElementById('btn-calc-compat')?.addEventListener('click', renderCompatibility);
    document.getElementById('btn-next-joke')?.addEventListener('click', () => renderJoke(false));

    renderMoonBanner();
    renderSignPicker();
    renderReading();
    renderJoke(true);
    renderCompatibility();
  }

  window.SaMiRaHoroscope = {
    init,
    getReading,
    calculateCompatibility,
    getNextJoke,
    SIGNS_COUNT: SIGNS.length,
    JOKES_COUNT: ZODIAC_JOKES.length
  };
})();

```

---

## 25. 6 Ayrı Sayfalı Oyun Merkezi (js/games.js)
- **Dosya Yolu:** `js/games.js` (447 satır)
- **Günlük Hayat Benzetmesi:** İçinde 6 farklı masa/oda bulunan küçük bir eğlence salonudur.
- **Neden Yaptık?** Sayı Tahmin, Hafıza, 10 soruluk Quiz, Refleks (ms), 5 Harfli Kelime Avı ve Taş-Kağıt-Makas oyunlarını ayrı sayfalarda ve rekor takibiyle sunar.
- **Nasıl Çalışır?** Oyun lobisinden seçilen paneli gösterir, skorları SaMiRaStore.recordGameScore ile kaydeder ve kelime oyununda harfleri güvenli kaçışla çizer.

```javascript
/**
 * SaMiRa Oyunlar Modülü (js/games.js) — 6 Ayrı Oyun Sayfası + Oyun Lobisi
 * 1) Sayı Tahmin Düellosu
 * 2) Kozmik Hafıza Eşleştirme
 * 3) Mini Bilgi Yarışması (10 soru)
 * 4) Hızlı Refleks Testi (ms ölçer)
 * 5) 5 Harfli Kelime Avı (Türkçe)
 * 6) Taş – Kağıt – Makas (Seri düellosu)
 */
(function () {
  const GAME_TITLES = {
    guess: 'Sayı Tahmin Düellosu',
    memory: 'Kozmik Hafıza Eşleştirme',
    quiz: 'Mini Bilgi Yarışması',
    reflex: 'Hızlı Refleks Testi',
    word: '5 Harfli Kelime Avı',
    rps: 'Taş – Kağıt – Makas'
  };

  const QUIZ_QUESTIONS = [
    { q: 'Astrolojide Akrep burcunun elementi hangisidir?', opts: ['Ateş', 'Su', 'Hava', 'Toprak'], a: 1 },
    { q: 'Büyük Arkana Tarot destesi toplam kaç karttan oluşur?', opts: ['16', '18', '22', '24'], a: 2 },
    { q: 'Güneş sistemindeki en büyük gezegen hangisidir?', opts: ['Satürn', 'Jüpiter', 'Neptün', 'Mars'], a: 1 },
    { q: 'Hangi burç Hava elementine aittir?', opts: ['İkizler', 'Boğa', 'Yengeç', 'Oğlak'], a: 0 },
    { q: 'Ay’ın tüm yüzünün aydınlık göründüğü evre hangisidir?', opts: ['Yeni Ay', 'İlk Dördün', 'Dolunay', 'Hilal'], a: 2 },
    { q: 'Yönetici gezegeni Venüs olan iki burçtan biri hangisidir?', opts: ['Aslan', 'Terazi', 'Yay', 'Koç'], a: 1 },
    { q: 'Kızıl Gezegen olarak bilinen gezegen hangisidir?', opts: ['Mars', 'Merkür', 'Venüs', 'Uranüs'], a: 0 },
    { q: 'Tarotta "XVII — Yıldız" kartı en çok neyi simgeler?', opts: ['Umut ve ilham', 'Korku', 'Sabırsızlık', 'Durağanlık'], a: 0 },
    { q: 'Ateş elementinin üç burcu hangisinde doğru verilmiştir?', opts: ['Koç, Aslan, Yay', 'Boğa, Başak, Oğlak', 'İkizler, Terazi, Kova', 'Yengeç, Akrep, Balık'], a: 0 },
    { q: 'Halkalarıyla en çok tanınan gezegen hangisidir?', opts: ['Merkür', 'Satürn', 'Mars', 'Dünya'], a: 1 }
  ];

  const CLEAN_WORDS = [
    'AKREP', 'ASLAN', 'BAŞAK', 'BİLGE', 'CESUR',
    'DENGE', 'DOĞAL', 'GÜNEŞ', 'GÜZEL', 'HAYAL',
    'HUZUR', 'KADER', 'KADIN', 'MERAK', 'NABIZ',
    'PARLA', 'SABIR', 'SEVDA', 'TAROT', 'YANKI'
  ];

  function escapeLetter(ch) {
    return String(ch || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function updateScoreBadges() {
    const scores = window.SaMiRaStore?.getState?.()?.gameScores || {};
    const set = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };

    const gText = scores.guessBest ? `Rekor: ${scores.guessBest} deneme` : 'Rekor: —';
    const mText = scores.memoryBest ? `Rekor: ${scores.memoryBest} hamle` : 'Rekor: —';
    const qText = scores.quizBest !== null && scores.quizBest !== undefined ? `Rekor: ${scores.quizBest}/${QUIZ_QUESTIONS.length}` : 'Rekor: —';
    const rText = scores.reflexBest ? `Rekor: ${scores.reflexBest} ms` : 'Rekor: —';
    const wText = `Kazanma: ${scores.wordWins || 0}`;
    const rpsText = `En İyi Seri: ${scores.rpsStreakBest || 0}`;

    set('guess-best', gText);
    set('hub-guess-best', gText);
    set('memory-best', mText);
    set('hub-memory-best', mText);
    set('quiz-best', qText);
    set('hub-quiz-best', qText);
    set('reflex-best', rText);
    set('hub-reflex-best', rText);
    set('word-wins', wText);
    set('hub-word-wins', wText);
    set('rps-best', rpsText);
    set('hub-rps-best', rpsText);
  }

  function openGame(gameKey) {
    if (!GAME_TITLES[gameKey]) return;
    document.getElementById('games-hub')?.classList.add('hidden');
    document.getElementById('games-stage')?.classList.remove('hidden');
    const titleEl = document.getElementById('game-stage-title');
    if (titleEl) titleEl.textContent = GAME_TITLES[gameKey];

    document.querySelectorAll('.game-panel').forEach((p) => p.classList.remove('active'));
    document.getElementById(`game-panel-${gameKey}`)?.classList.add('active');
    updateScoreBadges();
  }

  function backToHub() {
    document.getElementById('games-stage')?.classList.add('hidden');
    document.getElementById('games-hub')?.classList.remove('hidden');
    updateScoreBadges();
  }

  // 1) Sayı Tahmin
  function setupGuessGame() {
    let targetNumber = Math.floor(Math.random() * 100) + 1;
    let attempts = 0;
    const guessInput = document.getElementById('guess-input');
    const feedback = document.getElementById('guess-feedback');

    document.getElementById('btn-guess')?.addEventListener('click', () => {
      const val = Number(guessInput.value);
      if (!val || val < 1 || val > 100) {
        feedback.textContent = 'Lütfen 1 ile 100 arasında bir sayı gir.';
        return;
      }
      attempts++;
      if (val === targetNumber) {
        const { isNewRecord } = window.SaMiRaStore.recordGameScore('guessBest', attempts, true);
        updateScoreBadges();
        feedback.textContent = `Tebrikler! ${attempts}. denemede ${targetNumber} sayısını buldun!${isNewRecord ? ' ★ Yeni rekor!' : ''}`;
      } else if (val < targetNumber) {
        feedback.textContent = `Daha BÜYÜK bir sayı dene. (Deneme: ${attempts})`;
      } else {
        feedback.textContent = `Daha KÜÇÜK bir sayı dene. (Deneme: ${attempts})`;
      }
    });

    document.getElementById('btn-guess-reset')?.addEventListener('click', () => {
      targetNumber = Math.floor(Math.random() * 100) + 1;
      attempts = 0;
      guessInput.value = '';
      feedback.textContent = 'Yeni sayı tuttum! Tahminini yaz.';
    });
  }

  // 2) Kozmik Hafıza
  function setupMemoryGame() {
    const symbols = ['★', '☾', '✦', '◎', '❖', '✧', '◈', '☀'];
    let deck = [];
    let opened = [];
    let moves = 0;
    let lock = false;
    const board = document.getElementById('memory-board');
    const movesEl = document.getElementById('memory-moves');
    const statusEl = document.getElementById('memory-status');

    function initMemory() {
      deck = [...symbols, ...symbols].sort(() => Math.random() - 0.5).map((sym, i) => ({
        id: i, sym, matched: false
      }));
      opened = [];
      moves = 0;
      lock = false;
      if (movesEl) movesEl.textContent = '0';
      if (statusEl) statusEl.textContent = '';
      renderMemory();
    }

    function renderMemory() {
      if (!board) return;
      board.innerHTML = deck
        .map((card) => {
          const isOpen = opened.includes(card.id) || card.matched;
          return `<button class="memory-tile ${isOpen ? 'open' : ''}" data-card-id="${card.id}">${isOpen ? card.sym : '?'}</button>`;
        })
        .join('');
    }

    board?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-card-id]');
      if (!btn || lock) return;
      const id = Number(btn.dataset.cardId);
      const card = deck[id];
      if (card.matched || opened.includes(id)) return;

      opened.push(id);
      renderMemory();

      if (opened.length === 2) {
        moves++;
        if (movesEl) movesEl.textContent = String(moves);
        const [a, b] = opened.map((idx) => deck[idx]);
        if (a.sym === b.sym) {
          a.matched = true;
          b.matched = true;
          opened = [];
          renderMemory();
          if (deck.every((c) => c.matched)) {
            const { isNewRecord } = window.SaMiRaStore.recordGameScore('memoryBest', moves, true);
            updateScoreBadges();
            if (statusEl) {
              statusEl.textContent = `Tebrikler! ${moves} hamlede tamamladın.${isNewRecord ? ' ★ Yeni rekor!' : ''}`;
            }
          }
        } else {
          lock = true;
          setTimeout(() => {
            opened = [];
            lock = false;
            renderMemory();
          }, 620);
        }
      }
    });

    document.getElementById('btn-memory-reset')?.addEventListener('click', initMemory);
    initMemory();
  }

  // 3) Mini Bilgi Yarışması
  function setupMiniQuiz() {
    const qEl = document.getElementById('game-quiz-question');
    const optsEl = document.getElementById('game-quiz-options');
    const fbEl = document.getElementById('game-quiz-feedback');
    const startBtn = document.getElementById('btn-game-quiz-start');
    if (!qEl || !optsEl || !startBtn) return;

    let idx = 0;
    let score = 0;
    let locked = false;

    function renderStep() {
      const item = QUIZ_QUESTIONS[idx];
      qEl.textContent = `${idx + 1}/${QUIZ_QUESTIONS.length} • ${item.q}`;
      optsEl.innerHTML = item.opts
        .map((opt, i) => `<button type="button" class="quiz-option-btn" data-gq-opt="${i}">${opt}</button>`)
        .join('');
      fbEl.textContent = `Skor: ${score}`;
      locked = false;
    }

    startBtn.addEventListener('click', () => {
      idx = 0;
      score = 0;
      startBtn.textContent = 'Yeniden Başla';
      renderStep();
    });

    optsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-gq-opt]');
      if (!btn || locked) return;
      locked = true;
      const chosen = Number(btn.dataset.gqOpt);
      const correct = QUIZ_QUESTIONS[idx].a;
      if (chosen === correct) {
        score++;
        fbEl.textContent = `Doğru! Skor: ${score}`;
      } else {
        fbEl.textContent = `Doğru cevap: "${QUIZ_QUESTIONS[idx].opts[correct]}" • Skor: ${score}`;
      }

      setTimeout(() => {
        idx++;
        if (idx < QUIZ_QUESTIONS.length) {
          renderStep();
        } else {
          const { isNewRecord } = window.SaMiRaStore.recordGameScore('quizBest', score, false);
          updateScoreBadges();
          qEl.textContent = `Quiz Bitti! Toplam Skorun: ${score} / ${QUIZ_QUESTIONS.length}`;
          optsEl.innerHTML = '';
          fbEl.textContent = isNewRecord ? '★ Yeni rekor kırdın!' : 'Tekrar oynayarak rekorunu geliştirebilirsin.';
        }
      }, 650);
    });
  }

  // 4) Hızlı Refleks Testi
  function setupReflexGame() {
    const pad = document.getElementById('reflex-pad');
    const fb = document.getElementById('reflex-feedback');
    if (!pad || !fb) return;

    let state = 'idle'; // idle | waiting | go
    let waitTimer = null;
    let goTime = 0;

    pad.addEventListener('click', () => {
      if (state === 'idle') {
        state = 'waiting';
        pad.className = 'reflex-pad waiting';
        pad.textContent = 'Yeşili Bekle...';
        fb.textContent = 'Acele etme, yeşil olunca hemen dokun!';
        const delay = 1400 + Math.random() * 2600;
        waitTimer = setTimeout(() => {
          state = 'go';
          goTime = performance.now();
          pad.className = 'reflex-pad go';
          pad.textContent = 'ŞİMDİ DOKUN!';
        }, delay);
      } else if (state === 'waiting') {
        clearTimeout(waitTimer);
        state = 'idle';
        pad.className = 'reflex-pad idle';
        pad.textContent = 'Çok Erken! Tekrar Dene';
        fb.textContent = 'Yeşil yanmadan tıkladın, yeniden deneyelim.';
      } else if (state === 'go') {
        const ms = Math.round(performance.now() - goTime);
        state = 'idle';
        pad.className = 'reflex-pad idle';
        pad.textContent = `${ms} ms — Tekrar`;
        const { isNewRecord } = window.SaMiRaStore.recordGameScore('reflexBest', ms, true);
        updateScoreBadges();
        fb.textContent = `Tepki süren: ${ms} ms!${isNewRecord ? ' ★ Yeni rekor!' : ''}`;
      }
    });
  }

  // 5) 5 Harfli Kelime Avı
  function evaluateWordGuess(guess, target) {
    const result = Array(5).fill('absent');
    const remaining = target.split('');
    for (let i = 0; i < 5; i++) {
      if (guess[i] === target[i]) {
        result[i] = 'correct';
        remaining[i] = null;
      }
    }
    for (let i = 0; i < 5; i++) {
      if (result[i] === 'correct') continue;
      const foundIdx = remaining.indexOf(guess[i]);
      if (foundIdx !== -1) {
        result[i] = 'present';
        remaining[foundIdx] = null;
      }
    }
    return result;
  }

  function setupWordGame() {
    const board = document.getElementById('word-board');
    const form = document.getElementById('word-form');
    const input = document.getElementById('word-input');
    const fb = document.getElementById('word-feedback');
    const resetBtn = document.getElementById('btn-word-reset');
    if (!board || !form || !input) return;

    let target = '';
    let guesses = [];
    let finished = false;

    function resetWord() {
      target = CLEAN_WORDS[Math.floor(Math.random() * CLEAN_WORDS.length)];
      guesses = [];
      finished = false;
      input.value = '';
      if (fb) fb.textContent = 'İlk 5 harfli tahminini yaz!';
      renderBoard();
    }

    function renderBoard() {
      const rows = [];
      for (let r = 0; r < 6; r++) {
        const g = guesses[r];
        if (!g) {
          rows.push(`<div class="word-row">${'<div class="word-cell"></div>'.repeat(5)}</div>`);
        } else {
          const states = evaluateWordGuess(g, target);
          rows.push(`<div class="word-row">${g.split('').map((ch, i) => `<div class="word-cell ${states[i]}">${escapeLetter(ch)}</div>`).join('')}</div>`);
        }
      }
      board.innerHTML = rows.join('');
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (finished) return;
      const g = input.value.toLocaleUpperCase('tr-TR').trim();
      if (g.length !== 5) {
        fb.textContent = 'Lütfen tam 5 harfli bir kelime yaz.';
        return;
      }
      guesses.push(g);
      input.value = '';
      renderBoard();

      if (g === target) {
        finished = true;
        const st = window.SaMiRaStore.getState();
        st.gameScores.wordWins = (st.gameScores.wordWins || 0) + 1;
        window.SaMiRaStore.saveState();
        updateScoreBadges();
        fb.textContent = `Harikasın! "${target}" kelimesini ${guesses.length}. denemede buldun!`;
      } else if (guesses.length >= 6) {
        finished = true;
        fb.textContent = `Deneme hakkın bitti! Gizli kelime: "${target}".`;
      } else {
        fb.textContent = `Kalan hak: ${6 - guesses.length}`;
      }
    });

    resetBtn?.addEventListener('click', resetWord);
    resetWord();
  }

  // 6) Taş – Kağıt – Makas (Seri Düellosu)
  function setupRpsGame() {
    const streakEl = document.getElementById('rps-streak');
    const fb = document.getElementById('rps-feedback');
    const btns = document.querySelectorAll('.rps-btn');
    if (!btns.length) return;

    const LABELS = { tas: 'Taş', kagit: 'Kağıt', makas: 'Makas' };
    const OPTIONS = ['tas', 'kagit', 'makas'];
    let streak = 0;

    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const user = btn.dataset.rps;
        const ai = OPTIONS[Math.floor(Math.random() * 3)];

        if (user === ai) {
          fb.textContent = `Berabere! İkimiz de ${LABELS[ai]} seçtik. Seri korunuyor.`;
          return;
        }
        const win =
          (user === 'tas' && ai === 'makas') ||
          (user === 'kagit' && ai === 'tas') ||
          (user === 'makas' && ai === 'kagit');

        if (win) {
          streak++;
          const { isNewRecord } = window.SaMiRaStore.recordGameScore('rpsStreakBest', streak, false);
          updateScoreBadges();
          fb.textContent = `Kazandın! Sen ${LABELS[user]}, ben ${LABELS[ai]} seçtim.${isNewRecord ? ' ★ Yeni seri rekoru!' : ''}`;
        } else {
          streak = 0;
          fb.textContent = `Bu tur benim! Sen ${LABELS[user]}, ben ${LABELS[ai]} seçtim. Serin sıfırlandı.`;
        }
        if (streakEl) streakEl.textContent = String(streak);
      });
    });
  }

  function init() {
    document.getElementById('games-hub')?.addEventListener('click', (e) => {
      const card = e.target.closest('[data-open-game]');
      if (card) openGame(card.dataset.openGame);
    });
    document.getElementById('btn-games-back')?.addEventListener('click', backToHub);

    setupGuessGame();
    setupMemoryGame();
    setupMiniQuiz();
    setupReflexGame();
    setupWordGame();
    setupRpsGame();
    updateScoreBadges();
  }

  window.SaMiRaGames = {
    init,
    openGame,
    backToHub,
    updateScoreBadges,
    evaluateWordGuess,
    GAME_COUNT: Object.keys(GAME_TITLES).length,
    QUIZ_COUNT: QUIZ_QUESTIONS.length
  };
})();

```

---

## 26. Zaman Kapsülü — Geleceğe Mektup (js/capsule.js)
- **Dosya Yolu:** `js/capsule.js` (138 satır)
- **Günlük Hayat Benzetmesi:** Kilitli bir kutuya mektup koyup üzerine “Şu tarihten önce açma” yazmak gibidir.
- **Neden Yaptık?** Gelecekteki kendine mektup mühürlemeni sağlar; günü gelene kadar mektup gizli kalır.
- **Nasıl Çalışır?** Bugün ile açılış tarihi arasındaki gün farkını hesaplar; süre dolunca kilidi açar, Bildirim Zili uyarır ve sesli okuma açılır.

```javascript
/**
 * SaMiRa Zaman Kapsülü — Geleceğe Mektup (js/capsule.js)
 * - Seçilen tarihe kadar mektup kilitli kalır ve canlı gün geri sayımı gösterir.
 * - Açılış tarihi geldiğinde kilit kalkar; kullanıcı mektubu okuyabilir veya sesli dinleyebilir.
 */
(function () {
  function toLocalIso(d = new Date()) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function daysUntil(isoDate) {
    const today = new Date(`${toLocalIso()}T12:00:00`);
    const target = new Date(`${isoDate}T12:00:00`);
    return Math.ceil((target - today) / (1000 * 60 * 60 * 24));
  }

  function formatTr(isoDate) {
    return new Date(`${isoDate}T12:00:00`).toLocaleDateString('tr-TR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  }

  function render() {
    const listEl = document.getElementById('capsule-list');
    const statsEl = document.getElementById('capsule-stats');
    if (!listEl) return;

    const capsules = window.SaMiRaStore?.getState?.()?.capsules || [];
    const unlockedCount = capsules.filter((c) => daysUntil(c.unlockDate) <= 0).length;
    if (statsEl) {
      statsEl.textContent = `${capsules.length} kapsül • ${unlockedCount} açılabilir`;
    }

    if (!capsules.length) {
      listEl.innerHTML = '<div class="item-card"><p class="panel-sub">Gelecekteki kendine ilk mektubunu yukarıdan yazıp mühürleyebilirsin.</p></div>';
      return;
    }

    listEl.innerHTML = capsules
      .map((c) => {
        const left = daysUntil(c.unlockDate);
        const unlocked = left <= 0;
        if (unlocked) {
          return `
          <article class="item-card capsule-card unlocked">
            <div class="item-row">
              <strong>✦ ${escapeHtml(c.title)}</strong>
              <span class="tag" style="border-color:#38ef7d; color:#a7f3d0;">Kilidi Açıldı</span>
            </div>
            <p class="note-card-body">${escapeHtml(c.body)}</p>
            <div class="item-row">
              <small class="panel-sub">Yazıldı: ${escapeHtml(formatTr(c.createdAt))}</small>
              <div style="display:flex; gap:6px;">
                <button type="button" class="btn-ghost mini-btn" data-listen-cap="${escapeHtml(c.id)}">Dinle</button>
                <button type="button" class="btn-danger" data-del-cap="${escapeHtml(c.id)}">Sil</button>
              </div>
            </div>
          </article>`;
        }
        return `
        <article class="item-card capsule-card locked">
          <div class="item-row">
            <strong>🔒 ${escapeHtml(c.title)}</strong>
            <span class="tag">${left} gün kaldı</span>
          </div>
          <p class="panel-sub">Bu mektup <strong>${escapeHtml(formatTr(c.unlockDate))}</strong> tarihinde açılmak üzere mühürlendi.</p>
          <div class="item-row">
            <small class="panel-sub">Yazıldı: ${escapeHtml(formatTr(c.createdAt))}</small>
            <button type="button" class="btn-danger" data-del-cap="${escapeHtml(c.id)}">Sil</button>
          </div>
        </article>`;
      })
      .join('');
  }

  function init() {
    const dateInput = document.getElementById('capsule-date');
    if (dateInput && !dateInput.value) {
      const d = new Date();
      d.setDate(d.getDate() + 30);
      dateInput.value = toLocalIso(d);
    }

    document.querySelectorAll('[data-cap-days]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const d = new Date();
        d.setDate(d.getDate() + Number(btn.dataset.capDays));
        if (dateInput) dateInput.value = toLocalIso(d);
      });
    });

    document.getElementById('capsule-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('capsule-title').value;
      const body = document.getElementById('capsule-body').value;
      const unlockDate = document.getElementById('capsule-date').value;
      if (!unlockDate) return;
      window.SaMiRaStore.addCapsule(title, body, unlockDate);
      e.target.reset();
      const d = new Date();
      d.setDate(d.getDate() + 30);
      if (dateInput) dateInput.value = toLocalIso(d);
      render();
      window.SaMiRaNotifications?.render?.();
    });

    document.getElementById('capsule-list')?.addEventListener('click', (e) => {
      const del = e.target.closest('[data-del-cap]');
      if (del) {
        window.SaMiRaStore.deleteCapsule(del.dataset.delCap);
        render();
        window.SaMiRaNotifications?.render?.();
        return;
      }
      const listen = e.target.closest('[data-listen-cap]');
      if (listen) {
        const cap = (window.SaMiRaStore.getState().capsules || []).find((c) => c.id === listen.dataset.listenCap);
        if (cap) window.SaMiRaVoice?.speak?.(`Geleceğe mektubun: ${cap.title}. ${cap.body}`, null, true);
      }
    });

    render();
  }

  window.SaMiRaCapsule = { init, render, daysUntil };
})();

```

---

## 27. Rüya Günlüğü & Sembol Avcısı (js/dreams.js)
- **Dosya Yolu:** `js/dreams.js` (134 satır)
- **Günlük Hayat Benzetmesi:** Sabah anlattığın rüyadaki ipuçlarını işaretleyen dikkatli bir günlük gibidir.
- **Neden Yaptık?** Rüyanı sesle veya yazıyla kaydedip içindeki 14 sembolü (su, uçmak, kapı, ayna vb.) yakalar ve tekrar eden temaları sayar.
- **Nasıl Çalışır?** SYMBOL_DICT içindeki regex kalıplarıyla metni tarar ve frekans tablosu çıkarır.

```javascript
/**
 * SaMiRa Rüya Günlüğü & Sembol Avcısı (js/dreams.js)
 * - Kullanıcının yazdığı/anlattığı rüyadan anahtar sembolleri otomatik çıkarır.
 * - Her rüya için şiirsel bir yorum üretir ve tekrar eden sembol sıklığını sayar.
 */
(function () {
  const SYMBOL_DICT = [
    { key: 'su', label: 'Su', regex: /\b(su|nehir|dere|yağmur|sel|göl)\b|suya|suyu/i, meaning: 'Duygusal arınma, sezgi ve içsel akış.' },
    { key: 'deniz', label: 'Deniz / Okyanus', regex: /deniz|okyanus|dalga|sahil/i, meaning: 'Bilinçaltının genişliği, özgürlük ve derin duygular.' },
    { key: 'ucmak', label: 'Uçmak', regex: /uçmak|uçuyor|uçtum|gökyüzü|kanat/i, meaning: 'Yüklerden kurtulma arzusu ve yükselme potansiyeli.' },
    { key: 'dusmek', label: 'Düşmek', regex: /düşmek|düştüm|düşüyor|uçurum/i, meaning: 'Kontrolü kaybetme endişesi veya yeni bir değişim öncesi tereddüt.' },
    { key: 'kapi', label: 'Kapı / Anahtar', regex: /kapı|anahtar|kilit|geçit/i, meaning: 'Önünde açılan yeni fırsatlar ve yaşam eşiği.' },
    { key: 'ayna', label: 'Ayna', regex: /ayna|yansıma/i, meaning: 'Kendinle yüzleşme ve öz farkındalık çağrısı.' },
    { key: 'yildiz', label: 'Yıldız / Ay', regex: /yıldız|dolunay|hilal|gece gökyüzü/i, meaning: 'Umut, rehberlik ve ilham veren bir yönelim.' },
    { key: 'ev', label: 'Ev / Oda', regex: /\bev\b|evim|eski ev|oda\b|merdiven/i, meaning: 'İç dünyan, güven ihtiyacın ve kişisel gelişimin.' },
    { key: 'kedi', label: 'Kedi', regex: /kedi|kediler/i, meaning: 'Bağımsızlık, keskin sezgi ve kadınsı zarafet.' },
    { key: 'yol', label: 'Yol / Yolculuk', regex: /yol\b|yolculuk|tren|otobüs|araba/i, meaning: 'Hayattaki yön arayışın ve ilerleme tempon.' },
    { key: 'cicek', label: 'Çiçek / Bahçe', regex: /çiçek|gül\b|bahçe|ağaç|orman/i, meaning: 'Büyüme, yenilenme ve kalbinde filizlenen güzellikler.' },
    { key: 'isik', label: 'Işık / Güneş', regex: /ışık|güneş|parlak|aydınlık/i, meaning: 'Netlik, şifa ve aradığın cevabın görünür olması.' },
    { key: 'karanlik', label: 'Karanlık / Gölge', regex: /karanlık|gölge|sis\b/i, meaning: 'Henüz adını koymadığın bir his veya belirsizlik.' },
    { key: 'ates', label: 'Ateş', regex: /ateş|alev|yangın/i, meaning: 'Güçlü tutku, dönüşüm ve bastırılmış enerji.' }
  ];

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function extractSymbols(text) {
    const matched = [];
    for (const sym of SYMBOL_DICT) {
      if (sym.regex.test(text)) {
        matched.push({ key: sym.key, label: sym.label, meaning: sym.meaning });
      }
    }
    return matched;
  }

  function buildInterpretation(matched) {
    if (!matched.length) {
      return 'Bilinçaltın sana sakin bir semboller bütünü sunmuş. Bu rüyadaki ana duyguyu fark etmek bugün için en güzel ipucu olabilir.';
    }
    const lead = matched
      .slice(0, 3)
      .map((m) => `${m.label} (${m.meaning.toLowerCase()})`)
      .join(' • ');
    return `Rüyanda öne çıkan temalar: ${lead}`;
  }

  function renderSymbolStats(dreams) {
    const statsEl = document.getElementById('dream-symbol-stats');
    if (!statsEl) return;
    const freq = {};
    dreams.forEach((d) => {
      (d.symbols || []).forEach((s) => {
        freq[s.label] = (freq[s.label] || 0) + 1;
      });
    });
    const top = Object.entries(freq).sort((a, b) => b[1] - a[1]).slice(0, 8);
    statsEl.innerHTML = top.length
      ? top.map(([label, count]) => `<span class="tag">${escapeHtml(label)} ×${count}</span>`).join('')
      : '<small class="panel-sub">Rüya ekledikçe tekrar eden sembollerin burada birikir.</small>';
  }

  function render() {
    const listEl = document.getElementById('dream-list');
    if (!listEl) return;
    const dreams = window.SaMiRaStore?.getState?.()?.dreams || [];
    renderSymbolStats(dreams);

    if (!dreams.length) {
      listEl.innerHTML = '<div class="item-card"><p class="panel-sub">Henüz kayıtlı bir rüya yok. Sabah uyandığında aklında kalanları yazabilir veya mikrofonla anlatabilirsin.</p></div>';
      return;
    }

    listEl.innerHTML = dreams
      .map(
        (d) => `
        <article class="item-card dream-card">
          <div class="item-row">
            <strong>☾ ${escapeHtml(d.title)}</strong>
            <span class="tag">${escapeHtml(d.date)}</span>
          </div>
          <p class="note-card-body">${escapeHtml(d.body)}</p>
          ${(d.symbols || []).length ? `<div class="memory-chips">${d.symbols.map((s) => `<span class="chip">${escapeHtml(s.label)}</span>`).join('')}</div>` : ''}
          <p class="panel-sub" style="color:#e9d5ff; font-style:italic;">${escapeHtml(d.interpretation)}</p>
          <div class="item-row">
            <span></span>
            <button type="button" class="btn-danger" data-del-dream="${escapeHtml(d.id)}">Sil</button>
          </div>
        </article>`
      )
      .join('');
  }

  function init() {
    document.getElementById('dream-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('dream-title').value;
      const body = document.getElementById('dream-body').value;
      const symbols = extractSymbols(`${title} ${body}`);
      const interpretation = buildInterpretation(symbols);
      window.SaMiRaStore.addDream(title, body, symbols, interpretation);
      e.target.reset();
      render();
    });

    document.getElementById('btn-dream-mic')?.addEventListener('click', () => {
      const bodyInput = document.getElementById('dream-body');
      window.SaMiRaVoice?.startListening?.((spoken) => {
        if (bodyInput) {
          bodyInput.value = bodyInput.value ? `${bodyInput.value} ${spoken}` : spoken;
        }
      });
    });

    document.getElementById('dream-list')?.addEventListener('click', (e) => {
      const del = e.target.closest('[data-del-dream]');
      if (del) {
        window.SaMiRaStore.deleteDream(del.dataset.delDream);
        render();
      }
    });

    render();
  }

  window.SaMiRaDreams = { init, render, extractSymbols };
})();

```

---

## 28. Neon Karar Çarkı (js/wheel.js)
- **Dosya Yolu:** `js/wheel.js` (174 satır)
- **Günlük Hayat Benzetmesi:** Kararsız kaldığında çevirip şansa bıraktığın ışıklı bir çarkıfelektir.
- **Neden Yaptık?** Seçeneklerini ekleyip tek tıkla döndürerek hızlı karar vermeni sağlar ve sonucu sesli söyler.
- **Nasıl Çalışır?** HTML5 Canvas üzerinde renkli dilimler çizer; ease-out yavaşlama formülüyle doğal duruş animasyonu yapar.

```javascript
/**
 * SaMiRa Neon Karar Çarkı (js/wheel.js)
 * - HTML5 Canvas üzerinde kırmızı–mor neon dilimli dönen karar çarkı.
 * - Hazır şablonlar (Ne Yesem?, Ne İzlesem?, Bugün Ne Yapsam?) ve özel seçenek ekleme/silme.
 */
(function () {
  const SLICE_COLORS = ['#ff1e56', '#8a2be2', '#d946ef', '#e6196b', '#6d28d9', '#f43f5e'];

  const PRESETS = {
    activity: ['Kahve molası', '25 dk ders', 'Kısa yürüyüş', 'Müzik dinle', 'Film izle', 'Notlarını düzenle'],
    food: ['Makarna', 'Hamburger', 'Sushi', 'Salata & Bowl', 'Pizza', 'Ev yemeği'],
    movie: ['Bilim Kurgu', 'Romantik Komedi', 'Gerilim', 'Fantastik', 'Belgesel', 'Animasyon']
  };

  let rotation = 0;
  let isSpinning = false;

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getOptions() {
    const opts = window.SaMiRaStore?.getState?.()?.wheelOptions;
    return Array.isArray(opts) && opts.length >= 2 ? opts : PRESETS.activity;
  }

  function drawWheel() {
    const canvas = document.getElementById('wheel-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const options = getOptions();
    const w = canvas.width;
    const h = canvas.height;
    const cx = w / 2;
    const cy = h / 2;
    const radius = Math.min(cx, cy) - 12;
    const sliceAngle = (Math.PI * 2) / options.length;

    ctx.clearRect(0, 0, w, h);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rotation);

    options.forEach((opt, i) => {
      const start = i * sliceAngle;
      const end = start + sliceAngle;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, radius, start, end);
      ctx.closePath();
      ctx.fillStyle = SLICE_COLORS[i % SLICE_COLORS.length];
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.28)';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.save();
      ctx.rotate(start + sliceAngle / 2);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#ffffff';
      ctx.font = '600 13px Inter, sans-serif';
      const label = opt.length > 15 ? `${opt.slice(0, 14)}…` : opt;
      ctx.fillText(label, radius - 16, 5);
      ctx.restore();
    });

    ctx.beginPath();
    ctx.arc(0, 0, 22, 0, Math.PI * 2);
    ctx.fillStyle = '#09070f';
    ctx.fill();
    ctx.strokeStyle = '#ffd166';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.restore();
  }

  function renderOptionChips() {
    const listEl = document.getElementById('wheel-options-list');
    if (!listEl) return;
    const options = getOptions();
    listEl.innerHTML = options
      .map(
        (opt, i) => `
        <span class="chip">${escapeHtml(opt)}
          <button type="button" data-del-wheel-idx="${i}" style="background:none;border:none;color:#fff;cursor:pointer;margin-left:4px;">✕</button>
        </span>`
      )
      .join('');
    drawWheel();
  }

  function spin() {
    if (isSpinning) return;
    const options = getOptions();
    if (options.length < 2) return;
    isSpinning = true;
    const resultEl = document.getElementById('wheel-result');
    if (resultEl) resultEl.textContent = 'Çark dönüyor...';
    window.SaMiRaVoice?.playChime?.(580, 0.12);

    const startRot = rotation;
    const extraTurns = (5 + Math.random() * 3) * Math.PI * 2;
    const targetRot = startRot + extraTurns;
    const duration = 3200;
    const startTs = performance.now();

    function frame(now) {
      const t = Math.min(1, (now - startTs) / duration);
      const easeOut = 1 - Math.pow(1 - t, 3);
      rotation = startRot + (targetRot - startRot) * easeOut;
      drawWheel();

      if (t < 1) {
        requestAnimationFrame(frame);
      } else {
        isSpinning = false;
        const sliceAngle = (Math.PI * 2) / options.length;
        // Üstteki işaretçi (-PI/2) hangi dilime denk geliyor?
        const norm = (((-Math.PI / 2 - rotation) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
        const winnerIdx = Math.floor(norm / sliceAngle) % options.length;
        const winner = options[winnerIdx];
        if (resultEl) resultEl.textContent = `✦ SaMiRa'nın Seçimi: ${winner}`;
        window.SaMiRaVoice?.playChime?.(780, 0.14);
        window.SaMiRaVoice?.speak?.(`Çark durdu! Seçimim: ${winner}.`);
      }
    }

    requestAnimationFrame(frame);
  }

  function init() {
    document.getElementById('btn-wheel-spin')?.addEventListener('click', spin);

    document.getElementById('wheel-add-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('wheel-new-option');
      const val = (input?.value || '').trim();
      if (!val) return;
      const next = [...getOptions(), val];
      window.SaMiRaStore.setWheelOptions(next);
      input.value = '';
      renderOptionChips();
    });

    document.getElementById('wheel-options-list')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-del-wheel-idx]');
      if (!btn) return;
      const opts = [...getOptions()];
      if (opts.length <= 2) return;
      opts.splice(Number(btn.dataset.delWheelIdx), 1);
      window.SaMiRaStore.setWheelOptions(opts);
      renderOptionChips();
    });

    document.querySelectorAll('[data-wheel-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const preset = PRESETS[btn.dataset.wheelPreset];
        if (!preset) return;
        window.SaMiRaStore.setWheelOptions([...preset]);
        renderOptionChips();
      });
    });

    renderOptionChips();
  }

  window.SaMiRaWheel = { init, render: renderOptionChips };
})();

```

---

## 29. Kişisel Manifesto & Vizyon Panosu (js/vision.js)
- **Dosya Yolu:** `js/vision.js` (88 satır)
- **Günlük Hayat Benzetmesi:** Odanın duvarına astığın motive edici kartlar ve notlar panosudur.
- **Neden Yaptık?** Olumlama, hedef ve mottolarını renkli kartlarda saklar ve tek tıkla hepsini sesli okumanı sağlar.
- **Nasıl Çalışır?** Her karta seçilen gradyan temayı uygular ve Dinle butonlarıyla SaMiRaVoice.speak çağırır.

```javascript
/**
 * SaMiRa Kişisel Manifesto & Vizyon Panosu (js/vision.js)
 * - Kullanıcının hedeflerini, mottolarını ve günlük olumlamalarını estetik kartlarda saklar.
 * - Her kartı tek tıkla EmelNeural sesiyle okur.
 */
(function () {
  const THEME_STYLES = {
    crimson: 'linear-gradient(135deg, rgba(255, 30, 86, 0.34), rgba(138, 43, 226, 0.32))',
    cosmic: 'linear-gradient(135deg, rgba(58, 12, 163, 0.45), rgba(0, 210, 255, 0.24))',
    rose: 'linear-gradient(135deg, rgba(255, 110, 166, 0.34), rgba(192, 132, 252, 0.34))',
    gold: 'linear-gradient(135deg, rgba(247, 151, 30, 0.3), rgba(255, 30, 86, 0.3))'
  };

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function render() {
    const gridEl = document.getElementById('vision-grid');
    if (!gridEl) return;
    const items = window.SaMiRaStore?.getState?.()?.visionItems || [];

    if (!items.length) {
      gridEl.innerHTML = '<div class="item-card"><p class="panel-sub">Henüz bir vizyon veya olumlama kartı eklemedin.</p></div>';
      return;
    }

    gridEl.innerHTML = items
      .map((item) => {
        const bg = THEME_STYLES[item.theme] || THEME_STYLES.crimson;
        return `
        <article class="vision-card" style="background:${bg};">
          <div class="item-row">
            <span class="tag">${escapeHtml(item.category)}</span>
            <div style="display:flex; gap:6px;">
              <button type="button" class="msg-tool-btn" data-speak-vision="${escapeHtml(item.id)}">Dinle</button>
              <button type="button" class="btn-danger" data-del-vision="${escapeHtml(item.id)}">Sil</button>
            </div>
          </div>
          <p class="vision-text">"${escapeHtml(item.text)}"</p>
        </article>`;
      })
      .join('');
  }

  function init() {
    document.getElementById('vision-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = document.getElementById('vision-text').value;
      const category = document.getElementById('vision-category').value;
      const theme = document.getElementById('vision-theme').value;
      window.SaMiRaStore.addVisionItem(text, category, theme);
      e.target.reset();
      render();
    });

    document.getElementById('btn-vision-speak-all')?.addEventListener('click', () => {
      const items = window.SaMiRaStore?.getState?.()?.visionItems || [];
      if (!items.length) return;
      const combined = items.slice(0, 5).map((i) => i.text).join('. ');
      window.SaMiRaVoice?.speak?.(combined, null, true);
    });

    document.getElementById('vision-grid')?.addEventListener('click', (e) => {
      const del = e.target.closest('[data-del-vision]');
      if (del) {
        window.SaMiRaStore.deleteVisionItem(del.dataset.delVision);
        render();
        return;
      }
      const spk = e.target.closest('[data-speak-vision]');
      if (spk) {
        const found = (window.SaMiRaStore.getState().visionItems || []).find((i) => i.id === spk.dataset.speakVision);
        if (found) window.SaMiRaVoice?.speak?.(found.text, null, true);
      }
    });

    render();
  }

  window.SaMiRaVision = { init, render };
})();

```

---

## 30. Bildirim Merkezi & Ana Sayfa Hapları (js/notifications.js)
- **Dosya Yolu:** `js/notifications.js` (165 satır)
- **Günlük Hayat Benzetmesi:** Sana sessizce “Bugün şunlar var” diye hatırlatan nazik bir sekreterdir.
- **Neden Yaptık?** Bugünkü ajanda planlarını, açık görevleri, yaklaşan regl gününü ve kilidi açılan zaman kapsüllerini tek yerde toplar.
- **Nasıl Çalışır?** collectAlerts() ile uyarıları derler; üst zildeki sayıyı ve Ana Sayfa altındaki 3 özet hapını günceller.

```javascript
/**
 * SaMiRa Bildirim Merkezi & Ana Sayfa Günlük Özet Hapları (js/notifications.js)
 * - Saatli Ajanda planlarını ve yaklaşan Regl Takvimi tarihini takip eder.
 * - Ana Sayfa'daki sade çizimi bozmadan en altta 3 zarif özet hapını günceller.
 */
(function () {
  function toLocalIso(d = new Date()) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function collectAlerts() {
    const store = window.SaMiRaStore;
    if (!store) return [];
    const state = store.getState();
    const today = toLocalIso();
    const alerts = [];

    const todayAgenda = (state.agenda || []).filter((a) => a.date === today && !a.done);
    if (todayAgenda.length) {
      alerts.push({
        type: 'agenda',
        view: 'coach',
        title: `Bugün Ajandanda ${todayAgenda.length} plan var`,
        detail: `Sıradaki: ${todayAgenda[0].time} — ${todayAgenda[0].title}`
      });
    }

    const openTasks = (state.tasks || []).filter((t) => !t.done);
    if (openTasks.length) {
      alerts.push({
        type: 'task',
        view: 'coach',
        title: `${openTasks.length} açık görev bekliyor`,
        detail: openTasks[0].title
      });
    }

    const pred = store.getPeriodPrediction();
    if (pred && pred.daysRemaining >= 0 && pred.daysRemaining <= 3) {
      alerts.push({
        type: 'period',
        view: 'period',
        title: pred.daysRemaining === 0 ? 'Tahmini regl günü bugün' : `Tahmini regl gününe ${pred.daysRemaining} gün kaldı`,
        detail: 'Kendine nazik bir plan ve dinlenme alanı açmayı unutma.'
      });
    }

    const unlockedCapsules = (state.capsules || []).filter((c) => c.unlockDate <= today);
    if (unlockedCapsules.length) {
      alerts.push({
        type: 'capsule',
        view: 'capsule',
        title: `${unlockedCapsules.length} zaman kapsülünün kilidi açıldı`,
        detail: unlockedCapsules[0].title
      });
    }

    return alerts;
  }

  function renderHomePills() {
    const pillsEl = document.getElementById('home-summary-pills');
    const store = window.SaMiRaStore;
    if (!pillsEl || !store) return;

    const state = store.getState();
    const today = toLocalIso();
    const todayAgendaCount = (state.agenda || []).filter((a) => a.date === today && !a.done).length;
    const openTaskCount = (state.tasks || []).filter((t) => !t.done).length;
    const pred = store.getPeriodPrediction();
    const cycleLabel = pred
      ? (pred.daysRemaining >= 0 ? `Döngüye ${pred.daysRemaining}g` : 'Döngü zamanı')
      : 'Takvim';

    pillsEl.innerHTML = `
      <button type="button" class="home-pill" data-go-view="coach">Ajanda: ${todayAgendaCount}</button>
      <button type="button" class="home-pill" data-go-view="coach">Görev: ${openTaskCount}</button>
      <button type="button" class="home-pill pink" data-go-view="period">${escapeHtml(cycleLabel)}</button>
    `;
  }

  function renderPanel() {
    const alerts = collectAlerts();
    const badge = document.getElementById('notif-badge');
    const listEl = document.getElementById('notif-list');

    if (badge) {
      badge.textContent = String(alerts.length);
      badge.classList.toggle('hidden', alerts.length === 0);
    }

    if (listEl) {
      listEl.innerHTML = alerts.length
        ? alerts
            .map(
              (a) => `
            <button type="button" class="notif-item" data-go-view="${a.view}">
              <strong>${escapeHtml(a.title)}</strong>
              <small class="panel-sub">${escapeHtml(a.detail)}</small>
            </button>`
            )
            .join('')
        : '<p class="panel-sub" style="padding:8px 4px;">Şu an bekleyen bir hatırlatman yok.</p>';
    }

    renderHomePills();
  }

  function init() {
    const btn = document.getElementById('btn-notifications');
    const panel = document.getElementById('notif-panel');

    btn?.addEventListener('click', (e) => {
      e.stopPropagation();
      panel?.classList.toggle('hidden');
      renderPanel();
    });

    document.addEventListener('click', (e) => {
      if (panel && !panel.contains(e.target) && e.target !== btn && !btn?.contains(e.target)) {
        panel.classList.add('hidden');
      }
    });

    panel?.addEventListener('click', (e) => {
      const target = e.target.closest('[data-go-view]');
      if (target) {
        window.SaMiRaApp?.navigate?.(target.dataset.goView);
        panel.classList.add('hidden');
      }
    });

    document.getElementById('home-summary-pills')?.addEventListener('click', (e) => {
      const target = e.target.closest('[data-go-view]');
      if (target) {
        window.SaMiRaApp?.navigate?.(target.dataset.goView);
      }
    });

    document.getElementById('btn-enable-browser-notif')?.addEventListener('click', async () => {
      if (!('Notification' in window)) {
        window.alert('Tarayıcın masaüstü bildirimlerini desteklemiyor.');
        return;
      }
      const perm = await Notification.requestPermission();
      if (perm === 'granted') {
        new Notification('SaMiRa Bildirimleri Aktif', { body: 'Önemli ajanda ve döngü hatırlatmalarını buradan göreceksin.' });
      }
    });

    renderPanel();
  }

  window.SaMiRaNotifications = { init, render: renderPanel, collectAlerts };
})();

```

---

## 31. Modül Orkestratörü & Grafikler (js/modules.js)
- **Dosya Yolu:** `js/modules.js` (366 satır)
- **Günlük Hayat Benzetmesi:** Orkestra şefidir; tüm ayrı modüllerin aynı anda ve uyum içinde başlamasını sağlar.
- **Neden Yaptık?** Tüm modüllerin init() ve render() fonksiyonlarını bağlar, 7 günlük duygu grafiğini çizer, JSON yedekleme ve Profil modalını yönetir.
- **Nasıl Çalışır?** escapeHtml ve safeHexColor ile XSS güvenliği sağlar; tüm olayları merkezi olarak başlatır.

```javascript
/**
 * SaMiRa Modül Arayüzleri (Notlarım, Hayat Koçum, Regl Takvimi, Alter Ego,
 * Fal Köşesi, Astronomi, Oyunlar ve Profil/Hafıza Modalı)
 */
(function () {
  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeHexColor(val, fallback = '#ff1e56') {
    return /^#[0-9a-fA-F]{6}$/.test(String(val || '').trim()) ? String(val).trim() : fallback;
  }

  function renderNotes() {
    if (window.SaMiRaNotesUI?.render) {
      window.SaMiRaNotesUI.render();
      return;
    }
  }

  function renderTasks() {
    if (window.SaMiRaCoachUI?.render) {
      window.SaMiRaCoachUI.render();
      return;
    }
  }

  function renderPeriod() {
    if (window.SaMiRaPeriodUI?.render) {
      window.SaMiRaPeriodUI.render();
      return;
    }
    const store = window.SaMiRaStore;
    const pred = store.getPeriodPrediction();
    const summaryEl = document.getElementById('period-summary');
    const listEl = document.getElementById('period-list');
    const periods = store.getState().periods;

    if (pred) {
      summaryEl.innerHTML = `
        <div class="stat-box"><small>Son Başlangıç</small><strong>${pred.lastStart}</strong></div>
        <div class="stat-box"><small>Tahmini Sonraki Döngü</small><strong>${pred.nextDate}</strong></div>
        <div class="stat-box"><small>Tahmini Yumurtlama</small><strong>${pred.ovulationDate}</strong></div>
        <div class="stat-box"><small>Kalan Gün</small><strong>${pred.daysRemaining} gün</strong></div>
      `;
    } else {
      summaryEl.innerHTML = `
        <div class="stat-box"><small>Durum</small><strong>Henüz kayıt yok</strong></div>
      `;
    }

    listEl.innerHTML = periods.length
      ? periods
          .map(
            (p) => `
          <div class="item-card item-row">
            <div>
              <strong>${escapeHtml(p.startDate)}</strong>
              <span class="panel-sub"> • Döngü: ${p.cycleLength} gün ${p.symptom ? `• ${escapeHtml(p.symptom)}` : ''}</span>
            </div>
            <button class="btn-danger" data-del-period="${p.id}">Sil</button>
          </div>`
          )
          .join('')
      : '<div class="item-card"><p class="panel-sub">İlk döngü tarihini yukarıdan ekleyebilirsin.</p></div>';
  }

  function renderAlterEgos() {
    const store = window.SaMiRaStore;
    const state = store.getState();
    const listEl = document.getElementById('alterego-list');

    listEl.innerHTML = state.alterEgos
      .map((ego) => {
        const active = ego.id === state.activeAlterEgoId;
        const safeColor = safeHexColor(ego.color);
        const safeId = escapeHtml(ego.id);
        return `
        <article class="item-card" style="border-color: ${active ? safeColor : 'rgba(255,255,255,0.1)'}">
          <div class="item-row">
            <strong>${escapeHtml(ego.name)}</strong>
            <span class="tag" style="border-color:${safeColor}">${active ? 'Aktif' : 'Hazır'}</span>
          </div>
          <p class="panel-sub">${escapeHtml(ego.prompt)}</p>
          <div class="item-row">
            <button class="btn-primary" data-select-ego="${safeId}">${active ? 'Seçili' : 'Bu Kişiliğe Geç'}</button>
            ${ego.builtIn ? '' : `<button class="btn-danger" data-del-ego="${safeId}">Sil</button>`}
          </div>
        </article>`;
      })
      .join('');
  }

  function renderAstronomy() {
    const moonEl = document.getElementById('astronomy-moon');
    const planetsEl = document.getElementById('astronomy-planets');

    // Basit matematiksel Ay evresi hesaplaması
    const knownNewMoon = new Date('2024-01-11T11:57:00Z').getTime();
    const synodicMonth = 29.53058867 * 24 * 60 * 60 * 1000;
    const phaseRatio = (((Date.now() - knownNewMoon) % synodicMonth) + synodicMonth) % synodicMonth / synodicMonth;
    let phaseName = 'Yeni Ay';
    if (phaseRatio > 0.06 && phaseRatio <= 0.22) phaseName = 'Hilal (Büyüyen)';
    else if (phaseRatio <= 0.28) phaseName = 'İlk Dördün';
    else if (phaseRatio <= 0.47) phaseName = 'Şişkin Ay (Büyüyen)';
    else if (phaseRatio <= 0.53) phaseName = 'Dolunay';
    else if (phaseRatio <= 0.72) phaseName = 'Şişkin Ay (Küçülen)';
    else if (phaseRatio <= 0.78) phaseName = 'Son Dördün';
    else if (phaseRatio <= 0.94) phaseName = 'Hilal (Küçülen)';

    const illum = Math.round((1 - Math.cos(phaseRatio * 2 * Math.PI)) * 50);

    moonEl.innerHTML = `
      <div class="item-row">
        <div>
          <h3>Bugünün Ay Evresi: ${phaseName}</h3>
          <p class="panel-sub">Yaklaşık aydınlanma oranı: %${illum} • Tarih: ${new Date().toLocaleDateString('tr-TR')}</p>
        </div>
        <span class="tag">☾ Gökyüzü</span>
      </div>
    `;

    planetsEl.innerHTML = PLANETS.map(
      (pl) => `
      <article class="item-card">
        <div class="item-row">
          <strong>${pl.name}</strong>
          <span class="tag">${pl.tag}</span>
        </div>
        <p class="panel-sub">${pl.desc}</p>
      </article>`
    ).join('');
  }

  const MOOD_SCORES = {
    harika: 95,
    odakli: 80,
    sakin: 70,
    yorgun: 42,
    stresli: 28
  };

  function toLocalIsoDate(d = new Date()) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function renderMoods() {
    const moods = window.SaMiRaStore.getState().moods || [];
    const today = toLocalIsoDate();
    const todayEntry = moods.find((m) => m.date === today);

    const todayLabel = document.getElementById('mood-today-label');
    if (todayLabel) {
      todayLabel.textContent = todayEntry ? `Bugün: ${todayEntry.label}` : 'Henüz seçilmedi';
    }

    document.querySelectorAll('#mood-selector .mood-btn').forEach((btn) => {
      btn.classList.toggle('active', Boolean(todayEntry && todayEntry.mood === btn.dataset.mood));
    });

    const histEl = document.getElementById('mood-history');
    if (histEl) {
      histEl.innerHTML = moods.length
        ? moods
            .slice(0, 7)
            .map((m) => `<span class="tag">${escapeHtml(m.date.slice(5))} • ${escapeHtml(m.label)}</span>`)
            .join('')
        : '<small class="panel-sub">Son 7 günlük duygu durumun burada görünür.</small>';
    }

    const chartEl = document.getElementById('mood-chart-container');
    if (chartEl) {
      const cols = [];
      for (let i = 6; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const iso = toLocalIsoDate(d);
        const entry = moods.find((m) => m.date === iso);
        const pct = entry ? (MOOD_SCORES[entry.mood] || 60) : 14;
        const shortDay = d.toLocaleDateString('tr-TR', { weekday: 'short' }).slice(0, 3);
        cols.push(`
          <div class="mood-bar-col" title="${entry ? `${iso}: ${entry.label}` : `${iso}: Kayıt yok`}">
            <div class="mood-bar-fill ${entry ? '' : 'empty'}" style="height:${pct}%;"></div>
            <small>${shortDay}</small>
          </div>`);
      }
      chartEl.innerHTML = cols.join('');
    }
  }

  function renderProfileModal() {
    const state = window.SaMiRaStore.getState();
    document.getElementById('pref-name').value = state.profile.name || '';
    document.getElementById('pref-memory').value = state.profile.bioMemory || '';

    const noteEl = document.getElementById('api-code-status-note');
    if (noteEl && window.SaMiRaAgent?.getModeInfo) {
      const info = window.SaMiRaAgent.getModeInfo();
      noteEl.textContent = `${info.label} — API anahtarı yalnızca sunucu (.env) içinde korunur.`;
    }

    const chips = document.getElementById('learned-memories');
    chips.innerHTML = state.profile.learnedMemories.length
      ? state.profile.learnedMemories
          .map(
            (m, i) => `
          <span class="chip">${escapeHtml(m)}
            <button type="button" data-del-mem="${i}" style="background:none;border:none;color:#fff;cursor:pointer;margin-left:4px;">✕</button>
          </span>`
          )
          .join('')
      : '<small class="panel-sub">Henüz otomatik öğrenilmiş bilgi yok.</small>';
  }

  function renderAll() {
    renderNotes();
    renderTasks();
    renderMoods();
    renderPeriod();
    renderAlterEgos();
    window.SaMiRaCapsule?.render?.();
    window.SaMiRaDreams?.render?.();
    window.SaMiRaWheel?.render?.();
    window.SaMiRaVision?.render?.();
    window.SaMiRaNotifications?.render?.();
    window.SaMiRaGames?.updateScoreBadges?.();
  }

  function initModules(onPersonaOrModeChange) {
    // Günlük Duygu Durumu Seçimi
    document.getElementById('mood-selector')?.addEventListener('click', (e) => {
      const btn = e.target.closest('.mood-btn');
      if (!btn) return;
      window.SaMiRaStore.logMood(btn.dataset.mood, btn.dataset.label);
      renderMoods();
      window.SaMiRaCoachUI?.render?.();
    });

    // Regl Takvimi
    document.getElementById('period-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      window.SaMiRaStore.addPeriod(
        document.getElementById('period-start').value,
        document.getElementById('period-cycle-len').value,
        document.getElementById('period-symptom').value
      );
      e.target.reset();
      document.getElementById('period-cycle-len').value = '28';
      document.querySelectorAll('#period-symptom-chips .period-chip').forEach((c) => c.classList.remove('active'));
      renderPeriod();
    });
    document.getElementById('period-list')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-del-period]');
      if (btn) {
        window.SaMiRaStore.deletePeriod(btn.dataset.delPeriod);
        renderPeriod();
      }
    });

    // Alter Ego
    document.getElementById('alterego-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      window.SaMiRaStore.addAlterEgo(
        document.getElementById('ego-name').value,
        document.getElementById('ego-prompt').value,
        document.getElementById('ego-color').value
      );
      e.target.reset();
      renderAlterEgos();
      onPersonaOrModeChange?.();
    });
    document.getElementById('alterego-list')?.addEventListener('click', (e) => {
      const sel = e.target.closest('[data-select-ego]');
      if (sel) {
        window.SaMiRaStore.setActiveAlterEgo(sel.dataset.selectEgo);
        renderAlterEgos();
        onPersonaOrModeChange?.();
        return;
      }
      const del = e.target.closest('[data-del-ego]');
      if (del) {
        window.SaMiRaStore.deleteAlterEgo(del.dataset.delEgo);
        renderAlterEgos();
        onPersonaOrModeChange?.();
      }
    });

    // Profil & Hafıza Modalı + JSON Yedekleme
    document.getElementById('profile-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      window.SaMiRaStore.updateProfile({
        name: document.getElementById('pref-name').value.trim(),
        bioMemory: document.getElementById('pref-memory').value.trim()
      });
      document.getElementById('profile-modal').classList.add('hidden');
      onPersonaOrModeChange?.();
    });

    document.getElementById('btn-export-backup')?.addEventListener('click', () => {
      const json = window.SaMiRaStore.exportBackupJson();
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `samira-yedek-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
    });

    document.getElementById('input-import-backup')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          window.SaMiRaStore.importBackupJson(String(reader.result || ''));
          renderAll();
          renderProfileModal();
          onPersonaOrModeChange?.();
          window.alert('Yedek başarıyla geri yüklendi!');
        } catch (err) {
          window.alert(err.message);
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    document.getElementById('learned-memories')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-del-mem]');
      if (btn) {
        window.SaMiRaStore.removeLearnedMemory(Number(btn.dataset.delMem));
        renderProfileModal();
      }
    });

    window.SaMiRaGames?.init?.();
    window.SaMiRaCapsule?.init?.();
    window.SaMiRaDreams?.init?.();
    window.SaMiRaWheel?.init?.();
    window.SaMiRaVision?.init?.();
    window.SaMiRaNotesUI?.init();
    window.SaMiRaCoachUI?.init();
    window.SaMiRaPeriodUI?.init();
    window.SaMiRaTarot?.init();
    window.SaMiRaHoroscope?.init();
    window.SaMiRaNotifications?.init();
    window.SaMiRaAlterEgoQuiz?.init(() => {
      renderAll();
      onPersonaOrModeChange?.();
    });
    renderAll();
  }

  window.SaMiRaModules = {
    initModules,
    renderAll,
    renderProfileModal
  };
})();

```

---

## 32. Uygulamanın Ana Başlatıcısı (js/app.js)
- **Dosya Yolu:** `js/app.js` (317 satır)
- **Günlük Hayat Benzetmesi:** Evin ana sigortası ve koridorları gibidir; odalar arası geçişi ve mikrofonu yönetir.
- **Neden Yaptık?** Sayfa geçişlerini (switchView), yan menüyü, Ana Sayfa halkasından ayrılmadan sesli sohbeti, her sayfadan çalışan küresel mikrofonu, sohbet Dinle/Kopyala araçlarını ve PWA kurulum butonunu yönetir.
- **Nasıl Çalışır?** Uygulama açılınca modülleri başlatır, sunucu durumunu kontrol eder ve sw.js Service Worker’ı kaydeder.

```javascript
/**
 * SaMiRa Uygulama Başlatıcısı & Gezinme Kontrolcüsü
 */
(function () {
  const VIEW_TITLES = {
    home: 'Ana Sayfa',
    chat: 'Sohbet',
    notes: 'Notlarım',
    coach: 'Hayat Koçum',
    period: 'Regl Takvimi',
    alterego: 'Alter Ego',
    fortune: 'Fal Köşesi',
    astronomy: 'Burçlar & Gökyüzü',
    games: 'Oyunlar',
    capsule: 'Zaman Kapsülü',
    dreams: 'Rüya Günlüğü',
    wheel: 'Karar Çarkı',
    vision: 'Vizyon Panosu'
  };

  const drawer = document.getElementById('side-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  const topbarStatus = document.getElementById('topbar-status');
  const chatMessagesEl = document.getElementById('chat-messages');
  const chatInput = document.getElementById('chat-input');
  const micBtn = document.getElementById('btn-mic');
  const ttsBtn = document.getElementById('btn-tts-toggle');

  function setDrawerOpen(open) {
    drawer.classList.toggle('open', open);
    backdrop.classList.toggle('hidden', !open);
  }

  function switchView(viewName) {
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    document.getElementById(`view-${viewName}`)?.classList.add('active');

    document.querySelectorAll('.nav-item').forEach((item) => {
      item.classList.toggle('active', item.dataset.view === viewName);
    });

    topbarStatus.classList.toggle('hidden', viewName === 'home');
    document.getElementById('active-view-label').textContent = VIEW_TITLES[viewName] || viewName;
    setDrawerOpen(false);

    if (viewName === 'chat') {
      ensureWelcomeChat();
      renderChat();
    }
  }

  function syncPersonaAndMode() {
    const store = window.SaMiRaStore;
    const state = store.getState();
    const ego = store.getActiveAlterEgo();
    const modeInfo = window.SaMiRaAgent.getModeInfo();

    window.SaMiRaOrb?.setAccentColor(ego.color);
    document.getElementById('active-persona-label').textContent = ego.name;
    document.getElementById('chat-persona-title').textContent = ego.name;
    document.getElementById('ai-mode-badge').textContent = modeInfo.label;

    const greeting = document.getElementById('home-greeting');
    if (greeting) {
      greeting.textContent = state.profile.name
        ? `Hoş geldin ${state.profile.name}, yanında olmaya hazırım.`
        : 'Merhaba, yanında olmaya hazırım.';
    }

    ttsBtn?.classList.toggle('active', state.ttsEnabled);
  }

  function ensureWelcomeChat() {
    const store = window.SaMiRaStore;
    if (store.getState().chatHistory.length > 0) return;
    const name = store.getState().profile.name;
    store.appendChat(
      'assistant',
      `Merhaba ${name || 'dostum'}! Ben SaMiRa. Sohbetten not ekleyebilir ("Not ekle: ..."), görev oluşturabilir ("Görev ekle: ..."), döngünü takip edebilir veya günlük planında yanında olabilirim.`
    );
  }

  function renderChat() {
    const history = window.SaMiRaStore.getState().chatHistory;
    chatMessagesEl.innerHTML = '';
    history.forEach((msg) => {
      const div = document.createElement('div');
      div.className = `msg ${msg.role}`;

      const body = document.createElement('div');
      body.textContent = msg.content;
      div.appendChild(body);

      if (msg.actionNote) {
        const badge = document.createElement('div');
        badge.className = 'msg-action-badge';
        badge.textContent = `✦ ${msg.actionNote}`;
        div.appendChild(badge);
      }

      const footer = document.createElement('div');
      footer.className = 'msg-footer';
      const timeEl = document.createElement('span');
      timeEl.textContent = msg.time || '';
      footer.appendChild(timeEl);

      if (msg.role === 'assistant') {
        const tools = document.createElement('div');
        tools.className = 'msg-tools';

        const listenBtn = document.createElement('button');
        listenBtn.type = 'button';
        listenBtn.className = 'msg-tool-btn';
        listenBtn.textContent = 'Dinle';
        listenBtn.addEventListener('click', () => window.SaMiRaVoice.speak(msg.content, null, true));

        const copyBtn = document.createElement('button');
        copyBtn.type = 'button';
        copyBtn.className = 'msg-tool-btn';
        copyBtn.textContent = 'Kopyala';
        copyBtn.addEventListener('click', () => {
          navigator.clipboard?.writeText(msg.content).then(() => {
            copyBtn.textContent = 'Kopyalandı';
            setTimeout(() => { copyBtn.textContent = 'Kopyala'; }, 1200);
          });
        });

        tools.appendChild(listenBtn);
        tools.appendChild(copyBtn);
        footer.appendChild(tools);
      }

      div.appendChild(footer);
      chatMessagesEl.appendChild(div);
    });
    chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;
  }

  async function handleUserPrompt(text, speakReply = true) {
    const clean = text.trim();
    if (!clean) return;

    window.SaMiRaStore.appendChat('user', clean);
    renderChat();

    const reply = await window.SaMiRaAgent.processMessage(clean);
    window.SaMiRaStore.appendChat('assistant', reply.text, reply.actionNote);
    renderChat();
    window.SaMiRaModules.renderAll();
    syncPersonaAndMode();

    if (speakReply) {
      window.SaMiRaVoice.speak(reply.text);
    }
  }

  // Olay Dinleyicileri
  document.getElementById('btn-menu')?.addEventListener('click', () => setDrawerOpen(true));
  document.getElementById('btn-close-drawer')?.addEventListener('click', () => setDrawerOpen(false));
  backdrop?.addEventListener('click', () => setDrawerOpen(false));

  document.querySelectorAll('.nav-item').forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });

  document.getElementById('btn-start')?.addEventListener('click', () => {
    window.SaMiRaVoice.playChime(640, 0.09);
    switchView('chat');
    const state = window.SaMiRaStore.getState();
    const diag = window.SaMiRaVoice.getVoiceDiagnostics();
    if (state.ttsEnabled && (diag.browserFemaleVoice || diag.cloudFemaleReady)) {
      const name = state.profile.name ? `${state.profile.name}, ` : '';
      window.SaMiRaVoice.speak(`Merhaba ${name}ben SaMiRa. Nasıl yardımcı olabilirim?`);
    }
  });

  // Ana Sayfa SaMiRa Halkasına tıklayınca ana sayfadan ayrılmadan sesli sohbet
  const homeGreetingEl = document.getElementById('home-greeting');
  document.getElementById('home-orb-trigger')?.addEventListener('click', () => {
    window.SaMiRaVoice.startListening(
      async (spoken) => {
        if (homeGreetingEl) homeGreetingEl.textContent = `Sen: "${spoken}"`;
        window.SaMiRaStore.appendChat('user', spoken);

        const reply = await window.SaMiRaAgent.processMessage(spoken);
        window.SaMiRaStore.appendChat('assistant', reply.text, reply.actionNote);
        window.SaMiRaModules.renderAll();
        syncPersonaAndMode();

        if (homeGreetingEl) homeGreetingEl.textContent = reply.text;
        window.SaMiRaVoice.speak(reply.text, null, false, (err) => {
          if (homeGreetingEl) homeGreetingEl.textContent = err;
        });
      },
      (errMsg) => {
        if (homeGreetingEl) homeGreetingEl.textContent = errMsg;
      },
      (listening) => {
        if (listening && homeGreetingEl) homeGreetingEl.textContent = 'Seni dinliyorum...';
      },
      (interim) => {
        if (homeGreetingEl) homeGreetingEl.textContent = `"${interim}"`;
      }
    );
  });

  // Profil Modalı
  function openProfileModal() {
    window.SaMiRaModules.renderProfileModal();
    document.getElementById('profile-modal').classList.remove('hidden');
  }

  document.getElementById('btn-profile')?.addEventListener('click', openProfileModal);
  document.getElementById('btn-close-profile')?.addEventListener('click', () => {
    document.getElementById('profile-modal').classList.add('hidden');
  });

  // Her Sayfadan Çalışan Küresel Sesli Gezinme & Düzenleme Mikrofonu
  const globalMicBtn = document.getElementById('btn-global-mic');
  globalMicBtn?.addEventListener('click', () => {
    window.SaMiRaVoice.startListening(
      async (spoken) => {
        window.SaMiRaStore.appendChat('user', spoken);
        const reply = await window.SaMiRaAgent.processMessage(spoken);
        window.SaMiRaStore.appendChat('assistant', reply.text, reply.actionNote);
        window.SaMiRaModules.renderAll();
        syncPersonaAndMode();
        if (document.getElementById('view-chat')?.classList.contains('active')) {
          renderChat();
        }
        window.SaMiRaVoice.speak(reply.text);
      },
      null,
      (listening) => globalMicBtn.classList.toggle('recording', listening)
    );
  });

  window.SaMiRaApp = {
    navigate: switchView,
    openProfile: openProfileModal
  };

  // Sohbet Formu
  document.getElementById('chat-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const val = chatInput.value;
    chatInput.value = '';
    await handleUserPrompt(val, true);
  });

  document.querySelectorAll('.quick-prompts .chip').forEach((chip) => {
    chip.addEventListener('click', () => handleUserPrompt(chip.dataset.prompt, true));
  });

  document.getElementById('btn-clear-chat')?.addEventListener('click', () => {
    window.SaMiRaStore.clearChat();
    ensureWelcomeChat();
    renderChat();
  });

  document.getElementById('btn-voice-help')?.addEventListener('click', () => {
    document.getElementById('voice-help-card')?.classList.toggle('hidden');
  });

  // Mikrofon (STT)
  micBtn?.addEventListener('click', () => {
    window.SaMiRaVoice.startListening(
      (spoken) => handleUserPrompt(spoken, true),
      (errMsg) => {
        window.SaMiRaStore.appendChat('assistant', errMsg);
        renderChat();
      },
      (listening) => micBtn.classList.toggle('recording', listening)
    );
  });

  document.getElementById('chat-mini-orb')?.addEventListener('click', () => micBtn?.click());

  // Sesli Yanıt (TTS) Aç/Kapa
  ttsBtn?.addEventListener('click', () => {
    const state = window.SaMiRaStore.getState();
    state.ttsEnabled = !state.ttsEnabled;
    if (!state.ttsEnabled) window.SaMiRaVoice.stopSpeaking();
    window.SaMiRaStore.saveState();
    window.SaMiRaModules.renderAll();
    syncPersonaAndMode();
  });

  // Başlangıç & PWA Service Worker Kaydı
  window.SaMiRaModules.initModules(syncPersonaAndMode);
  syncPersonaAndMode();
  window.SaMiRaAgent.refreshServerStatus().then(() => {
    window.SaMiRaModules.renderAll();
    syncPersonaAndMode();
  });

  if ('serviceWorker' in navigator && window.location.protocol !== 'file:') {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  }

  // PWA "Uygulama Olarak Yükle" butonu
  let deferredInstallPrompt = null;
  const installBtn = document.getElementById('btn-install-pwa');
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    installBtn?.classList.remove('hidden');
  });
  installBtn?.addEventListener('click', async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    installBtn.classList.add('hidden');
  });
})();

```

---

