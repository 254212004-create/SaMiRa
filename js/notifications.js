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
