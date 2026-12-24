/**
 * SaMiRa Kişisel Manifesto & Vizyon Panosu (js/vision.js)
 * - Kullanıcının hedeflerini, mottolarını ve günlük olumlamalarını estetik kartlarda saklar.
 * - Her kartı tek tıkla EmelNeural sesiyle okur.
 */
(function () {
  const THEME_STYLES = {
    crimson: 'linear-gradient(135deg, rgba(255, 30, 86, 0.34), rgba(138, 43, 226, 0.32))',
    cosmic: 'linear-gradient(135deg, rgba(58, 12, 163, 0.45), rgba(0, 210, 255, 0.24))',
    rose: 'linear-gradient(135deg, rgba(255, 110, 166, 0.34), rgba(192, 132, 252, 0.34))',
    gold: 'linear-gradient(135deg, rgba(247, 151, 30, 0.3), rgba(255, 30, 86, 0.3))'
  };

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function render() {
    const gridEl = document.getElementById('vision-grid');
    if (!gridEl) return;
    const items = window.SaMiRaStore?.getState?.()?.visionItems || [];

    if (!items.length) {
      gridEl.innerHTML = '<div class="item-card"><p class="panel-sub">Henüz bir vizyon veya olumlama kartı eklemedin.</p></div>';
      return;
    }

    gridEl.innerHTML = items
      .map((item) => {
        const bg = THEME_STYLES[item.theme] || THEME_STYLES.crimson;
        return `
        <article class="vision-card" style="background:${bg};">
          <div class="item-row">
            <span class="tag">${escapeHtml(item.category)}</span>
            <div style="display:flex; gap:6px;">
              <button type="button" class="msg-tool-btn" data-speak-vision="${escapeHtml(item.id)}">Dinle</button>
              <button type="button" class="btn-danger" data-del-vision="${escapeHtml(item.id)}">Sil</button>
            </div>
          </div>
          <p class="vision-text">"${escapeHtml(item.text)}"</p>
        </article>`;
      })
      .join('');
  }

  function init() {
    document.getElementById('vision-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = document.getElementById('vision-text').value;
      const category = document.getElementById('vision-category').value;
      const theme = document.getElementById('vision-theme').value;
      window.SaMiRaStore.addVisionItem(text, category, theme);
      e.target.reset();
      render();
    });

    document.getElementById('btn-vision-speak-all')?.addEventListener('click', () => {
      const items = window.SaMiRaStore?.getState?.()?.visionItems || [];
      if (!items.length) return;
      const combined = items.slice(0, 5).map((i) => i.text).join('. ');
      window.SaMiRaVoice?.speak?.(combined, null, true);
    });

    document.getElementById('vision-grid')?.addEventListener('click', (e) => {
      const del = e.target.closest('[data-del-vision]');
      if (del) {
        window.SaMiRaStore.deleteVisionItem(del.dataset.delVision);
        render();
        return;
      }
      const spk = e.target.closest('[data-speak-vision]');
      if (spk) {
        const found = (window.SaMiRaStore.getState().visionItems || []).find((i) => i.id === spk.dataset.speakVision);
        if (found) window.SaMiRaVoice?.speak?.(found.text, null, true);
      }
    });

    render();
  }

  window.SaMiRaVision = { init, render };
})();
