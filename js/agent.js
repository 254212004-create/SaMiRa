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
    const isCapacitor = Boolean(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
    const isStaticHost = isCapacitor || !window.location || window.location.protocol === 'file:' || window.location.protocol === 'capacitor:' || /\.github\.io$/i.test(window.location.hostname || '');
    if (isStaticHost) {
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

  const DEVICE_KEY_STORAGE = 'samira_device_gemini_key';

  function getDeviceGeminiKey() {
    try {
      return String(localStorage.getItem(DEVICE_KEY_STORAGE) || '').trim();
    } catch {
      return '';
    }
  }

  function setDeviceGeminiKey(rawKey) {
    try {
      const clean = String(rawKey || '').trim();
      if (clean) localStorage.setItem(DEVICE_KEY_STORAGE, clean);
      else localStorage.removeItem(DEVICE_KEY_STORAGE);
    } catch {}
  }

  function getModeInfo() {
    const localFemaleTtsReady = Boolean(serverStatus.serverActive && serverStatus.localFemaleTtsReady);
    const isOllama = Boolean(serverStatus.ollamaReady);
    const deviceKey = getDeviceGeminiKey();

    if (serverStatus.serverActive && isOllama) {
      return {
        mode: 'server',
        label: `SaMiRa v1.3 • Yerel AI`,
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
        label: `SaMiRa v1.3 • Aktif`,
        serverActive: true,
        aiReady: true,
        quotaBlocked: false,
        ttsReady: localFemaleTtsReady,
        localFemaleTtsReady
      };
    }

    if (deviceKey) {
      return {
        mode: 'direct',
        label: 'SaMiRa v1.3 • Aktif (Mobil AI)',
        serverActive: false,
        aiReady: true,
        quotaBlocked: false,
        ttsReady: localFemaleTtsReady,
        localFemaleTtsReady
      };
    }

    return {
      mode: 'local',
      label: 'SaMiRa v1.3 • Görev Odaklı',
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

  async function runGeminiDirect(userMessage, apiKey) {
    const state = window.SaMiRaStore.getState();
    const ego = window.SaMiRaStore.getActiveAlterEgo();
    const contents = state.chatHistory.slice(-3).map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: String(m.content || '').slice(0, 260) }]
    }));
    contents.push({ role: 'user', parts: [{ text: String(userMessage || '').slice(0, 360) }] });

    const systemPrompt = buildSystemPrompt();
    const badges = [];
    let usedTool = false;
    const endpoint = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent';

    for (let step = 0; step < 2; step++) {
      const payload = {
        contents,
        systemInstruction: { parts: [{ text: systemPrompt }] },
        tools: [{ functionDeclarations: TOOL_DECLARATIONS }],
        generationConfig: { maxOutputTokens: 260, temperature: 0.7 }
      };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey
        },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok) {
        const err = new Error(data?.error?.message || `Gemini API hatası (${res.status})`);
        err.quotaExceeded = res.status === 429;
        throw err;
      }

      const candidateContent = data?.candidates?.[0]?.content || { role: 'model', parts: [] };
      const parts = Array.isArray(candidateContent.parts) ? candidateContent.parts : [];
      const textParts = parts.filter((p) => typeof p.text === 'string').map((p) => p.text);
      const toolCalls = parts
        .filter((p) => p.functionCall)
        .map((p) => ({ name: p.functionCall.name, args: p.functionCall.args || {} }));

      if (!toolCalls.length) {
        const reply = {
          text: textParts.join('\n').trim() || 'Buradayım, devam edebiliriz.',
          actionNote: badges.join(' • ')
        };
        if (!usedTool) {
          setCachedReply(normalizeQueryKey(ego.id, userMessage), reply);
        }
        return reply;
      }

      usedTool = true;
      contents.push(candidateContent);
      const responseParts = [];
      for (const call of toolCalls) {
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
      if (info.mode === 'server' && info.aiReady) {
        return await runGeminiBackend(userMessage);
      }
      if (info.mode === 'direct' && info.aiReady) {
        return await runGeminiDirect(userMessage, getDeviceGeminiKey());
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
    getModeInfo,
    getDeviceGeminiKey,
    setDeviceGeminiKey
  };
})();
