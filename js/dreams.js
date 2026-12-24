/**
 * SaMiRa Rüya Günlüğü & Sembol Avcısı (js/dreams.js)
 * - Kullanıcının yazdığı/anlattığı rüyadan anahtar sembolleri otomatik çıkarır.
 * - Her rüya için şiirsel bir yorum üretir ve tekrar eden sembol sıklığını sayar.
 */
(function () {
  const SYMBOL_DICT = [
    { key: 'su', label: 'Su', regex: /\b(su|nehir|dere|yağmur|sel|göl)\b|suya|suyu/i, meaning: 'Duygusal arınma, sezgi ve içsel akış.' },
    { key: 'deniz', label: 'Deniz / Okyanus', regex: /deniz|okyanus|dalga|sahil/i, meaning: 'Bilinçaltının genişliği, özgürlük ve derin duygular.' },
    { key: 'ucmak', label: 'Uçmak', regex: /uçmak|uçuyor|uçtum|gökyüzü|kanat/i, meaning: 'Yüklerden kurtulma arzusu ve yükselme potansiyeli.' },
    { key: 'dusmek', label: 'Düşmek', regex: /düşmek|düştüm|düşüyor|uçurum/i, meaning: 'Kontrolü kaybetme endişesi veya yeni bir değişim öncesi tereddüt.' },
    { key: 'kapi', label: 'Kapı / Anahtar', regex: /kapı|anahtar|kilit|geçit/i, meaning: 'Önünde açılan yeni fırsatlar ve yaşam eşiği.' },
    { key: 'ayna', label: 'Ayna', regex: /ayna|yansıma/i, meaning: 'Kendinle yüzleşme ve öz farkındalık çağrısı.' },
    { key: 'yildiz', label: 'Yıldız / Ay', regex: /yıldız|dolunay|hilal|gece gökyüzü/i, meaning: 'Umut, rehberlik ve ilham veren bir yönelim.' },
    { key: 'ev', label: 'Ev / Oda', regex: /\bev\b|evim|eski ev|oda\b|merdiven/i, meaning: 'İç dünyan, güven ihtiyacın ve kişisel gelişimin.' },
    { key: 'kedi', label: 'Kedi', regex: /kedi|kediler/i, meaning: 'Bağımsızlık, keskin sezgi ve kadınsı zarafet.' },
    { key: 'yol', label: 'Yol / Yolculuk', regex: /yol\b|yolculuk|tren|otobüs|araba/i, meaning: 'Hayattaki yön arayışın ve ilerleme tempon.' },
    { key: 'cicek', label: 'Çiçek / Bahçe', regex: /çiçek|gül\b|bahçe|ağaç|orman/i, meaning: 'Büyüme, yenilenme ve kalbinde filizlenen güzellikler.' },
    { key: 'isik', label: 'Işık / Güneş', regex: /ışık|güneş|parlak|aydınlık/i, meaning: 'Netlik, şifa ve aradığın cevabın görünür olması.' },
    { key: 'karanlik', label: 'Karanlık / Gölge', regex: /karanlık|gölge|sis\b/i, meaning: 'Henüz adını koymadığın bir his veya belirsizlik.' },
    { key: 'ates', label: 'Ateş', regex: /ateş|alev|yangın/i, meaning: 'Güçlü tutku, dönüşüm ve bastırılmış enerji.' }
  ];

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function extractSymbols(text) {
    const matched = [];
    for (const sym of SYMBOL_DICT) {
      if (sym.regex.test(text)) {
        matched.push({ key: sym.key, label: sym.label, meaning: sym.meaning });
      }
    }
    return matched;
  }

  function buildInterpretation(matched) {
    if (!matched.length) {
      return 'Bilinçaltın sana sakin bir semboller bütünü sunmuş. Bu rüyadaki ana duyguyu fark etmek bugün için en güzel ipucu olabilir.';
    }
    const lead = matched
      .slice(0, 3)
      .map((m) => `${m.label} (${m.meaning.toLowerCase()})`)
      .join(' • ');
    return `Rüyanda öne çıkan temalar: ${lead}`;
  }

  function renderSymbolStats(dreams) {
    const statsEl = document.getElementById('dream-symbol-stats');
    if (!statsEl) return;
    const freq = {};
    dreams.forEach((d) => {
      (d.symbols || []).forEach((s) => {
        freq[s.label] = (freq[s.label] || 0) + 1;
      });
    });
    const top = Object.entries(freq).sort((a, b) => b[1] - a[1]).slice(0, 8);
    statsEl.innerHTML = top.length
      ? top.map(([label, count]) => `<span class="tag">${escapeHtml(label)} ×${count}</span>`).join('')
      : '<small class="panel-sub">Rüya ekledikçe tekrar eden sembollerin burada birikir.</small>';
  }

  function render() {
    const listEl = document.getElementById('dream-list');
    if (!listEl) return;
    const dreams = window.SaMiRaStore?.getState?.()?.dreams || [];
    renderSymbolStats(dreams);

    if (!dreams.length) {
      listEl.innerHTML = '<div class="item-card"><p class="panel-sub">Henüz kayıtlı bir rüya yok. Sabah uyandığında aklında kalanları yazabilir veya mikrofonla anlatabilirsin.</p></div>';
      return;
    }

    listEl.innerHTML = dreams
      .map(
        (d) => `
        <article class="item-card dream-card">
          <div class="item-row">
            <strong>☾ ${escapeHtml(d.title)}</strong>
            <span class="tag">${escapeHtml(d.date)}</span>
          </div>
          <p class="note-card-body">${escapeHtml(d.body)}</p>
          ${(d.symbols || []).length ? `<div class="memory-chips">${d.symbols.map((s) => `<span class="chip">${escapeHtml(s.label)}</span>`).join('')}</div>` : ''}
          <p class="panel-sub" style="color:#e9d5ff; font-style:italic;">${escapeHtml(d.interpretation)}</p>
          <div class="item-row">
            <span></span>
            <button type="button" class="btn-danger" data-del-dream="${escapeHtml(d.id)}">Sil</button>
          </div>
        </article>`
      )
      .join('');
  }

  function init() {
    document.getElementById('dream-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('dream-title').value;
      const body = document.getElementById('dream-body').value;
      const symbols = extractSymbols(`${title} ${body}`);
      const interpretation = buildInterpretation(symbols);
      window.SaMiRaStore.addDream(title, body, symbols, interpretation);
      e.target.reset();
      render();
    });

    document.getElementById('btn-dream-mic')?.addEventListener('click', () => {
      const bodyInput = document.getElementById('dream-body');
      window.SaMiRaVoice?.startListening?.((spoken) => {
        if (bodyInput) {
          bodyInput.value = bodyInput.value ? `${bodyInput.value} ${spoken}` : spoken;
        }
      });
    });

    document.getElementById('dream-list')?.addEventListener('click', (e) => {
      const del = e.target.closest('[data-del-dream]');
      if (del) {
        window.SaMiRaStore.deleteDream(del.dataset.delDream);
        render();
      }
    });

    render();
  }

  window.SaMiRaDreams = { init, render, extractSymbols };
})();
