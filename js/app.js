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
