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
