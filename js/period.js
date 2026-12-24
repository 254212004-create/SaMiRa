/**
 * SaMiRa Zarif Regl Takvimi & Döngü Rehberi Modülü (js/period.js)
 *
 * Programlama & Mimari Notları:
 * - Modularity (Modülerlik): Takvim ızgarası, döngü fazı hesabı ve semptom etiketleri ayrı dosyada yönetilir.
 * - Date Safety (Tarih Güvenliği): Tarih karşılaştırmaları yerel öğle saati (T12:00:00) üzerinden yapılır;
 *   böylece UTC/saat dilimi farkından kaynaklanan 1 gün kayma hataları (off-by-one bug) önlenir.
 */
(function () {
  const MONTH_NAMES = [
    'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
    'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'
  ];
  const WEEK_DAYS = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];
  const SYMPTOM_TAGS = [
    'Hafif ağrı', 'Yorgunluk', 'Şişkinlik', 'Baş ağrısı',
    'Tatlı isteği', 'Hassasiyet', 'Sakin & İyi', 'Enerjik'
  ];

  const todayNow = new Date();
  let viewYear = todayNow.getFullYear();
  let viewMonth = todayNow.getMonth();

  function toIso(dateObj) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, '0');
    const d = String(dateObj.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatTr(isoDate) {
    const dt = new Date(`${isoDate}T12:00:00`);
    return dt.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
  }

  function getCyclePhaseInfo(pred) {
    if (!pred) return null;
    const start = new Date(`${pred.lastStart}T12:00:00`);
    const today = new Date();
    today.setHours(12, 0, 0, 0);
    const dayOfCycle = Math.floor((today - start) / (1000 * 60 * 60 * 24)) + 1;
    const len = pred.cycleLength || 28;

    if (dayOfCycle < 1) {
      return {
        day: 1,
        name: 'Yaklaşan Kayıt',
        tip: 'Seçili başlangıç tarihine henüz ulaşılmadı. Kendine nazik bir rutin oluşturabilirsin.'
      };
    }

    const cycleDayMod = ((dayOfCycle - 1) % len) + 1;
    if (cycleDayMod <= 5) {
      return {
        day: cycleDayMod,
        name: 'Regl Dönemi',
        tip: 'Vücuduna dinlenme alanı tanı. Sıcak bitki çayı, bol su ve hafif esneme iyi gelebilir.'
      };
    }
    if (cycleDayMod <= len - 16) {
      return {
        day: cycleDayMod,
        name: 'Foliküler Faz',
        tip: 'Enerjin ve odağın yükselişte. Yeni planlar ve yaratıcı projeler için harika bir aralık.'
      };
    }
    if (cycleDayMod <= len - 12) {
      return {
        day: cycleDayMod,
        name: 'Yumurtlama Penceresi',
        tip: 'Sosyal enerjin ve özgüvenin en parlak halinde olabilir. Kendini ifade etmek için güzel günler.'
      };
    }
    return {
      day: cycleDayMod,
      name: 'Luteal Faz',
      tip: 'Daha sakin ve konfor odaklı bir tempo seçebilir, uyku ve beslenmene ekstra özen gösterebilirsin.'
    };
  }

  function buildDaySets(periods, pred) {
    const periodDays = new Set();
    const predictedDays = new Set();
    const ovulationDays = new Set();

    periods.forEach((p) => {
      const start = new Date(`${p.startDate}T12:00:00`);
      for (let i = 0; i < 5; i++) {
        const d = new Date(start);
        d.setDate(d.getDate() + i);
        periodDays.add(toIso(d));
      }
    });

    if (pred) {
      const nextStart = new Date(`${pred.nextDate}T12:00:00`);
      for (let i = 0; i < 5; i++) {
        const d = new Date(nextStart);
        d.setDate(d.getDate() + i);
        predictedDays.add(toIso(d));
      }
      const ovu = new Date(`${pred.ovulationDate}T12:00:00`);
      for (let i = -2; i <= 2; i++) {
        const d = new Date(ovu);
        d.setDate(d.getDate() + i);
        ovulationDays.add(toIso(d));
      }
    }

    return { periodDays, predictedDays, ovulationDays };
  }

  function renderCalendarGrid(periods, pred) {
    const titleEl = document.getElementById('period-cal-title');
    const gridEl = document.getElementById('period-cal-grid');
    if (!titleEl || !gridEl) return;

    titleEl.textContent = `${MONTH_NAMES[viewMonth]} ${viewYear}`;
    const { periodDays, predictedDays, ovulationDays } = buildDaySets(periods, pred);
    const todayIso = toIso(new Date());

    const firstDay = new Date(viewYear, viewMonth, 1);
    const startOffset = (firstDay.getDay() + 6) % 7; // Pazartesi = 0
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

    const cells = WEEK_DAYS.map((w) => `<div class="cal-weekday">${w}</div>`);
    for (let i = 0; i < startOffset; i++) {
      cells.push('<div class="cal-day empty"></div>');
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const iso = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const classes = ['cal-day'];
      if (iso === todayIso) classes.push('today');
      if (periodDays.has(iso)) classes.push('is-period');
      else if (predictedDays.has(iso)) classes.push('is-predicted');
      else if (ovulationDays.has(iso)) classes.push('is-ovulation');

      cells.push(`<button type="button" class="${classes.join(' ')}" data-cal-date="${iso}" title="${formatTr(iso)}">${day}</button>`);
    }

    gridEl.innerHTML = cells.join('');
  }

  function render() {
    const store = window.SaMiRaStore;
    if (!store) return;
    const periods = store.getState().periods || [];
    const pred = store.getPeriodPrediction();
    const phase = getCyclePhaseInfo(pred);

    const heroEl = document.getElementById('period-phase-hero');
    if (heroEl) {
      if (pred && phase) {
        const pct = Math.min(100, Math.round((phase.day / (pred.cycleLength || 28)) * 100));
        heroEl.innerHTML = `
          <div class="period-hero-inner">
            <div class="period-ring" style="--cycle-pct:${pct}%;">
              <div class="period-ring-core">
                <strong>${phase.day}. Gün</strong>
                <small>/${pred.cycleLength}</small>
              </div>
            </div>
            <div class="period-hero-copy">
              <span class="period-pill">❀ ${escapeHtml(phase.name)}</span>
              <h3>${pred.daysRemaining >= 0 ? `Tahmini sonraki döngüye ${pred.daysRemaining} gün` : 'Tahmini döngü tarihi geçti'}</h3>
              <p class="panel-sub" style="color:#f8dce8;">${escapeHtml(phase.tip)}</p>
            </div>
          </div>
        `;
      } else {
        heroEl.innerHTML = `
          <div class="period-hero-inner">
            <div class="period-ring" style="--cycle-pct:12%;">
              <div class="period-ring-core">
                <strong>❀</strong>
                <small>Yeni</small>
              </div>
            </div>
            <div class="period-hero-copy">
              <span class="period-pill">SaMiRa Döngü Rehberi</span>
              <h3>İlk döngü tarihini ekleyerek başla</h3>
              <p class="panel-sub" style="color:#f8dce8;">Takvim üzerinden bir güne dokunabilir veya "Bir hafta önce regl oldum" diyerek sesli kaydedebilirsin.</p>
            </div>
          </div>
        `;
      }
    }

    const summaryEl = document.getElementById('period-summary');
    if (summaryEl) {
      if (pred) {
        summaryEl.innerHTML = `
          <div class="stat-box period-stat"><small>Son Başlangıç</small><strong>${formatTr(pred.lastStart)}</strong></div>
          <div class="stat-box period-stat"><small>Tahmini Sonraki Döngü</small><strong>${formatTr(pred.nextDate)}</strong></div>
          <div class="stat-box period-stat"><small>Tahmini Yumurtlama</small><strong>${formatTr(pred.ovulationDate)}</strong></div>
          <div class="stat-box period-stat"><small>Kalan Gün</small><strong>${pred.daysRemaining} gün</strong></div>
        `;
      } else {
        summaryEl.innerHTML = `
          <div class="stat-box period-stat"><small>Durum</small><strong>Henüz kayıt yok</strong></div>
        `;
      }
    }

    renderCalendarGrid(periods, pred);

    const listEl = document.getElementById('period-list');
    if (listEl) {
      listEl.innerHTML = periods.length
        ? periods
            .map(
              (p) => `
            <div class="item-card item-row period-entry-card">
              <div>
                <strong style="color:#ffd1e4;">❀ ${escapeHtml(formatTr(p.startDate))}</strong>
                <span class="panel-sub"> • Döngü: ${p.cycleLength} gün ${p.symptom ? `• ${escapeHtml(p.symptom)}` : ''}</span>
              </div>
              <button class="btn-danger" data-del-period="${p.id}">Sil</button>
            </div>`
            )
            .join('')
        : '<div class="item-card period-entry-card"><p class="panel-sub">İlk döngü tarihini takvimden veya aşağıdaki formdan ekleyebilirsin.</p></div>';
    }
  }

  function init() {
    const startInput = document.getElementById('period-start');
    if (startInput && !startInput.value) {
      startInput.value = toIso(new Date());
    }

    const chipsEl = document.getElementById('period-symptom-chips');
    if (chipsEl) {
      chipsEl.innerHTML = SYMPTOM_TAGS.map(
        (tag) => `<button type="button" class="chip period-chip" data-symptom="${escapeHtml(tag)}">${escapeHtml(tag)}</button>`
      ).join('');

      chipsEl.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-symptom]');
        if (!btn) return;
        const input = document.getElementById('period-symptom');
        if (!input) return;
        const existing = input.value
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);
        if (!existing.includes(btn.dataset.symptom)) {
          existing.push(btn.dataset.symptom);
          input.value = existing.join(', ');
        }
        btn.classList.add('active');
      });
    }

    document.getElementById('period-prev-month')?.addEventListener('click', () => {
      viewMonth--;
      if (viewMonth < 0) {
        viewMonth = 11;
        viewYear--;
      }
      render();
    });

    document.getElementById('period-next-month')?.addEventListener('click', () => {
      viewMonth++;
      if (viewMonth > 11) {
        viewMonth = 0;
        viewYear++;
      }
      render();
    });

    document.getElementById('period-cal-grid')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cal-date]');
      if (!btn || !startInput) return;
      startInput.value = btn.dataset.calDate;
      startInput.focus();
    });

    render();
  }

  window.SaMiRaPeriodUI = {
    init,
    render
  };
})();
