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

const PORT = Number(process.env.PORT) || 3000;
let activePort = PORT;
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

const BLOCKED_STATIC_NAMES = new Set(['.env', '.env.example', '.gitignore', 'usage.json', 'server.js', 'electron-main.js', 'capacitor.config.json', 'samira-baslat.bat', 'samira-pc-uygulama.bat', 'samira-mobil-baslat.bat', 'package.json', 'package-lock.json']);
const BLOCKED_STATIC_DIRS = new Set(['tts', 'node_modules', '.vs', '.git', 'dist', 'android', 'www']);

function loadEnvFile() {
  const candidates = [process.env.SAMIRA_ENV_PATH, path.join(ROOT, '.env')].filter(Boolean);
  const envPath = candidates.find((p) => fs.existsSync(p));
  const vars = {};
  if (!envPath) return vars;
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
  const dirs = [process.env.SAMIRA_TTS_DIR, path.join(ROOT, 'tts')].filter(Boolean);
  for (const ttsDir of dirs) {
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

function readJsonBody(req, maxBytes = 512 * 1024) {
  return new Promise((resolve, reject) => {
    let raw = '';
    let aborted = false;
    req.on('data', (chunk) => {
      if (aborted) return;
      raw += chunk;
      if (raw.length > maxBytes) {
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
  if (port && port !== String(activePort)) return false;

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
        (u.port === '' || u.port === String(activePort)) &&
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
      version: '1.4.0',
      localFemaleTtsReady: Boolean(edgeReady || piper),
      sttReady: Boolean(cfg.geminiKey),
      ollamaReady: Boolean(cfg.ollamaModel),
      aiReady: Boolean(cfg.ollamaModel || cfg.geminiKey),
      provider: cfg.ollamaModel ? 'ollama' : 'gemini',
      model: cfg.ollamaModel || cfg.geminiModel,
      ttsVoice: edgeReady ? 'tr-TR-EmelNeural' : (piper ? 'ilkiz-piper' : 'none')
    });
  }

  // 1b) Güvenli Ses -> Metin (Electron / Masaüstü uygulaması için Gemini STT)
  if (req.method === 'POST' && reqPath === '/api/stt') {
    const cfg = getRuntimeConfig();
    if (!cfg.geminiKey) {
      return sendJson(res, 400, { error: 'Ses tanıma için .env içinde GEMINI_API_KEY tanımlı olmalıdır.' });
    }
    try {
      const body = await readJsonBody(req, 2 * 1024 * 1024);
      const audioBase64 = String(body.audioBase64 || '').trim();
      if (!audioBase64 || audioBase64.length < 120) {
        return sendJson(res, 400, { error: 'Ses kaydı çok kısa veya boş.' });
      }
      const rawMime = String(body.mimeType || 'audio/wav').split(';')[0].trim().toLowerCase();
      const allowedMimes = new Set(['audio/wav', 'audio/ogg', 'audio/mp4', 'audio/mpeg', 'audio/flac', 'audio/aac']);
      const cleanMime = allowedMimes.has(rawMime) ? rawMime : 'audio/wav';

      // PCM WAV sessizlik kapısı: gerçekten konuşma yoksa Gemini'ye gönderip uydurma üretmesini engelle
      if (cleanMime === 'audio/wav') {
        const wavBuf = Buffer.from(audioBase64, 'base64');
        if (wavBuf.length > 44 && wavBuf.toString('ascii', 0, 4) === 'RIFF') {
          let sumSq = 0;
          let peak = 0;
          let count = 0;
          for (let i = 44; i + 1 < wavBuf.length; i += 2) {
            const s = Math.abs(wavBuf.readInt16LE(i) / 32768);
            if (s > peak) peak = s;
            sumSq += s * s;
            count++;
          }
          const rms = count ? Math.sqrt(sumSq / count) : 0;
          if (peak < 0.02 || rms < 0.004) {
            console.log('[STT] Sessiz kayit engellendi (uydurma korumasi)');
            return sendJson(res, 200, { text: '', silent: true });
          }
        }
      }

      const payload = {
        contents: [
          {
            role: 'user',
            parts: [
              { text: 'Transcribe the Turkish speech in this audio verbatim. Output ONLY the exact spoken Turkish words with no quotes, labels, or commentary. If the audio contains only silence, background noise, or no clear human speech, output exactly: [SILENCE]' },
              { inlineData: { mimeType: cleanMime, data: audioBase64 } }
            ]
          }
        ],
        generationConfig: {
          maxOutputTokens: 120,
          temperature: 0
        }
      };

      console.log(`[STT] Gemini (${cfg.geminiModel}) ses cozumleniyor (${cleanMime}, ${Math.round(audioBase64.length / 1024)} KB)...`);
      const { res: apiRes, data } = await callGemini(cfg, payload);
      if (!apiRes.ok) {
        const msg = data?.error?.message || `Ses çözümleme hatası (${apiRes.status})`;
        return sendJson(res, apiRes.status, { error: msg, quotaExceeded: apiRes.status === 429 });
      }
      const parts = data?.candidates?.[0]?.content?.parts || [];
      let text = parts.filter((p) => typeof p.text === 'string').map((p) => p.text).join(' ').trim();
      if (!text || /^\[?(silence|sessizlik|no speech|empty)\]?\.?$/i.test(text)) {
        text = '';
      }
      return sendJson(res, 200, { text });
    } catch (err) {
      return sendJson(res, 500, { error: err.message });
    }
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

function startServer(portToUse = PORT, hostToUse = HOST) {
  return new Promise((resolve, reject) => {
    const onError = (err) => {
      if (err && err.code === 'EADDRINUSE' && portToUse !== 0) {
        server.removeListener('error', onError);
        return resolve(startServer(0, hostToUse));
      }
      reject(err);
    };
    server.once('error', onError);
    server.listen(portToUse, hostToUse, () => {
      server.removeListener('error', onError);
      const addr = server.address();
      activePort = typeof addr === 'object' && addr ? addr.port : portToUse;
      const cfg = getRuntimeConfig();
      const piper = getPiperPaths();
      console.log(`SaMiRa v1.3 sunucusu calisiyor: http://localhost:${activePort}`);
      if (LAN_MODE) {
        const ips = getLanAddresses();
        console.log('Mobil / Ayni Wi-Fi erisim adresleri:');
        ips.forEach((ip) => console.log(`  -> http://${ip}:${activePort}`));
        console.log('(Not: Mobil tarayicida Ana Ekrana Ekle diyerek uygulama gibi kurabilirsin.)');
      }
      console.log(`Ana kadin sesi (EmelNeural): ${MsEdgeTTS ? 'HAZIR' : 'YUKLU DEGIL'}`);
      console.log(`Cevrimdisi yedek ses (Ilkiz): ${piper ? 'HAZIR' : 'BULUNAMADI'}`);
      console.log(`AI Motoru: ${cfg.ollamaModel ? `Ollama (${cfg.ollamaModel})` : (cfg.geminiKey ? `Gemini (${cfg.geminiModel})` : 'Yok')}`);
      if (require.main === module && process.argv.includes('--open')) {
        exec(`start "" http://localhost:${activePort}`);
      }
      resolve({ port: activePort, host: hostToUse, server });
    });
  });
}

if (require.main === module) {
  startServer().catch((err) => {
    console.error('Sunucu baslatilamadi:', err);
    process.exit(1);
  });
}

module.exports = { startServer, server };
