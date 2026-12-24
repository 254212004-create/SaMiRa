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
