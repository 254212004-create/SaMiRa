/**
 * SaMiRa Burçlar, Uyum Analizi & Burç Mizahı Modülü (js/horoscope.js)
 *
 * Programlama & Algoritma Kavramları:
 * 1) Deterministic Seeding (Tarih Tabanlı Sabit İndeksleme):
 *    Günlük yorumlar yılın gününe (dayOfYear), haftalık yorumlar yılın haftasına (weekOfYear) göre hesaplanır.
 *    Böylece aynı gün sayfayı yenileyince yorum değişmez, ertesi gün otomatik güncellenir (0 API maliyeti).
 * 2) Kural Tabanlı Uyum Matrisi (Element + Zıtlık + Açı Analizi):
 *    12x12 = 144 burç ikilisi için statik 144 paragraf yazmak yerine astrolojik element/açı kurallarıyla
 *    dinamik puan ve yorum üretilir (DRY — Don't Repeat Yourself prensibi).
 */
(function () {
  const SIGNS = [
    { id: 'koc', name: 'Koç', symbol: '♈', dates: '21 Mar – 19 Nis', element: 'Ateş', planet: 'Mars', luckyColor: 'Kızıl', luckyNum: 9, trait: 'cesur ve hızlı' },
    { id: 'boga', name: 'Boğa', symbol: '♉', dates: '20 Nis – 20 May', element: 'Toprak', planet: 'Venüs', luckyColor: 'Zümrüt', luckyNum: 6, trait: 'kararlı ve konforuna düşkün' },
    { id: 'ikizler', name: 'İkizler', symbol: '♊', dates: '21 May – 20 Haz', element: 'Hava', planet: 'Merkür', luckyColor: 'Sarı', luckyNum: 5, trait: 'zeki ve meraklı' },
    { id: 'yengec', name: 'Yengeç', symbol: '♋', dates: '21 Haz – 22 Tem', element: 'Su', planet: 'Ay', luckyColor: 'Gümüş', luckyNum: 2, trait: 'sezgisel ve koruyucu' },
    { id: 'aslan', name: 'Aslan', symbol: '♌', dates: '23 Tem – 22 Ağu', element: 'Ateş', planet: 'Güneş', luckyColor: 'Altın', luckyNum: 1, trait: 'karizmatik ve lider' },
    { id: 'basak', name: 'Başak', symbol: '♍', dates: '23 Ağu – 22 Eyl', element: 'Toprak', planet: 'Merkür', luckyColor: 'Lacivert', luckyNum: 4, trait: 'detaycı ve analitik' },
    { id: 'terazi', name: 'Terazi', symbol: '♎', dates: '23 Eyl – 22 Eki', element: 'Hava', planet: 'Venüs', luckyColor: 'Pudra Mor', luckyNum: 7, trait: 'zarif ve dengeli' },
    { id: 'akrep', name: 'Akrep', symbol: '♏', dates: '23 Eki – 21 Kas', element: 'Su', planet: 'Plüton', luckyColor: 'Bordo', luckyNum: 8, trait: 'derin ve stratejik' },
    { id: 'yay', name: 'Yay', symbol: '♐', dates: '22 Kas – 21 Ara', element: 'Ateş', planet: 'Jüpiter', luckyColor: 'Mor', luckyNum: 3, trait: 'özgür ve iyimser' },
    { id: 'oglak', name: 'Oğlak', symbol: '♑', dates: '22 Ara – 19 Oca', element: 'Toprak', planet: 'Satürn', luckyColor: 'Antrasit', luckyNum: 10, trait: 'disiplinli ve hırslı' },
    { id: 'kova', name: 'Kova', symbol: '♒', dates: '20 Oca – 18 Şub', element: 'Hava', planet: 'Uranüs', luckyColor: 'Turkuaz', luckyNum: 11, trait: 'özgün ve vizyoner' },
    { id: 'balik', name: 'Balık', symbol: '♓', dates: '19 Şub – 20 Mar', element: 'Su', planet: 'Neptün', luckyColor: 'Lila', luckyNum: 12, trait: 'hayalperest ve empatik' }
  ];

  const DAILY_GENERAL = [
    'Bugün enerjin yüksek ve dikkat çekici. Uzun süredir aklında dönen bir fikri somutlaştırmak için harika bir zemin var.',
    'Sakin ama keskin bir gözlem gücün devrede. Acele etmeden attığın küçük bir adım günün sonunda büyük fark yaratacak.',
    'İletişim trafiğin hızlanıyor; beklenmedik bir mesaj veya sohbet gününün yönünü keyifli bir tarafa çevirebilir.',
    'Kendine sınır koymak ve önceliklerini netleştirmek sana müthiş bir hafiflik verecek. Her şeye yetişmek zorunda değilsin.',
    'Sezgilerin bugün radar gibi çalışıyor. Mantığının yanında iç sesine de kulak verirsen en doğru kararı yakalarsın.',
    'Küçük bir rutin değişikliği yaratıcılığını ateşleyecek. Yeni bir mekan, yeni bir müzik veya taze bir plan sana çok iyi gelecek.'
  ];

  const DAILY_LOVE = [
    'Duygularını açık ve net ifade etmek aradaki buzları eritiyor; samimiyetin bugün en büyük çekim gücün.',
    'Küçük jestler ve içten bir ilgi karşı tarafta düşündüğünden çok daha derin bir etki bırakacak.',
    'Geçmişe takılmak yerine bugünün enerjisine odaklan; yeni ve taze bir sohbet kalbini ısıtabilir.',
    'Kendi değerini bilerek durduğunda doğru insanlar zaten sana doğal olarak çekiliyor.'
  ];

  const DAILY_WORK = [
    'Okul veya iş tarafında ertelediğin tek bir işi bitirmek günün geri kalanında motivasyonunu ikiye katlayacak.',
    'Detaylara gösterdiğin özen bugün fark edilecek; planlı ilerlemek sana ekstra zaman kazandıracak.',
    'Ekip çalışmasında fikirlerini net söylemekten çekinme; pratik çözümün herkesin işini kolaylaştırabilir.',
    'Kısa bir mola verip büyük resme bakmak tıkandığın bir konuda anında yeni bir yol görmeni sağlayacak.'
  ];

  const WEEKLY_THEMES = [
    'Bu hafta senin için netleşme ve hızlanma haftası. Haftanın ilk yarısında planlarını toparlayıp, perşembe itibarıyla somut sonuçlar almaya başlayacaksın. Hafta sonu ise sosyal enerjin tavan yapıyor.',
    'Bu hafta içsel denge ve stratejik hamleler ön planda. Gereksiz yükleri eleyip gerçekten seni büyüten hedeflere odaklandığında, hafta bitmeden kendinle gurur duyacağın bir eşik aşacaksın.',
    'İletişim, yeni bağlantılar ve sürpriz gelişmeler haftası! Özellikle çarşamba ve cuma günleri beklenmedik bir fırsat veya güzel bir haber moralini yükseltebilir.',
    'Yaratıcılığının ve sezgilerinin parladığı bir haftadasın. Hem kişisel projelerinde hem ilişkilerinde kendi tarzını ortaya koyduğunda etkileyici bir iz bırakacaksın.'
  ];

  // Türkçe Burç Mizahı / Günlük Burç Şakaları
  const ZODIAC_JOKES = [
    { sign: 'Akrep', text: 'Mahalle yanarken Akrep burçları: "Yangını kimin çıkardığını 3 ay önceden biliyordum, şimdi kahvemi aldım sadece izliyorum."' },
    { sign: 'Koç', text: 'Mahalle yanarken Koç burçları: İtfaiyeyi beklemeden hortumu eline alıp "Çekilin ben hallediyorum!" diye olay yerine dalar.' },
    { sign: 'Boğa', text: 'Mahalle yanarken Boğa burçları: "Bir dakika, önce buzdolabındaki sarmaları kurtaralım, aç karnına panik yapamam."' },
    { sign: 'İkizler', text: 'Mahalle yanarken İkizler burçları: Aynı anda 3 farklı WhatsApp grubuna canlı yayın açıp her birine olayı farklı açıdan anlatır.' },
    { sign: 'Yengeç', text: 'Mahalle yanarken Yengeç burçları: "Ya komşunun kedisi korktuysa? Gelin hepiniz bize geçin, sıcak çorba yaptım."' },
    { sign: 'Aslan', text: 'Mahalle yanarken Aslan burçları: Alevlerin ışığı yüzüne en güzel nereden vuruyor diye bakıp havalı bir duruşla röportaj verir.' },
    { sign: 'Başak', text: 'Mahalle yanarken Başak burçları: "Ben size geçen hafta o priz gevşek demiştim, dinlemediniz. Şimdi sıraya girin, tahliyeyi alfabetik yapıyoruz."' },
    { sign: 'Terazi', text: 'Mahalle yanarken Terazi burçları: "Acaba yangına mı üzülsem yoksa itfaiyecilerin üniforması çok şık mı desem, karar veremiyorum."' },
    { sign: 'Yay', text: 'Mahalle yanarken Yay burçları: "Vay be ne aksiyon! Hazır evden çıkmışken bu gece başka şehre mi kaçsak?"' },
    { sign: 'Oğlak', text: 'Mahalle yanarken Oğlak burçları: Sigorta poliçesini PDF olarak açar, zarar tablosunu Excelde hesaplamaya başlar.' },
    { sign: 'Kova', text: 'Mahalle yanarken Kova burçları: "Aslında geleneksel su yerine ultrasonik ses dalgasıyla söndüren bir sistem tasarlasak..."' },
    { sign: 'Balık', text: 'Mahalle yanarken Balık burçları: Kulaklığını takmış, dumanlara bakıp "Hayat ne kadar geçici..." diye kafasında hüzünlü klip çeker.' },
    { sign: 'Akrep', text: 'Akrep burcuna "Sana bir sırrım var" dediğinde: "Anlat bakalım, benim bildiğim versiyonla tutuyor mu kontrol edeyim."' },
    { sign: 'Başak', text: 'Başak burcunun "Hızlıca bir göz atayım" dediği proje 4 saat sonra 12 sayfalık hata raporuyla geri döner.' },
    { sign: 'Terazi', text: 'Terazi burcuyla akşam yemeği seçmek: 45 dakika menü inceleyip "Sen ne istersen onu yiyelim ama o olmasın" cevabını almak.' },
    { sign: 'İkizler', text: 'İkizler burcu bir planı iptal edip 10 dakika sonra "Hadi hazırlan çıkıyoruz!" diye seni kapıda bekleyebilir.' }
  ];

  let selectedSignId = 'akrep';
  let activePeriodTab = 'daily'; // 'daily' | 'weekly'
  let jokePool = [];

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getDayOfYear() {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    return Math.floor((now - start) / (1000 * 60 * 60 * 24));
  }

  function getSignById(id) {
    return SIGNS.find((s) => s.id === id) || SIGNS[0];
  }

  function getReading(signId, period = 'daily') {
    const idx = SIGNS.findIndex((s) => s.id === signId);
    const sign = SIGNS[idx >= 0 ? idx : 0];
    const day = getDayOfYear();
    const week = Math.floor(day / 7);

    if (period === 'weekly') {
      const wIdx = (week + idx * 3) % WEEKLY_THEMES.length;
      const loveIdx = (week + idx) % DAILY_LOVE.length;
      const workIdx = (week + idx * 2) % DAILY_WORK.length;
      return {
        title: `${sign.symbol} ${sign.name} — Haftalık Yorum`,
        general: `${sign.trait.charAt(0).toUpperCase() + sign.trait.slice(1)} doğanla bu hafta öne çıkıyorsun. ${WEEKLY_THEMES[wIdx]}`,
        love: DAILY_LOVE[loveIdx],
        work: DAILY_WORK[workIdx],
        meta: `Element: ${sign.element} • Yönetici: ${sign.planet} • Şanslı Renk: ${sign.luckyColor}`
      };
    }

    const gIdx = (day + idx * 2) % DAILY_GENERAL.length;
    const lIdx = (day + idx) % DAILY_LOVE.length;
    const wIdx = (day + idx * 3) % DAILY_WORK.length;
    return {
      title: `${sign.symbol} ${sign.name} — Günlük Yorum`,
      general: `${DAILY_GENERAL[gIdx]} (${sign.planet} etkisiyle ${sign.trait} yönün bugün parlıyor.)`,
      love: DAILY_LOVE[lIdx],
      work: DAILY_WORK[wIdx],
      meta: `Element: ${sign.element} • Şanslı Renk: ${sign.luckyColor} • Şanslı Sayı: ${(sign.luckyNum + (day % 5))}`
    };
  }

  function calculateCompatibility(idA, idB) {
    const idxA = SIGNS.findIndex((s) => s.id === idA);
    const idxB = SIGNS.findIndex((s) => s.id === idB);
    const a = SIGNS[idxA >= 0 ? idxA : 0];
    const b = SIGNS[idxB >= 0 ? idxB : 0];

    const dist = Math.min(Math.abs(idxA - idxB), 12 - Math.abs(idxA - idxB));
    const pairElem = new Set([a.element, b.element]);

    let overall = 72;
    let headline = 'Dengeli & Öğretici Uyum';
    let summary = `${a.name} ve ${b.name} farklı pencerelerden bakarak birbirini geliştiren ilginç bir ikili oluşturur.`;

    if (a.id === b.id) {
      overall = 86;
      headline = 'Ayna Etkisi — Aynı Frekans';
      summary = `İki ${a.name} bir araya geldiğinde birbirini tek bakışta anlar; tek risk inatlaşma anlarında ikinizin de geri adım atmaması!`;
    } else if (a.element === b.element) {
      overall = 92;
      headline = `Aynı Element (${a.element}) — Doğal Çekim`;
      summary = `${a.name} ile ${b.name} aynı ${a.element} enerjisini paylaşır. Zahmetsiz bir akış, güçlü anlayış ve yüksek sinerji var.`;
    } else if ((pairElem.has('Ateş') && pairElem.has('Hava')) || (pairElem.has('Toprak') && pairElem.has('Su'))) {
      overall = 88;
      headline = 'Birbirini Besleyen Elementler';
      summary = `${a.element} ve ${b.element} uyumu şahane! ${a.name} ile ${b.name} birbirinin eksiklerini zarafetle tamamlar.`;
    } else if (dist === 6) {
      overall = 84;
      headline = 'Zıt Burçların Mıknatıs Çekimi';
      summary = `Astrolojide zıt kutuplar birbirini çeker! ${a.name} ve ${b.name} arasında yüksek tutku ve yoğun bir elektrik var.`;
    } else if (dist === 3) {
      overall = 64;
      headline = 'Kıvılcımlı & Heyecanlı Açı';
      summary = `${a.name} ve ${b.name} arasında tempo farkı olabilir; ama iletişim açık tutulursa çok güçlü ve dinamik bir bağa dönüşür.`;
    } else {
      overall = 74;
      headline = 'Sürprizli & Merak Uyandıran İkili';
      summary = `${a.name} (${a.element}) ve ${b.name} (${b.element}) birbirine farklı dünyaların kapısını açar; sabırla çok keyifli bir denge kurulur.`;
    }

    const love = Math.min(99, Math.max(52, overall + ((idxA + idxB) % 7) - 2));
    const friend = Math.min(99, Math.max(55, overall + ((idxA * 2 + idxB) % 9) - 3));
    const comm = Math.min(99, Math.max(50, overall + (a.element === 'Hava' || b.element === 'Hava' ? 6 : -2)));

    return { a, b, overall, love, friend, comm, headline, summary };
  }

  function getNextJoke(preferSignName = '') {
    if (!jokePool.length) {
      jokePool = [...ZODIAC_JOKES].sort(() => Math.random() - 0.5);
    }
    if (preferSignName) {
      const matchIdx = jokePool.findIndex((j) => j.sign === preferSignName);
      if (matchIdx !== -1) {
        return jokePool.splice(matchIdx, 1)[0];
      }
    }
    return jokePool.pop();
  }

  function renderMoonBanner() {
    const moonEl = document.getElementById('astronomy-moon');
    if (!moonEl) return;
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
          <strong>☾ Gökyüzü Notu: ${phaseName}</strong>
          <small class="panel-sub"> • Aydınlanma %${illum} • ${new Date().toLocaleDateString('tr-TR')}</small>
        </div>
        <span class="tag">Canlı Evre</span>
      </div>
    `;
  }

  function renderSignPicker() {
    const grid = document.getElementById('zodiac-grid');
    if (!grid) return;
    grid.innerHTML = SIGNS.map(
      (s) => `
      <button type="button" class="zodiac-btn ${s.id === selectedSignId ? 'active' : ''}" data-sign-id="${s.id}">
        <span class="zodiac-sym">${s.symbol}</span>
        <strong>${s.name}</strong>
        <small>${s.dates}</small>
      </button>`
    ).join('');
  }

  function renderReading() {
    const box = document.getElementById('horoscope-reading');
    if (!box) return;
    const r = getReading(selectedSignId, activePeriodTab);

    document.querySelectorAll('[data-horoscope-tab]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.horoscopeTab === activePeriodTab);
    });

    box.innerHTML = `
      <div class="item-row" style="flex-wrap:wrap; gap:8px;">
        <h3>${escapeHtml(r.title)}</h3>
        <div style="display:flex; align-items:center; gap:8px;">
          <button type="button" class="btn-ghost mini-btn" id="btn-listen-horoscope">Dinle</button>
          <span class="tag">${activePeriodTab === 'daily' ? 'Günlük' : 'Haftalık'}</span>
        </div>
      </div>
      <p class="panel-sub" style="color:#f4ecff; margin-top:8px; line-height:1.6;">${escapeHtml(r.general)}</p>
      <div class="horoscope-subgrid">
        <div class="stat-box"><small>♥ Aşk & İlişkiler</small><p class="panel-sub" style="color:#eee;">${escapeHtml(r.love)}</p></div>
        <div class="stat-box"><small>✦ Kariyer & Okul</small><p class="panel-sub" style="color:#eee;">${escapeHtml(r.work)}</p></div>
      </div>
      <small class="panel-sub" style="display:block; margin-top:10px; color:#ffe29a;">${escapeHtml(r.meta)}</small>
    `;

    document.getElementById('btn-listen-horoscope')?.addEventListener('click', () => {
      const spoken = `${r.title}. ${r.general} Aşk ve ilişkiler: ${r.love} Kariyer ve okul: ${r.work}`;
      window.SaMiRaVoice?.speak?.(spoken, null, true);
    });
  }

  function renderJoke(preferCurrentSign = false) {
    const box = document.getElementById('zodiac-joke-text');
    const tag = document.getElementById('zodiac-joke-sign');
    if (!box) return;
    const signName = preferCurrentSign ? getSignById(selectedSignId).name : '';
    const joke = getNextJoke(signName);
    if (tag) tag.textContent = joke.sign;
    box.textContent = joke.text;
  }

  function renderCompatibility() {
    const selA = document.getElementById('compat-sign-a');
    const selB = document.getElementById('compat-sign-b');
    const out = document.getElementById('compat-result');
    if (!selA || !selB || !out) return;

    const res = calculateCompatibility(selA.value, selB.value);
    out.classList.remove('hidden');
    out.innerHTML = `
      <div class="item-row">
        <div>
          <strong>${res.a.symbol} ${res.a.name} + ${res.b.symbol} ${res.b.name}</strong>
          <p class="panel-sub" style="color:#ffe29a;">${escapeHtml(res.headline)}</p>
        </div>
        <span class="compat-score">%${res.overall}</span>
      </div>
      <p class="panel-sub" style="color:#f4ecff; margin:10px 0; line-height:1.55;">${escapeHtml(res.summary)}</p>
      <div class="trait-bars">
        <div class="trait-row">
          <div class="item-row"><small>Aşk Uyumu</small><small>%${res.love}</small></div>
          <div class="progress-bar-track small-track"><div class="progress-bar-fill" style="width:${res.love}%"></div></div>
        </div>
        <div class="trait-row">
          <div class="item-row"><small>Arkadaşlık</small><small>%${res.friend}</small></div>
          <div class="progress-bar-track small-track"><div class="progress-bar-fill" style="width:${res.friend}%"></div></div>
        </div>
        <div class="trait-row">
          <div class="item-row"><small>İletişim</small><small>%${res.comm}</small></div>
          <div class="progress-bar-track small-track"><div class="progress-bar-fill" style="width:${res.comm}%"></div></div>
        </div>
      </div>
    `;
  }

  function init() {
    const savedSign = window.SaMiRaStore?.getState?.()?.profile?.zodiacSign;
    if (savedSign && SIGNS.some((s) => s.id === savedSign)) {
      selectedSignId = savedSign;
    }

    const selA = document.getElementById('compat-sign-a');
    const selB = document.getElementById('compat-sign-b');
    if (selA && selB) {
      const opts = SIGNS.map((s) => `<option value="${s.id}">${s.symbol} ${s.name}</option>`).join('');
      selA.innerHTML = opts;
      selB.innerHTML = opts;
      selA.value = selectedSignId;
      selB.value = selectedSignId === 'akrep' ? 'balik' : 'akrep';
    }

    document.getElementById('zodiac-grid')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-sign-id]');
      if (!btn) return;
      selectedSignId = btn.dataset.signId;
      window.SaMiRaStore?.updateProfile?.({ zodiacSign: selectedSignId });
      if (selA) selA.value = selectedSignId;
      renderSignPicker();
      renderReading();
      renderJoke(true);
    });

    document.querySelectorAll('[data-horoscope-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activePeriodTab = btn.dataset.horoscopeTab;
        renderReading();
      });
    });

    document.getElementById('btn-calc-compat')?.addEventListener('click', renderCompatibility);
    document.getElementById('btn-next-joke')?.addEventListener('click', () => renderJoke(false));

    renderMoonBanner();
    renderSignPicker();
    renderReading();
    renderJoke(true);
    renderCompatibility();
  }

  window.SaMiRaHoroscope = {
    init,
    getReading,
    calculateCompatibility,
    getNextJoke,
    SIGNS_COUNT: SIGNS.length,
    JOKES_COUNT: ZODIAC_JOKES.length
  };
})();
