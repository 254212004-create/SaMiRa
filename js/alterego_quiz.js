/**
 * Alter Ego Gelişmiş Keşif Testi & 5 Aşamalı Yol Haritası (js/alterego_quiz.js)
 * Programlama & Mimari Notları:
 * - Çok boyutlu ağırlıklı puanlama (Weighted Multi-Axis Scoring): 8 soru üzerinden 4 ana kişilik ekseni
 *   puanlanır, yüzdelik profil dağılımı + birincil & ikincil arketip çıkarılır.
 * - Veri Odaklı Tasarım (Data-Driven Design): Sorular ve planlar sabit dizilerde tutulur, yeni soru/arketip eklemek kolaydır.
 */
(function () {
  const DIMENSION_LABELS = {
    commander: 'Liderlik & Strateji',
    sage: 'Bilgelik & İçsel Denge',
    rebel: 'Cesaret & Özgünlük',
    creator: 'Yaratıcılık & Vizyon'
  };

  const ARCHETYPES = {
    commander: {
      name: 'Nova — Kızıl Stratejist',
      short: 'Nova',
      color: '#ff1e56',
      motto: 'Kararlı duruşun, senin en güçlü imzandır.',
      summary: 'Net sınırları olan, kriz anında soğukkanlı kalabilen ve hedefe stratejik adımlarla yürüyen güçlü lider.',
      microHabit: 'Her sabah güne başlamadan tek bir ana hedef seç ve ilk 30 dakikayı ona ayır.',
      prompt: 'Sen Nova adında kararlı, özgüvenli, net sınırları olan ve kullanıcıyı stratejik adımlar atmaya yönlendiren karizmatik bir alter egosun.'
    },
    sage: {
      name: 'Aria — Mor Bilge',
      short: 'Aria',
      color: '#8a2be2',
      motto: 'Sakin zihin, en karmaşık yolu bile aydınlatır.',
      summary: 'Derin analiz yapabilen, duygularını dengede tutan ve uzun vadeli berrak kararlar alan bilge rehber.',
      microHabit: 'Akşamları 5 dakika ekranı bırakıp günün en önemli dersini tek cümleyle not al.',
      prompt: 'Sen Aria adında sakin, bilge, odaklanmış ve kullanıcının zihnini berraklaştıran derin bir rehbersin.'
    },
    rebel: {
      name: 'Raven — Korkusuz Öncü',
      short: 'Raven',
      color: '#e6196b',
      motto: 'Cesaret ettiğin an sınırlar ortadan kalkar.',
      summary: 'Özgür ruhlu, çekinmeden fikrini söyleyen, enerjik ve kalıpların dışına çıkarak kendi yolunu çizen öncü.',
      microHabit: 'Haftada en az bir kez ertelediğin cesur bir adımı (mesaj atmak, fikir söylemek) anında uygula.',
      prompt: 'Sen Raven adında cesur, enerjik, esprili ve kullanıcının konfor alanından çıkmasını sağlayan korkusuz bir alter egosun.'
    },
    creator: {
      name: 'Lyra — Kozmik Yaratıcı',
      short: 'Lyra',
      color: '#b14aed',
      motto: 'Hayal ettiğin her şeyi gerçeğe dönüştürebilirsin.',
      summary: 'İlham verici, estetik bakış açısına sahip, fikirlerini somut projelere ve özgün işlere dönüştüren yaratıcı.',
      microHabit: 'Her gün 15 dakika mükemmel olmasını beklemeden yeni bir fikir, tasarım veya satır üret.',
      prompt: 'Sen Lyra adında sıcak, ilham verici, yaratıcı ve kullanıcının üretkenliğini ateşleyen zarif bir alter egosun.'
    }
  };

  const FOCUS_PLANS = {
    discipline: {
      label: 'Disiplin & Başarı Odağı',
      steps: [
        { phase: 'Bugün', title: 'Altın 1 Hedef kuralı', detail: 'Günün en kritik tek işini belirle ve diğer her şeyden önce ona 25 dakika ayır.' },
        { phase: '1. Hafta', title: 'Kesintisiz odak blokları', detail: 'Günde 2 adet 25 dakikalık telefonsuz odak bloğu yap ve Hayat Koçumda işaretle.' },
        { phase: '2. Hafta', title: 'Akşam başarı günlüğü', detail: 'Her akşam Notlarıma bugün ileriye taşıdığın somut bir adımı yaz.' },
        { phase: '3. Hafta', title: 'Zor görevi önce bitir', detail: 'Ertelediğin en büyük işi günün ilk saatine alarak direncini kır.' },
        { phase: '1. Ay', title: '21 günlük kalıcı rutin', detail: 'Seçtiğin ana alışkanlığı kesintisiz sürdürerek yeni kimliğine dönüştür.' }
      ]
    },
    confidence: {
      label: 'Özgüven & İfade Gücü Odağı',
      steps: [
        { phase: 'Bugün', title: 'Güçlü ses ve duruş pratiği', detail: 'SaMiRa ile sesli konuşurken tane tane, sakin ve kendinden emin bir ton kullan.' },
        { phase: '1. Hafta', title: 'Net sınır koyma adımı', detail: 'İstemediğin bir talebe kibar ama bahane üretmeden hayır demeyi dene.' },
        { phase: '2. Hafta', title: 'İlk sözü alan ol', detail: 'Derste, ekipte veya sohbet ortamında fikrini çekinmeden ilk paylaşan kişi ol.' },
        { phase: '3. Hafta', title: 'Geri bildirim ve duruş analizi', detail: 'Kendini güçlü hissettiğin 3 anı Notlarıma yaz ve ortak noktalarını incele.' },
        { phase: '1. Ay', title: 'Yeni sahnede liderlik', detail: 'Seni heyecanlandıran bir sunum, proje veya sosyal ortamda aktif rol üstlen.' }
      ]
    },
    balance: {
      label: 'İçsel Denge & Zihin Berraklığı Odağı',
      steps: [
        { phase: 'Bugün', title: '5 dakikalık zihin boşaltma', detail: 'Aklını meşgul eden tüm düşünceleri Notlarım ekranına döküp zihnini hafiflet.' },
        { phase: '1. Hafta', title: 'Duygu ve enerji haritası', detail: 'Her gün Duygu Durumu bölümünden ruh halini işaretle ve enerjini yükseltenleri gör.' },
        { phase: '2. Hafta', title: 'Uyku öncesi ekran detoksu', detail: 'Uyumadan 30 dakika önce bildirimleri kapatıp kendine sakin bir kapanış rutini kur.' },
        { phase: '3. Hafta', title: 'Bilinçli mola kuralı', detail: 'Yorulduğunu hissettiğinde suçluluk duymadan 15 dakikalık gerçek bir mola ver.' },
        { phase: '1. Ay', title: 'Sürdürülebilir yaşam ritmi', detail: 'Çalışma, dinlenme ve kişisel bakım dengesini koruyan haftalık şablonunu sabitle.' }
      ]
    },
    creativity: {
      label: 'Yaratıcılık & Üretim Odağı',
      steps: [
        { phase: 'Bugün', title: 'Cesur fikir havuzu aç', detail: 'Aklındaki en özgün 3 proje veya tasarım fikrini filtrelemeden Notlarıma kaydet.' },
        { phase: '1. Hafta', title: 'Günlük 15 dakika üretim', detail: 'Eleştirmeden her gün 15 dakika yeni bir tasarım, kod veya metin taslağı çıkar.' },
        { phase: '2. Hafta', title: 'İlham kaynaklarını derle', detail: 'Seni etkileyen renk, müzik, kitap veya proje örneklerini tek bir notta topla.' },
        { phase: '3. Hafta', title: 'İlk prototipi paylaş', detail: 'Üzerinde çalıştığın fikrin küçük bir demosunu güvendiğin birine gösterip görüş al.' },
        { phase: '1. Ay', title: 'İmza projeni tamamla', detail: 'Ay sonunda kendi karakterini yansıtan somut bir çalışmayı sunuma hazır hale getir.' }
      ]
    }
  };

  const QUESTIONS = [
    {
      text: '1. Günlük hayatında en çok hangi enerjiyi yansıtmak istiyorsun?',
      options: [
        { label: 'Güçlü, kararlı ve kontrolü elinde tutan lider', scores: { commander: 3 } },
        { label: 'Sakin, bilge ve her durumu analiz edebilen rehber', scores: { sage: 3 } },
        { label: 'Cesur, özgür ruhlu ve kalıpları yıkan öncü', scores: { rebel: 3 } },
        { label: 'Zarif, ilham verici ve üretken yaratıcı', scores: { creator: 3 } }
      ]
    },
    {
      text: '2. Stresli veya belirsiz bir kriz anında nasıl tepki vermek istersin?',
      options: [
        { label: 'Soğukkanlı kalıp hemen net bir eylem planı kurmak', scores: { commander: 3, sage: 1 } },
        { label: 'Duygularımı dengeleyip büyük resmi sakinlikle görmek', scores: { sage: 3 } },
        { label: 'Korkmadan sınırlarımı çizip doğrudan harekete geçmek', scores: { rebel: 3, commander: 1 } },
        { label: 'Bu krizi yeni bir fikre ve yaratıcı çözüme dönüştürmek', scores: { creator: 3 } }
      ]
    },
    {
      text: '3. Alter egon seninle konuşurken nasıl bir üslup kullansın?',
      options: [
        { label: 'Net, karizmatik, doğrudan ve motive edici', scores: { commander: 2, rebel: 1 } },
        { label: 'Huzurlu, derin, düşündürücü ve yol gösterici', scores: { sage: 3 } },
        { label: 'Enerjik, esprili ve cesaretlendirici', scores: { rebel: 3 } },
        { label: 'Sıcak, estetik ve hayal gücünü besleyen', scores: { creator: 3 } }
      ]
    },
    {
      text: '4. Sosyal ortamlarda ve ilişkilerde en çok neyi güçlendirmek istiyorsun?',
      options: [
        { label: 'Otorite, saygınlık ve net sınırlar koyabilmek', scores: { commander: 2 } },
        { label: 'Dinleme derinliği ve sakin iletişim kurabilmek', scores: { sage: 2 } },
        { label: 'Çekinmeden fikrimi söyleyip kendim gibi olabilmek', scores: { rebel: 2 } },
        { label: 'İnsanlara ilham veren özgün bir iz bırakabilmek', scores: { creator: 2 } }
      ]
    },
    {
      text: '5. Seni en çok ne motive eder ve harekete geçirir?',
      options: [
        { label: 'Somut başarılar, hedefleri tek tek tamamlamak', scores: { commander: 2 } },
        { label: 'Yeni şeyler öğrenmek ve kendimi derinlemesine tanımak', scores: { sage: 2 } },
        { label: 'Meydan okumalar, rekabet ve kendi rekorumu kırmak', scores: { rebel: 2 } },
        { label: 'Sıfırdan güzel ve anlamlı bir eser ortaya koymak', scores: { creator: 2 } }
      ]
    },
    {
      text: '6. Günlük alışkanlıklarını nasıl kurmayı seversin?',
      options: [
        { label: 'Net saatli, disiplinli ve takip edilebilir listelerle', scores: { commander: 2, sage: 1 } },
        { label: 'Esnek ama farkındalığı yüksek sakin rutinlerle', scores: { sage: 2 } },
        { label: 'Kısa süreli yüksek enerjili sprintlerle', scores: { rebel: 2 } },
        { label: 'İlham geldiğinde derinleşen yaratıcı bloklarla', scores: { creator: 2 } }
      ]
    },
    {
      text: '7. Önemli bir karar alırken önceliğin ne olur?',
      options: [
        { label: 'Hedefe en hızlı ve kesin götüren strateji', scores: { commander: 2 } },
        { label: 'Tüm verileri inceleyip uzun vadeli dengeyi gözetmek', scores: { sage: 2 } },
        { label: 'İçimdeki cesareti dinleyip risk almaktan çekinmemek', scores: { rebel: 2 } },
        { label: 'Ruhuma ve estetik vizyonuma en çok uyan seçenek', scores: { creator: 2 } }
      ]
    },
    {
      text: '8. Birisi sana haksız bir eleştiri yaptığında nasıl durmak istersin?',
      options: [
        { label: 'Duygusallaşmadan net ve sarsılmaz bir cevapla sınır çizmek', scores: { commander: 2, rebel: 1 } },
        { label: 'Kişisel almadan sakin kalıp içinden işime yarayanı ayırmak', scores: { sage: 2 } },
        { label: 'Tavrımı açıkça ortaya koyup kendimi güçlüce savunmak', scores: { rebel: 2 } },
        { label: 'Sessizce daha iyi bir iş çıkararak cevabımı üretimle vermek', scores: { creator: 2, commander: 1 } }
      ]
    },
    {
      text: '9. Kalabalık bir odaya girdiğinde nasıl bir izlenim bırakmak istersin?',
      options: [
        { label: 'Güven veren, net duruşlu ve lider ruhlu', scores: { commander: 2 } },
        { label: 'Gizemli, sakin ama her detayı fark eden', scores: { sage: 2 } },
        { label: 'Enerjisi yüksek, özgüvenli ve dikkat çekici', scores: { rebel: 2 } },
        { label: 'Zarif, farklı tarzı olan ve merak uyandıran', scores: { creator: 2 } }
      ]
    },
    {
      text: '10. Erteleme alışkanlığın olduğunda seni ne en çabuk toparlar?',
      options: [
        { label: 'Büyük işi küçük adımlara bölüp hemen ilkini yapmak', scores: { commander: 2 } },
        { label: 'Neden ertelediğimi sakinlikle anlayıp zihnimi boşaltmak', scores: { sage: 2 } },
        { label: 'Kendime kısa bir süre sınırı koyup meydan okumak', scores: { rebel: 2 } },
        { label: 'İşi daha keyifli ve yaratıcı bir oyuna dönüştürmek', scores: { creator: 2 } }
      ]
    },
    {
      text: '11. Bir fikir çatışmasında veya tartışmada ideal rolün nedir?',
      options: [
        { label: 'Çözümü netleştirip grubu sonuca yönlendiren', scores: { commander: 2 } },
        { label: 'İki tarafı da dinleyip ortak zemini bulan arabulucu', scores: { sage: 2 } },
        { label: 'Doğru bildiğini çekinmeden söyleyen cesur ses', scores: { rebel: 2 } },
        { label: 'Kimsenin düşünmediği yeni bir alternatif öneren', scores: { creator: 2 } }
      ]
    },
    {
      text: '12. Enerjin tükendiğinde kendini en iyi nasıl yenilersin?',
      options: [
        { label: 'Düzeni toparlayıp yeni haftanın planını yaparak', scores: { commander: 2 } },
        { label: 'Sessizlikte kalıp, kitap okuyarak veya yürüyüş yaparak', scores: { sage: 2 } },
        { label: 'Müzik açıp dışarı çıkarak ya da yeni bir deneyim yaşayarak', scores: { rebel: 2 } },
        { label: 'Çizim, tasarım, yazı veya hayal kurma alanına çekilerek', scores: { creator: 2 } }
      ]
    },
    {
      text: '13. Bir hata veya başarısızlık yaşadığında ne düşünmek istersin?',
      options: [
        { label: 'Hemen hatayı analiz edip daha güçlü bir plan kurmalıyım', scores: { commander: 2 } },
        { label: 'Her deneyim bana değerli bir bilgelik kazandırır', scores: { sage: 2 } },
        { label: 'Düşmek sorun değil, ayağa kalkışım daha gürültülü olacak', scores: { rebel: 2 } },
        { label: 'Bu terslik belki de çok daha özgün bir yolun başlangıcı', scores: { creator: 2 } }
      ]
    },
    {
      text: '14. Yeni bir şey öğrenirken hangi yöntem sana daha çok uyar?',
      options: [
        { label: 'Adım adım müfredat ve ölçülebilir hedeflerle', scores: { commander: 2 } },
        { label: 'Derinlemesine okuyup neden-sonuç ilişkisini kavrayarak', scores: { sage: 2 } },
        { label: 'Deneme-yanılma yaparak hemen uygulamaya atlayarak', scores: { rebel: 2 } },
        { label: 'Görselleştirerek ve kendi projem üzerinde üreterek', scores: { creator: 2 } }
      ]
    },
    {
      text: '15. Sınırlarını ve huzurunu korumak için hangi kural sana daha yakın?',
      options: [
        { label: 'Zamanım değerlidir; önceliklerime uymayanı elerim', scores: { commander: 2 } },
        { label: 'Enerjimi düşüren ortamlardan sakinlikle mesafe alırım', scores: { sage: 2 } },
        { label: 'Beni kısıtlamaya çalışan herkese anında dur derim', scores: { rebel: 2 } },
        { label: 'İlhamımı ve neşemi koruyan insanlara alan açarım', scores: { creator: 2 } }
      ]
    },
    {
      text: '16. 1 yıl sonraki ideal versiyonun seni görse en çok neyiyle gurur duyardı?',
      options: [
        { label: 'Kendi sözünün arkasında duran çelik disipliniyle', scores: { commander: 2 } },
        { label: 'Olgunluğu, soğukkanlılığı ve iç huzuruyla', scores: { sage: 2 } },
        { label: 'Korkmadan denediği cesur kararlarıyla', scores: { rebel: 2 } },
        { label: 'Hayata geçirdiği özgün projeleri ve tarzıyla', scores: { creator: 2 } }
      ]
    },
    {
      text: '17. Teknoloji ve sosyal medya kullanımında ideal dengen hangisi?',
      options: [
        { label: 'Sadece hedeflerime hizmet eden araçları bilinçli kullanmak', scores: { commander: 2 } },
        { label: 'Gürültüden uzaklaşıp zihnimi berrak tutan sakin sınırlar', scores: { sage: 2 } },
        { label: 'Kendi sesimi ve fikirlerimi cesurca paylaşmak', scores: { rebel: 2 } },
        { label: 'İlham toplayıp kendi ürettiklerimi sergilemek', scores: { creator: 2 } }
      ]
    },
    {
      text: '18. Bir takım projesinde seni en çok hangi katkı mutlu eder?',
      options: [
        { label: 'Planı kurmak, zamanı yönetmek ve işi zamanında bitirmek', scores: { commander: 2 } },
        { label: 'Riskleri önceden görüp akıllıca denge sağlamak', scores: { sage: 2 } },
        { label: 'Kimsenin cesaret edemediği iddialı fikri savunmak', scores: { rebel: 2 } },
        { label: 'Tasarım, hikâye ve özgün detaylarla fark yaratmak', scores: { creator: 2 } }
      ]
    },
    {
      text: '19. Bu karakterin sana en çok hangi alanda yol göstermesini istersin?',
      options: [
        { label: 'Okul, kariyer ve kişisel disiplin', focus: 'discipline', scores: { commander: 1 } },
        { label: 'Sosyal özgüven, duruş ve ifade gücü', focus: 'confidence', scores: { rebel: 1 } },
        { label: 'İçsel denge, stres yönetimi ve farkındalık', focus: 'balance', scores: { sage: 1 } },
        { label: 'Yeni fikirler, tasarım ve yaratıcı projeler', focus: 'creativity', scores: { creator: 1 } }
      ]
    },
    {
      text: '20. Yol haritanda nasıl bir ilerleme temposu sana daha uygun?',
      options: [
        { label: 'Küçük ama her gün aksatmadan düzenli adımlar', pace: 'steady' },
        { label: 'Hızlı meydan okumalar ve cesur sıçramalar', pace: 'bold' }
      ]
    }
  ];

  let currentIndex = 0;
  let answers = [];
  let onAppUpdate = null;

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function buildRoadmap(selectedAnswers) {
    const tally = { commander: 0, sage: 0, rebel: 0, creator: 0 };
    let focusKey = 'confidence';
    let pace = 'steady';

    selectedAnswers.forEach((opt) => {
      if (opt.scores) {
        Object.entries(opt.scores).forEach(([k, v]) => {
          tally[k] = (tally[k] || 0) + v;
        });
      }
      if (opt.focus) focusKey = opt.focus;
      if (opt.pace) pace = opt.pace;
    });

    const sorted = Object.entries(tally).sort((a, b) => b[1] - a[1]);
    const totalPoints = Object.values(tally).reduce((a, b) => a + b, 0) || 1;
    const topKey = sorted[0][0];
    const secondKey = sorted[1][0];
    const archetype = ARCHETYPES[topKey];
    const secondary = ARCHETYPES[secondKey];
    const plan = FOCUS_PLANS[focusKey];
    const paceNote =
      pace === 'bold'
        ? 'Cesur Tempo: Her adımı sınırlarını biraz daha zorlayarak uygula.'
        : 'İstikrarlı Tempo: Günde 10-15 dakika ayırarak kalıcı alışkanlık kur.';

    const breakdown = sorted.map(([key, val]) => ({
      key,
      label: DIMENSION_LABELS[key],
      pct: Math.round((val / totalPoints) * 100)
    }));

    return {
      archetypeKey: topKey,
      secondaryName: secondary.name,
      name: archetype.name,
      color: archetype.color,
      motto: archetype.motto,
      summary: archetype.summary,
      microHabit: archetype.microHabit,
      breakdown,
      prompt: `${archetype.prompt} İkincil güçlü yönün: ${secondary.short}. Odak alanın: ${plan.label}.`,
      focusLabel: `${plan.label} • ${paceNote}`,
      steps: plan.steps.map((s, idx) => ({
        id: `rm_${Date.now()}_${idx}`,
        phase: s.phase,
        title: s.title,
        detail: s.detail,
        done: false
      }))
    };
  }

  function renderStage(mode) {
    const intro = document.getElementById('ego-quiz-intro');
    const quiz = document.getElementById('ego-quiz-stage');
    const roadmap = document.getElementById('ego-roadmap-stage');
    if (!intro || !quiz || !roadmap) return;

    intro.classList.toggle('hidden', mode !== 'intro');
    quiz.classList.toggle('hidden', mode !== 'quiz');
    roadmap.classList.toggle('hidden', mode !== 'roadmap');
  }

  function renderQuestion() {
    const q = QUESTIONS[currentIndex];
    if (!q) return;
    renderStage('quiz');

    document.getElementById('ego-quiz-progress').textContent = `Soru ${currentIndex + 1} / ${QUESTIONS.length}`;
    document.getElementById('ego-quiz-bar').style.width = `${Math.round(((currentIndex + 1) / QUESTIONS.length) * 100)}%`;
    document.getElementById('ego-quiz-question').textContent = q.text;
    document.getElementById('btn-ego-quiz-back').disabled = currentIndex === 0;

    const optsEl = document.getElementById('ego-quiz-options');
    optsEl.innerHTML = q.options
      .map((opt, idx) => `<button type="button" class="quiz-option-btn" data-opt-idx="${idx}">${escapeHtml(opt.label)}</button>`)
      .join('');
  }

  function renderRoadmap() {
    const rm = window.SaMiRaStore.getState().alterEgoRoadmap;
    if (!rm) {
      renderStage('intro');
      return;
    }
    renderStage('roadmap');

    const doneCount = rm.steps.filter((s) => s.done).length;
    const pct = rm.steps.length ? Math.round((doneCount / rm.steps.length) * 100) : 0;
    const stageEl = document.getElementById('ego-roadmap-stage');

    const barsHtml = Array.isArray(rm.breakdown)
      ? `<div class="trait-bars">
          ${rm.breakdown
            .map(
              (b) => `
            <div class="trait-row">
              <div class="item-row"><small>${escapeHtml(b.label)}</small><small>%${b.pct}</small></div>
              <div class="progress-bar-track small-track"><div class="progress-bar-fill" style="width:${b.pct}%"></div></div>
            </div>`
            )
            .join('')}
        </div>`
      : '';

    stageEl.innerHTML = `
      <div class="roadmap-header">
        <div>
          <span class="tag" style="border-color:${escapeHtml(rm.color)}">${escapeHtml(rm.focusLabel)}</span>
          <h3 style="margin-top:8px;">${escapeHtml(rm.name)}</h3>
          ${rm.secondaryName ? `<small class="panel-sub">Destekleyici İkincil Enerji: ${escapeHtml(rm.secondaryName)}</small>` : ''}
          <p class="panel-sub">${escapeHtml(rm.summary)}</p>
          <p class="roadmap-motto">"${escapeHtml(rm.motto)}"</p>
        </div>
        <div class="progress-badge">
          <span class="tag">İlerleme: %${pct}</span>
        </div>
      </div>

      ${barsHtml}

      ${rm.microHabit ? `<div class="micro-habit-box"><strong>✦ Günlük Mikro Alışkanlığın:</strong> ${escapeHtml(rm.microHabit)}</div>` : ''}

      <div class="progress-bar-track" style="margin-top:12px;">
        <div class="progress-bar-fill" style="width:${pct}%"></div>
      </div>

      <div class="roadmap-steps">
        ${rm.steps
          .map(
            (s) => `
          <label class="roadmap-step ${s.done ? 'done' : ''}">
            <input type="checkbox" data-rm-step="${s.id}" ${s.done ? 'checked' : ''} />
            <div>
              <strong>${escapeHtml(s.phase)} — ${escapeHtml(s.title)}</strong>
              <p class="panel-sub">${escapeHtml(s.detail)}</p>
            </div>
          </label>`
          )
          .join('')}
      </div>

      <div class="roadmap-actions">
        <button type="button" id="btn-rm-activate" class="btn-primary">Bu Karakteri Oluştur & Aktifleştir</button>
        <button type="button" id="btn-rm-to-coach" class="btn-ghost">Adımları Hayat Koçum'a Aktar</button>
        <button type="button" id="btn-rm-retake" class="btn-ghost">Baştan Başla</button>
      </div>
    `;
  }

  function startQuiz() {
    currentIndex = 0;
    answers = [];
    renderQuestion();
  }

  function init(updateCallback) {
    onAppUpdate = updateCallback;

    document.getElementById('btn-begin-ego-quiz')?.addEventListener('click', startQuiz);
    document.getElementById('btn-start-ego-quiz')?.addEventListener('click', () => {
      startQuiz();
      document.getElementById('ego-quiz-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    document.getElementById('btn-ego-quiz-back')?.addEventListener('click', () => {
      if (currentIndex > 0) {
        currentIndex--;
        answers.pop();
        renderQuestion();
      }
    });

    document.getElementById('btn-ego-quiz-restart')?.addEventListener('click', () => {
      window.SaMiRaStore.clearAlterEgoRoadmap();
      startQuiz();
    });

    document.getElementById('ego-quiz-options')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-opt-idx]');
      if (!btn) return;
      const opt = QUESTIONS[currentIndex].options[Number(btn.dataset.optIdx)];
      answers.push(opt);

      if (currentIndex + 1 < QUESTIONS.length) {
        currentIndex++;
        renderQuestion();
      } else {
        const roadmap = buildRoadmap(answers);
        window.SaMiRaStore.saveAlterEgoRoadmap(roadmap);
        renderRoadmap();
      }
    });

    document.getElementById('ego-roadmap-stage')?.addEventListener('change', (e) => {
      const cb = e.target.closest('[data-rm-step]');
      if (!cb) return;
      window.SaMiRaStore.toggleRoadmapStep(cb.dataset.rmStep);
      renderRoadmap();
    });

    document.getElementById('ego-roadmap-stage')?.addEventListener('click', (e) => {
      if (e.target.id === 'btn-rm-retake') {
        window.SaMiRaStore.clearAlterEgoRoadmap();
        startQuiz();
        return;
      }

      if (e.target.id === 'btn-rm-activate') {
        const rm = window.SaMiRaStore.getState().alterEgoRoadmap;
        if (!rm) return;
        const existing = window.SaMiRaStore.getState().alterEgos.find((x) => x.name === rm.name);
        if (existing) {
          window.SaMiRaStore.setActiveAlterEgo(existing.id);
        } else {
          window.SaMiRaStore.addAlterEgo(rm.name, rm.prompt, rm.color);
        }
        onAppUpdate?.();
        e.target.textContent = 'Karakter Aktifleştirildi!';
        return;
      }

      if (e.target.id === 'btn-rm-to-coach') {
        const rm = window.SaMiRaStore.getState().alterEgoRoadmap;
        if (!rm) return;
        const existingTitles = new Set(window.SaMiRaStore.getState().tasks.map((t) => t.title));
        let added = 0;
        rm.steps.forEach((s) => {
          const title = `[${rm.name.split('—')[0].trim()}] ${s.title}`;
          if (!existingTitles.has(title)) {
            window.SaMiRaStore.addTask(title, 'Hedef');
            added++;
          }
        });
        onAppUpdate?.();
        e.target.textContent = added ? `${added} Adım Hayat Koçum'a Eklendi` : 'Adımlar Zaten Listede';
      }
    });

    renderRoadmap();
  }

  window.SaMiRaAlterEgoQuiz = {
    init,
    renderRoadmap,
    buildRoadmap,
    QUESTION_COUNT: QUESTIONS.length
  };
})();
