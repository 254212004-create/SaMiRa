/**
 * SaMiRa Neon Karar Çarkı (js/wheel.js)
 * - HTML5 Canvas üzerinde kırmızı–mor neon dilimli dönen karar çarkı.
 * - Hazır şablonlar (Ne Yesem?, Ne İzlesem?, Bugün Ne Yapsam?) ve özel seçenek ekleme/silme.
 */
(function () {
  const SLICE_COLORS = ['#ff1e56', '#8a2be2', '#d946ef', '#e6196b', '#6d28d9', '#f43f5e'];

  const PRESETS = {
    activity: ['Kahve molası', '25 dk ders', 'Kısa yürüyüş', 'Müzik dinle', 'Film izle', 'Notlarını düzenle'],
    food: ['Makarna', 'Hamburger', 'Sushi', 'Salata & Bowl', 'Pizza', 'Ev yemeği'],
    movie: ['Bilim Kurgu', 'Romantik Komedi', 'Gerilim', 'Fantastik', 'Belgesel', 'Animasyon']
  };

  let rotation = 0;
  let isSpinning = false;

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getOptions() {
    const opts = window.SaMiRaStore?.getState?.()?.wheelOptions;
    return Array.isArray(opts) && opts.length >= 2 ? opts : PRESETS.activity;
  }

  function drawWheel() {
    const canvas = document.getElementById('wheel-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const options = getOptions();
    const w = canvas.width;
    const h = canvas.height;
    const cx = w / 2;
    const cy = h / 2;
    const radius = Math.min(cx, cy) - 12;
    const sliceAngle = (Math.PI * 2) / options.length;

    ctx.clearRect(0, 0, w, h);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rotation);

    options.forEach((opt, i) => {
      const start = i * sliceAngle;
      const end = start + sliceAngle;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, radius, start, end);
      ctx.closePath();
      ctx.fillStyle = SLICE_COLORS[i % SLICE_COLORS.length];
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.28)';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.save();
      ctx.rotate(start + sliceAngle / 2);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#ffffff';
      ctx.font = '600 13px Inter, sans-serif';
      const label = opt.length > 15 ? `${opt.slice(0, 14)}…` : opt;
      ctx.fillText(label, radius - 16, 5);
      ctx.restore();
    });

    ctx.beginPath();
    ctx.arc(0, 0, 22, 0, Math.PI * 2);
    ctx.fillStyle = '#09070f';
    ctx.fill();
    ctx.strokeStyle = '#ffd166';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.restore();
  }

  function renderOptionChips() {
    const listEl = document.getElementById('wheel-options-list');
    if (!listEl) return;
    const options = getOptions();
    listEl.innerHTML = options
      .map(
        (opt, i) => `
        <span class="chip">${escapeHtml(opt)}
          <button type="button" data-del-wheel-idx="${i}" style="background:none;border:none;color:#fff;cursor:pointer;margin-left:4px;">✕</button>
        </span>`
      )
      .join('');
    drawWheel();
  }

  function spin() {
    if (isSpinning) return;
    const options = getOptions();
    if (options.length < 2) return;
    isSpinning = true;
    const resultEl = document.getElementById('wheel-result');
    if (resultEl) resultEl.textContent = 'Çark dönüyor...';
    window.SaMiRaVoice?.playChime?.(580, 0.12);

    const startRot = rotation;
    const extraTurns = (5 + Math.random() * 3) * Math.PI * 2;
    const targetRot = startRot + extraTurns;
    const duration = 3200;
    const startTs = performance.now();

    function frame(now) {
      const t = Math.min(1, (now - startTs) / duration);
      const easeOut = 1 - Math.pow(1 - t, 3);
      rotation = startRot + (targetRot - startRot) * easeOut;
      drawWheel();

      if (t < 1) {
        requestAnimationFrame(frame);
      } else {
        isSpinning = false;
        const sliceAngle = (Math.PI * 2) / options.length;
        // Üstteki işaretçi (-PI/2) hangi dilime denk geliyor?
        const norm = (((-Math.PI / 2 - rotation) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
        const winnerIdx = Math.floor(norm / sliceAngle) % options.length;
        const winner = options[winnerIdx];
        if (resultEl) resultEl.textContent = `✦ SaMiRa'nın Seçimi: ${winner}`;
        window.SaMiRaVoice?.playChime?.(780, 0.14);
        window.SaMiRaVoice?.speak?.(`Çark durdu! Seçimim: ${winner}.`);
      }
    }

    requestAnimationFrame(frame);
  }

  function init() {
    document.getElementById('btn-wheel-spin')?.addEventListener('click', spin);

    document.getElementById('wheel-add-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('wheel-new-option');
      const val = (input?.value || '').trim();
      if (!val) return;
      const next = [...getOptions(), val];
      window.SaMiRaStore.setWheelOptions(next);
      input.value = '';
      renderOptionChips();
    });

    document.getElementById('wheel-options-list')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-del-wheel-idx]');
      if (!btn) return;
      const opts = [...getOptions()];
      if (opts.length <= 2) return;
      opts.splice(Number(btn.dataset.delWheelIdx), 1);
      window.SaMiRaStore.setWheelOptions(opts);
      renderOptionChips();
    });

    document.querySelectorAll('[data-wheel-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const preset = PRESETS[btn.dataset.wheelPreset];
        if (!preset) return;
        window.SaMiRaStore.setWheelOptions([...preset]);
        renderOptionChips();
      });
    });

    renderOptionChips();
  }

  window.SaMiRaWheel = { init, render: renderOptionChips };
})();
