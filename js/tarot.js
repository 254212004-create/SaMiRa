/**
 * SaMiRa 22 Kartlı Büyük Arkana 3D İnteraktif Tarot Modülü (js/tarot.js)
 *
 * Programlama & Algoritma Kavramları:
 * 1) Finite State Machine (Sonlu Durum Makinesi):
 *    Tarot ekranı 4 net durum arasında geçiş yapar: 'idle' -> 'shuffling' -> 'picking' -> 'revealed'.
 *    Bu sayede kullanıcı karıştırma sırasında yanlışlıkla kart seçemez (yarış durumu / race condition önlenir).
 * 2) Fisher-Yates Karıştırma + Tekrarsız Deste Havuzu:
 *    22 Büyük Arkana kartıyla 22 x 21 x 20 = 9.240 farklı sıralı 3'lü kombinasyon oluşur.
 *    Deste bitene kadar aynı kart tekrar çıkmaz.
 * 3) Pozisyon Duyarlı & Element Sentez Motoru:
 *    Her kartın Geçmiş, Şimdi ve Gelecek için ayrı metni vardır; ayrıca 3 kartın element dengesine göre
 *    dinamik bir birleşik kehanet üretilir.
 */
(function () {
  const DECK = [
    {
      id: 'fool', numeral: '0', name: 'Deli — Yeni Ufuk', symbol: '★', element: 'Hava', tone: 'light',
      grad: 'linear-gradient(145deg, #ff0844, #6a11cb, #00d2ff)', glow: '#00d2ff',
      past: 'Yakın geçmişte bilmediğin bir sulara cesurca adım attın; bu saf merak bugün seni taşıyan kıvılcım oldu.',
      present: 'Şu an önünde tertemiz, yazılmamış bir sayfa duruyor. Mükemmel anı beklemek yerine hafiflikle başlama zamanı.',
      future: 'Beklemediğin bir kapı aralanacak; spontane ama kalpten gelen bir karar seni taze bir serüvene taşıyacak.'
    },
    {
      id: 'magician', numeral: 'I', name: 'Büyücü — İrade', symbol: '❖', element: 'Hava', tone: 'power',
      grad: 'linear-gradient(145deg, #8e0e00, #ff1e56, #8a2be2)', glow: '#ff1e56',
      past: 'Kendi yeteneklerini fark edip ipleri eline aldığın bir dönem geride kaldı; artık neye kadir olduğunu biliyorsun.',
      present: 'İhtiyacın olan tüm araçlar masanda ve hazır. Zihnindeki fikri gerçeğe dönüştürecek büyü senin odağında.',
      future: 'Ustalıkla attığın bir adım dikkatleri üzerine çekecek; kendi gerçekliğini bizzat sen şekillendireceksin.'
    },
    {
      id: 'priestess', numeral: 'II', name: 'Başrahibe — Gizli Bilgelik', symbol: '◈', element: 'Su', tone: 'mystic',
      grad: 'linear-gradient(145deg, #1b0036, #5f0a87, #a4508b)', glow: '#c77dff',
      past: 'Söylenmeyenleri hissettiğin, sessizce gözlem yapıp içsel olarak olgunlaştığın bir süreçten geçtin.',
      present: 'Cevap dışarıdaki gürültüde değil, sezgilerinin derinliğinde. Acele etme; perde kendiliğinden aralanıyor.',
      future: 'Gizli kalmış bir gerçek veya parlak bir içgörü su yüzüne çıkacak ve sana büyük bir stratejik avantaj verecek.'
    },
    {
      id: 'empress', numeral: 'III', name: 'İmparatoriçe — Bereket', symbol: '❀', element: 'Toprak', tone: 'light',
      grad: 'linear-gradient(145deg, #0f3443, #34e89e, #f6d365)', glow: '#38ef7d',
      past: 'Emekle beslediğin bir fikir, ilişki veya proje kök saldı; sabrının meyveleri yavaş yavaş olgunlaştı.',
      present: 'Yaratıcı enerjin ve çekim gücün zirvede. Kendine zarafetle özen gösterdiğinde etrafındaki her şey canlanıyor.',
      future: 'Bolluk, estetik ve tatmin dolu bir hasat dönemi yaklaşıyor; ürettiklerin hem seni hem çevreni besleyecek.'
    },
    {
      id: 'emperor', numeral: 'IV', name: 'İmparator — Hükümdarlık', symbol: '▲', element: 'Ateş', tone: 'power',
      grad: 'linear-gradient(145deg, #5c0029, #c31432, #ff6a00)', glow: '#ff416c',
      past: 'Kaosu düzene çevirmek için sağlam sınırlar çizdin ve sorumluluk alarak kendi tahtını kurdun.',
      present: 'Şimdi netlik, disiplin ve güçlü duruş zamanı. Kuralları sen belirlediğinde belirsizlik ortadan kalkıyor.',
      future: 'Kalıcı ve sarsılmaz bir başarı inşa edeceksin; otoriten ve kararlılığın sana saygı ve güven getirecek.'
    },
    {
      id: 'hierophant', numeral: 'V', name: 'Aziz — Kadim Rehber', symbol: '☥', element: 'Toprak', tone: 'mystic',
      grad: 'linear-gradient(145deg, #2c1654, #8e54e9, #f7b733)', glow: '#f7b733',
      past: 'Değerli bir eğitim, mentorluk veya köklü bir deneyim sana sağlam bir pusula kazandırdı.',
      present: 'Değerlerinle uyumlu hareket etmek seni güvende tutuyor. Bilgini derinleştirmek için harika bir eşiktesin.',
      future: 'Güvenilir bir rehberlik veya köklü bir kurum/proje sayesinde uzun vadeli ve prestijli bir yol açılacak.'
    },
    {
      id: 'lovers', numeral: 'VI', name: 'Aşıklar — Kalp Uyumu', symbol: '♥', element: 'Hava', tone: 'light',
      grad: 'linear-gradient(145deg, #ff0844, #ff758c, #8a2be2)', glow: '#ff4d8d',
      past: 'Kalbinle mantığın arasında önemli bir yol ayrımından geçtin ve sana iyi geleni seçmeyi öğrendin.',
      present: 'Güçlü bir çekim, uyum ve samimi bir bağ gündeminde. Gerçekten neyi istediğini dürüstçe seçme anındasın.',
      future: 'Ruhuna hitap eden bir ortaklık, aşk veya tutkuyla bağlanacağın bir seçim hayatını renklendirecek.'
    },
    {
      id: 'chariot', numeral: 'VII', name: 'Savaş Arabası — Zafer', symbol: '⚡', element: 'Su', tone: 'power',
      grad: 'linear-gradient(145deg, #141e30, #00b4db, #8a2be2)', glow: '#00d2ff',
      past: 'Zıt duyguları ve engelleri iradenle dizginleyerek hız kazandığın zorlu ama öğretici bir virajı döndün.',
      present: 'Direksiyon tamamen sende. Odaklandığın hedefe doğru durdurulamaz bir ivmeyle ilerliyorsun.',
      future: 'Yakın gelecekte net ve gurur verici bir zafer var; kararlılığın tüm engelleri geride bırakacak.'
    },
    {
      id: 'strength', numeral: 'VIII', name: 'Güç — Zarif Kudret', symbol: '♛', element: 'Ateş', tone: 'power',
      grad: 'linear-gradient(145deg, #b31217, #ff512f, #f9d423)', glow: '#ff9a44',
      past: 'İçindeki fırtınaları zorbalıkla değil, öz şefkat ve sabırla evcilleştirerek gerçek gücünü keşfettin.',
      present: 'Sakin ama sarsılmaz bir cesaret taşıyorsun. En zorlu düğümü bile zarif bir soğukkanlılıkla çözebilirsin.',
      future: 'Özgüvenin öyle doğal bir parlaklığa kavuşacak ki, en çetin sınavlardan bile başın dik çıkacaksın.'
    },
    {
      id: 'hermit', numeral: 'IX', name: 'Ermiş — İçsel Fener', symbol: '✧', element: 'Toprak', tone: 'mystic',
      grad: 'linear-gradient(145deg, #0f172a, #312e81, #a855f7)', glow: '#a78bfa',
      past: 'Kalabalıktan biraz geri çekilip kendi sesini dinlediğin bir arınma süreci sana derin bir farkındalık kattı.',
      present: 'Kendi fenerinle yolunu aydınlatıyorsun. Başkalarının hızına değil, kendi iç ritmine güvenme vaktindesin.',
      future: 'Aradığın o büyük netlik sessiz bir ilham anında gelecek ve sonraki adımlarını kristal gibi berraklaştıracak.'
    },
    {
      id: 'wheel', numeral: 'X', name: 'Kader Çarkı — Dönüm Noktası', symbol: '◎', element: 'Ateş', tone: 'change',
      grad: 'linear-gradient(145deg, #3a0ca3, #f72585, #ffd166)', glow: '#ffd166',
      past: 'Kontrolün dışındaki beklenmedik bir değişim taşları yerinden oynattı ama seni bugünkü noktaya taşıdı.',
      present: 'Çark senin lehine dönüyor! Tesadüf gibi görünen eşzamanlılıklar aslında yeni bir döngünün habercisi.',
      future: 'Şanslı bir kırılma anı kapıda; değişime direnmek yerine rüzgarı arkana alırsan büyük bir sıçrama yapacaksın.'
    },
    {
      id: 'justice', numeral: 'XI', name: 'Adalet — Kozmik Terazi', symbol: '⚖', element: 'Hava', tone: 'power',
      grad: 'linear-gradient(145deg, #1d4350, #a43931, #f7971e)', glow: '#f7971e',
      past: 'Geçmişte gösterdiğin dürüstlük ve verdiğin emekler şimdi terazide hak ettiği karşılığı bulmaya hazırlanıyor.',
      present: 'Net, objektif ve adil bir karar aşamasındasın. Gerçekleri tüm çıplaklığıyla görmek seni özgürleştirecek.',
      future: 'Hak ettiğin denge ve karşılık sana ulaşacak; imzalanacak kararlar uzun vadede senin lehine işleyecek.'
    },
    {
      id: 'hanged', numeral: 'XII', name: 'Asılan Adam — Yeni Bakış', symbol: '⧖', element: 'Su', tone: 'change',
      grad: 'linear-gradient(145deg, #0b132b, #1c2541, #5bc0be)', glow: '#5bc0be',
      past: 'Bir süre askıda kalan veya yavaşlayan bir durum seni zorunlu bir bekleyişe ama derin bir sorgulamaya itti.',
      present: 'Olaylara alışılmış açıdan değil, tam tersi bir perspektiften bakarsan kilitli sandığın kapının açık olduğunu göreceksin.',
      future: 'Bilinçli bir vazgeçiş veya bakış açısı değişikliği seni büyük bir yükten kurtarıp bambaşka bir yol açacak.'
    },
    {
      id: 'death', numeral: 'XIII', name: 'Dönüşüm — Küllerden Doğuş', symbol: '☽', element: 'Su', tone: 'change',
      grad: 'linear-gradient(145deg, #120024, #4a0e4e, #ff1e56)', glow: '#ff2a85',
      past: 'Artık sana hizmet etmeyen eski bir alışkanlık, korku veya dönem kapandı; kabuğunu kırdın.',
      present: 'Derin bir yenilenme eşiğindesin. Eskiyi zarafetle uğurladıkça hayatına taze ve güçlü bir enerji akıyor.',
      future: 'Tıpkı anka kuşu gibi çok daha güçlü, özgür ve yenilenmiş bir benlikle bambaşka bir evreye uyanacaksın.'
    },
    {
      id: 'temperance', numeral: 'XIV', name: 'Denge — Simya', symbol: '∞', element: 'Ateş', tone: 'mystic',
      grad: 'linear-gradient(145deg, #0072ff, #00c6ff, #b14aed)', glow: '#48dbfb',
      past: 'Aşırılıkları törpüleyip farklı yönlerini uyum içinde birleştirmeyi öğrendiğin şifalı bir dönemden çıktın.',
      present: 'Ruhunda ve planlarında altın bir denge kuruyorsun. Sabır ve ölçülülük şu an en güçlü simyan.',
      future: 'Huzurlu, akışkan ve uyumlu bir süreç seni bekliyor; parçalar zahmetsizce yerli yerine oturacak.'
    },
    {
      id: 'devil', numeral: 'XV', name: 'Gölge & Tutku — Zinciri Kır', symbol: '⛧', element: 'Toprak', tone: 'change',
      grad: 'linear-gradient(145deg, #1a000d, #7a0026, #ff1e56)', glow: '#ff1e56',
      past: 'Seni tutsak eden bir takıntı, aşırı kontrol veya çekim gücünün etkisinde kalmış olabilirsin.',
      present: 'Tutkun çok yüksek ama kontrolü elinde tutmalısın. Seni sınırlayan görünmez zincirlerin anahtarı zaten cebinde.',
      future: 'Gölgelerinle yüzleşip özgürleştiğinde, o yoğun tutku yıkıcı değil seni zirveye taşıyan yakıta dönüşecek.'
    },
    {
      id: 'tower', numeral: 'XVI', name: 'Kule — Şimşek Aydınlanması', symbol: '⟁', element: 'Ateş', tone: 'change',
      grad: 'linear-gradient(145deg, #2b0a3d, #ff0844, #ffb199)', glow: '#ff4b5c',
      past: 'Temeli sağlam olmayan bir beklenti veya düzen beklenmedik şekilde sarsıldı ama seni yanılsamadan kurtardı.',
      present: 'Ani bir farkındalık şimşeği eski duvarları yıkıyor. İlk anda sarsıcı gelse de bu yıkım sana ferah bir alan açıyor.',
      future: 'Eski kalıplar geride kaldığında, gerçeğin üzerine çok daha sağlam ve özgür bir gelecek kuracaksın.'
    },
    {
      id: 'star', numeral: 'XVII', name: 'Yıldız — Kozmik Umut', symbol: '✦', element: 'Hava', tone: 'light',
      grad: 'linear-gradient(145deg, #240b36, #6a11cb, #ff6fd8)', glow: '#e0aaff',
      past: 'Zorlu bir gecenin ardından yeniden umut etmeye ve kendi ışığına inanmaya başladığın bir şifa süreci yaşadın.',
      present: 'Gökyüzü seninle hizalanmış durumda. İlhamın açık, kalbin ferah; dileklerin için evrenle uyum içindesin.',
      future: 'Parlak, huzurlu ve ilham dolu bir dönem ufukta; uzun zamandır hayalini kurduğun bir ışık gerçek olacak.'
    },
    {
      id: 'moon', numeral: 'XVIII', name: 'Ay — Rüya & Sezgi', symbol: '☾', element: 'Su', tone: 'mystic',
      grad: 'linear-gradient(145deg, #0f2027, #2c5364, #8a2be2)', glow: '#9d8df1',
      past: 'Sisli belirsizlikler ve yoğun rüyalar arasında yönünü bulmaya çalıştığın duygusal bir dönemden geçtin.',
      present: 'Gecenin ışığında gölgeler olduğundan büyük görünebilir. Korkuyla değil, keskin sezgilerinle hareket et.',
      future: 'Sis dağıldığında bilinçaltının sana fısıldadığı gizli bir yetenek veya derin bir gerçek aydınlığa kavuşacak.'
    },
    {
      id: 'sun', numeral: 'XIX', name: 'Güneş — Altın Parıltı', symbol: '☀', element: 'Ateş', tone: 'light',
      grad: 'linear-gradient(145deg, #ff512f, #f09819, #ffd200)', glow: '#ffd200',
      past: 'Seni gülümseten, özgüvenini tazeleyen ve kalbini ısıtan parlak bir başarı veya anı enerjini yükseltti.',
      present: 'Şu an hayatının en berrak ve canlı ışığındasın. Neşeni ve yeteneğini saklama; sahne senin.',
      future: 'Tartışmasız bir başarı, neşe ve görünürlük geliyor. Gölgeler tamamen çekilecek ve emeklerin parlayacak.'
    },
    {
      id: 'judgement', numeral: 'XX', name: 'Uyanış — Çağrı', symbol: '✺', element: 'Ateş', tone: 'power',
      grad: 'linear-gradient(145deg, #4b1248, #c31432, #00d2ff)', glow: '#f72585',
      past: 'Geçmiş deneyimlerini affedip onlardan çıkardığın derslerle kendini yeniden değerlendirdiğin bir eşik aştın.',
      present: 'İçinden gelen yüksek bir çağrı seni bir üst seviyeye davet ediyor. Artık eski küçük hedefler sana dar geliyor.',
      future: 'Hayatında ses getiren bir sıçrama ve yeniden doğuş yaşanacak; gerçek potansiyelinle bütünleşeceksin.'
    },
    {
      id: 'world', numeral: 'XXI', name: 'Dünya — Kusursuz Bütünlük', symbol: '◉', element: 'Toprak', tone: 'light',
      grad: 'linear-gradient(145deg, #11998e, #38ef7d, #8a2be2)', glow: '#38ef7d',
      past: 'Uzun soluklu bir yolculuğu olgunlukla olgunlaştırdın; artık büyük resmin tüm parçalarını görebiliyorsun.',
      present: 'Tamamlanma ve gurur anındasın. Çabalarının birleşip anlamlı bir bütüne dönüştüğünü hissediyorsun.',
      future: 'Büyük bir döngü zaferle kapanırken, seni çok daha geniş ufuklara ve yeni dünyalara taşıyacak kapı açılacak.'
    }
  ];

  const POSITIONS = [
    { key: 'past', label: '1. Kart • Geçmiş' },
    { key: 'present', label: '2. Kart • Şimdi' },
    { key: 'future', label: '3. Kart • Yakın Gelecek' }
  ];

  const ELEMENT_SYNERGY = {
    Ateş: 'Açılımında Ateş elementi baskın: tutku, cesaret ve hızlı aksiyon dönemindesin. Fikirlerini bekletmeden harekete geçir.',
    Su: 'Açılımında Su elementi baskın: sezgilerin, kalbin ve duygusal derinliğin pusulan olacak. İç sesine güven.',
    Hava: 'Açılımında Hava elementi baskın: zihin berraklığı, güçlü iletişim ve stratejik kararlar seni öne çıkaracak.',
    Toprak: 'Açılımında Toprak elementi baskın: somut başarı, sabır, istikrar ve kalıcı sonuçlar inşa ediyorsun.'
  };

  // Durum makinesi: idle | shuffling | picking | revealed
  let phase = 'idle';
  let remainingDeck = [];
  let lastReadingIds = new Set();
  let tableCards = []; // Masaya yayılan 9 benzersiz kart
  let selectedCards = []; // Kullanıcının seçtiği 3 kart

  function shuffle(array) {
    const copy = [...array];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function pullUniqueTableCards(count = 9) {
    if (remainingDeck.length < count) {
      const fresh = shuffle(DECK);
      const nonRecent = fresh.filter((c) => !lastReadingIds.has(c.id));
      const recent = fresh.filter((c) => lastReadingIds.has(c.id));
      remainingDeck = [...nonRecent, ...recent];
    }
    return remainingDeck.splice(0, count);
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function updateCounter() {
    const counterEl = document.getElementById('tarot-deck-counter');
    if (counterEl) {
      counterEl.textContent = `22 Büyük Arkana • Havuzda kalan: ${remainingDeck.length} kart`;
    }
  }

  function setStatus(text) {
    const statusEl = document.getElementById('tarot-status-text');
    if (statusEl) statusEl.textContent = text;
  }

  function buildSynergyReading(cards) {
    const [c1, c2, c3] = cards;
    const elemCount = {};
    cards.forEach((c) => {
      elemCount[c.element] = (elemCount[c.element] || 0) + 1;
    });
    const topElem = Object.entries(elemCount).sort((a, b) => b[1] - a[1])[0];
    const elementNote =
      topElem[1] >= 2
        ? ELEMENT_SYNERGY[topElem[0]]
        : 'Üç farklı elementin birleşimi nadir bir kozmik denge kuruyor; zihin, kalp ve eylem aynı anda hizalanıyor.';

    let arcNote = '';
    if (c1.tone === 'change' && (c3.tone === 'light' || c3.tone === 'power')) {
      arcNote = 'Geçmişteki dönüşüm ve sarsıntıların ardından ufukta net bir yükseliş ve parıltı görünüyor.';
    } else if (c2.tone === 'mystic' && c3.tone === 'power') {
      arcNote = 'Şu anki derin sezgin, yakın gelecekte kontrolü eline alacağın güçlü bir hamleye dönüşecek.';
    } else if (c3.tone === 'change') {
      arcNote = 'Yaklaşan değişim rüzgarı eski kabukları kırman için geliyor; esnek kalırsan kazanan sen olacaksın.';
    } else {
      arcNote = `${c1.name.split('—')[0].trim()} kökünden doğan yolculuğun, ${c2.name.split('—')[0].trim()} odağıyla güçlenip ${c3.name.split('—')[0].trim()} enerjisinde zirveye ulaşıyor.`;
    }

    return { elementNote, arcNote };
  }

  function renderFanSpread() {
    const fanEl = document.getElementById('tarot-fan-spread');
    if (!fanEl) return;
    fanEl.classList.remove('hidden');

    const total = tableCards.length;
    const mid = (total - 1) / 2;

    fanEl.innerHTML = tableCards
      .map((card, idx) => {
        const offset = idx - mid;
        const angle = offset * 6.5;
        const drop = Math.abs(offset) * Math.abs(offset) * 2.2;
        const picked = selectedCards.some((s) => s.id === card.id);
        return `
        <button type="button"
          class="tarot-pick-card ${phase === 'shuffling' ? 'shuffling' : ''} ${picked ? 'picked' : ''}"
          data-pick-idx="${idx}"
          style="--angle:${angle}deg; --drop:${drop}px; --i:${idx};"
          ${picked || phase !== 'picking' ? 'disabled' : ''}
          aria-label="Tarot kartı ${idx + 1}">
          <span class="pick-star">✦</span>
          <span class="pick-num">${idx + 1}</span>
        </button>`;
      })
      .join('');
  }

  function renderChosenSlots() {
    const stage = document.getElementById('tarot-cards-stage');
    if (!stage) return;

    stage.innerHTML = POSITIONS.map((pos, i) => {
      const card = selectedCards[i];
      if (!card) {
        return `
        <div class="tarot-slot">
          <span class="tarot-pos-label">${pos.label}</span>
          <div class="tarot-placeholder">
            <span>✦</span>
            <small>${i === selectedCards.length && phase === 'picking' ? 'Yukarıdan kartını seç' : 'Bekleniyor'}</small>
          </div>
        </div>`;
      }

      const posText = card[pos.key];
      return `
      <div class="tarot-slot">
        <span class="tarot-pos-label">${pos.label}</span>
        <div class="tarot-card" data-chosen-idx="${i}" style="--card-glow:${card.glow};">
          <div class="tarot-card-inner">
            <div class="tarot-face tarot-back">
              <div class="tarot-back-ornament">
                <span class="tarot-back-star">✦</span>
                <small>Açılıyor...</small>
              </div>
            </div>
            <div class="tarot-face tarot-front" style="background:${card.grad};">
              <div class="tarot-front-top">
                <span>${card.numeral}</span>
                <span>${card.element}</span>
              </div>
              <div class="tarot-symbol">${card.symbol}</div>
              <div class="tarot-front-bottom">
                <h4>${escapeHtml(card.name)}</h4>
                <p>${escapeHtml(posText)}</p>
              </div>
            </div>
          </div>
        </div>
      </div>`;
    }).join('');

    // Yeni eklenen kartı 3D animasyonla çevir
    stage.querySelectorAll('.tarot-card').forEach((el, idx) => {
      const isNewest = idx === selectedCards.length - 1;
      if (!isNewest) {
        el.classList.add('flipped');
      } else {
        setTimeout(() => el.classList.add('flipped'), 90);
      }
      el.addEventListener('click', () => el.classList.toggle('flipped'));
    });
  }

  function renderHistory() {
    const histEl = document.getElementById('tarot-history-list');
    if (!histEl) return;
    const list = window.SaMiRaStore?.getState?.()?.tarotHistory || [];
    if (!list.length) {
      histEl.innerHTML = '<small class="panel-sub">Henüz kayıtlı bir tarot açılımı yok.</small>';
      return;
    }
    histEl.innerHTML = list
      .map(
        (item) => `
        <div class="history-row">
          <div>
            <strong>${escapeHtml(item.cards.join(' • '))}</strong>
            <small class="panel-sub" style="display:block;">${escapeHtml(item.summary)}</small>
          </div>
          <span class="tag">${escapeHtml(item.date)}</span>
        </div>`
      )
      .join('');
  }

  function renderSummary() {
    const summaryEl = document.getElementById('tarot-summary');
    if (!summaryEl || selectedCards.length < 3) return;
    const { elementNote, arcNote } = buildSynergyReading(selectedCards);
    const shortNames = selectedCards.map((c) => c.name.split('—')[0].trim());

    window.SaMiRaStore?.addTarotHistory?.({
      cards: shortNames,
      summary: arcNote
    });

    summaryEl.classList.remove('hidden');
    summaryEl.innerHTML = `
      <h4>✦ 3 Kartlık Kozmik Sentez (${shortNames.map(escapeHtml).join(' • ')})</h4>
      <p class="panel-sub" style="color:#f5ebff; margin-top:8px; line-height:1.65;">${escapeHtml(arcNote)}</p>
      <p class="panel-sub" style="color:#ffe29a; margin-top:6px; line-height:1.55;">${escapeHtml(elementNote)}</p>
    `;
    renderHistory();
  }

  function startShuffleAndPick() {
    if (phase === 'shuffling') return;
    window.SaMiRaVoice?.playChime?.(520, 0.14);

    selectedCards = [];
    document.getElementById('tarot-summary')?.classList.add('hidden');
    tableCards = pullUniqueTableCards(9);
    updateCounter();

    phase = 'shuffling';
    setStatus('22 Büyük Arkana karılıyor... Niyetine odaklan.');
    renderFanSpread();
    renderChosenSlots();

    setTimeout(() => {
      phase = 'picking';
      setStatus('Kartlar hazır! Sezgilerinle 3 kart seç (1/3 — Geçmiş).');
      renderFanSpread();
      renderChosenSlots();
    }, 950);
  }

  function handleCardPick(idx) {
    if (phase !== 'picking') return;
    const card = tableCards[idx];
    if (!card || selectedCards.some((c) => c.id === card.id)) return;

    window.SaMiRaVoice?.playChime?.(620 + selectedCards.length * 90, 0.09);
    selectedCards.push(card);

    if (selectedCards.length < 3) {
      const nextLabels = ['', '2/3 — Şimdi', '3/3 — Yakın Gelecek'];
      setStatus(`Harika! Şimdi sıradaki kartını seç (${nextLabels[selectedCards.length]}).`);
      renderFanSpread();
      renderChosenSlots();
    } else {
      phase = 'revealed';
      lastReadingIds = new Set(selectedCards.map((c) => c.id));
      // Seçilmeyen 6 kartı tekrar desteye geri iade et ki havuz gereksiz yere tükenmesin
      const unpicked = tableCards.filter((c) => !lastReadingIds.has(c.id));
      remainingDeck.push(...shuffle(unpicked));
      updateCounter();

      setStatus('3 kartın açıldı! Kartlara dokunarak ön/arka yüzü inceleyebilirsin.');
      document.getElementById('tarot-fan-spread')?.classList.add('hidden');
      renderChosenSlots();
      renderSummary();
    }
  }

  function init() {
    updateCounter();
    renderHistory();
    document.getElementById('btn-draw-tarot')?.addEventListener('click', startShuffleAndPick);
    document.getElementById('tarot-fan-spread')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-pick-idx]');
      if (!btn || btn.disabled) return;
      handleCardPick(Number(btn.dataset.pickIdx));
    });
  }

  window.SaMiRaTarot = {
    init,
    startShuffleAndPick,
    pullUniqueTableCards,
    buildSynergyReading,
    DECK_SIZE: DECK.length
  };
})();
