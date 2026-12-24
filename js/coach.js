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
