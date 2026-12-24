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

    const keyInput = document.getElementById('pref-gemini-key');
    if (keyInput && window.SaMiRaAgent?.getDeviceGeminiKey) {
      keyInput.value = window.SaMiRaAgent.getDeviceGeminiKey();
    }

    const noteEl = document.getElementById('api-code-status-note');
    if (noteEl && window.SaMiRaAgent?.getModeInfo) {
      const info = window.SaMiRaAgent.getModeInfo();
      noteEl.textContent = info.mode === 'server'
        ? `${info.label} — PC sunucusundaki .env anahtarı otomatik kullanılıyor.`
        : `${info.label} — Mobil/webde sohbet için yukarıya kendi Gemini anahtarını girebilirsin (yalnızca bu cihazda kalır).`;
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
      const keyInput = document.getElementById('pref-gemini-key');
      if (keyInput && window.SaMiRaAgent?.setDeviceGeminiKey) {
        window.SaMiRaAgent.setDeviceGeminiKey(keyInput.value);
      }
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
