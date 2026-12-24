/**
 * SaMiRa Masaüstü Uygulama Giriş Noktası (Electron)
 * - Yerel server.js proxy sunucusunu arka planda sessizce başlatır (siyah terminal penceresi açılmaz).
 * - .env dosyası .exe içine gömülmez; portable klasörde veya %APPDATA%\SaMiRa\.env konumundan okunur.
 */
const { app, BrowserWindow, session, shell } = require('electron');
const path = require('path');
const fs = require('fs');

function resolveExternalEnvPath() {
  const candidates = [];
  if (process.env.PORTABLE_EXECUTABLE_DIR) {
    candidates.push(path.join(process.env.PORTABLE_EXECUTABLE_DIR, '.env'));
  }
  candidates.push(path.join(path.dirname(process.execPath), '.env'));
  if (process.resourcesPath) {
    candidates.push(path.join(process.resourcesPath, '.env'));
  }
  try {
    candidates.push(path.join(app.getPath('appData'), 'SaMiRa', '.env'));
    candidates.push(path.join(app.getPath('userData'), '.env'));
  } catch {}
  candidates.push(path.join(__dirname, '.env'));
  return candidates.find((p) => fs.existsSync(p)) || '';
}

function resolveEmbeddedTtsDir() {
  const candidates = [];
  if (process.resourcesPath) {
    candidates.push(path.join(process.resourcesPath, 'tts'));
  }
  candidates.push(path.join(__dirname, 'tts'));
  return candidates.find((p) => fs.existsSync(p)) || '';
}

let mainWindow = null;
let serverRef = null;

async function createWindow() {
  const extEnv = resolveExternalEnvPath();
  if (extEnv) process.env.SAMIRA_ENV_PATH = extEnv;
  const ttsDir = resolveEmbeddedTtsDir();
  if (ttsDir) process.env.SAMIRA_TTS_DIR = ttsDir;

  const { startServer } = require('./server.js');
  const { port, server } = await startServer(3000, '127.0.0.1');
  serverRef = server;

  session.defaultSession.setPermissionRequestHandler((webContents, permission, callback) => {
    const url = webContents.getURL() || '';
    const isLocal = url.startsWith(`http://127.0.0.1:${port}`) || url.startsWith(`http://localhost:${port}`);
    if (isLocal && (permission === 'media' || permission === 'audioCapture' || permission === 'notifications')) {
      return callback(true);
    }
    return callback(false);
  });

  mainWindow = new BrowserWindow({
    width: 1180,
    height: 780,
    minWidth: 420,
    minHeight: 620,
    title: 'SaMiRa — Kişisel AI Asistanım',
    backgroundColor: '#050508',
    icon: path.join(__dirname, 'assets', 'icon-256.png'),
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https:\/\//i.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });

  await mainWindow.loadURL(`http://localhost:${port}`);

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(createWindow).catch((err) => {
  console.error('SaMiRa baslatma hatasi:', err);
  app.quit();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('will-quit', () => {
  if (serverRef) {
    try { serverRef.close(); } catch {}
  }
});
