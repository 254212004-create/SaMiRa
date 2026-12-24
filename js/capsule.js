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
