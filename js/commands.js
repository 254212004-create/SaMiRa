/**
 * SaMiRa Sesli & Yazılı Komut Yönlendiricisi (Modüler, 0 API Maliyeti)
 * - Sayfalar arası sesli gezinme ("Notlarım'ı aç", "Ana sayfaya dön", "Alter Ego aç" vb.)
 * - Not, görev, regl takvimi ve alter ego üzerinde ekleme, düzenleme ve silme komutları
 * - Kapsam dışı güvenlik sınırı (tıbbi/psikolojik/finansal)
 */
(function () {
  const VIEW_ALIASES = [
    { view: 'home', label: 'Ana Sayfa', pattern: /(ana\s*sayfa|başlangıç|giriş\s*ekran)/i },
    { view: 'chat', label: 'Sohbet', pattern: /(sohbet|mesajlaşma|chat)/i },
    { view: 'notes', label: 'Notlarım', pattern: /(notlarım|notlara|notları|not\s*defter)/i },
    { view: 'coach', label: 'Hayat Koçum', pattern: /(hayat\s*koç|görevlerim|görevlere|hedeflerim)/i },
    { view: 'period', label: 'Regl Takvimi', pattern: /(regl\s*takvim|döngü\s*takvim|takvime|takvimi)/i },
    { view: 'alterego', label: 'Alter Ego', pattern: /(alter\s*ego|kişilik\s*test|karakter\s*test|karakterler)/i },
    { view: 'fortune', label: 'Fal Köşesi', pattern: /(fal\s*köşe|fal\s*bak|tarot)/i },
    { view: 'astronomy', label: 'Burçlar & Gökyüzü', pattern: /(astronomi|burç|burçlar|gökyüzü|gezegenler|ay\s*evresi)/i },
    { view: 'games', label: 'Oyunlar', pattern: /(oyunlar|oyuna|oyunu)/i },
    { view: 'capsule', label: 'Zaman Kapsülü', pattern: /(zaman\s*kapsül|geleceğe\s*mektup|kapsül)/i },
    { view: 'dreams', label: 'Rüya Günlüğü', pattern: /(rüya\s*günlüğ|rüyalarım|rüya\s*yorum)/i },
    { view: 'wheel', label: 'Karar Çarkı', pattern: /(karar\s*çark|çarkı|çark)/i },
    { view: 'vision', label: 'Vizyon Panosu', pattern: /(vizyon\s*pano|manifesto|olumlama)/i }
  ];

  // Türkçe karakter uyumlu gezinme fiili kontrolü (\b Türkçe ç/ö/ü/ı ile çalışmaz)
  const NAV_ACTION_PATTERN = /(^|[\s,.'"-])(aç|açar\s*mısın|geç|geçer\s*misin|git|dön|göster|getir|bak)($|[\s,.'"-?!])/i;

  function tryNavigate(text) {
    if (!NAV_ACTION_PATTERN.test(text)) return null;

    if (/(profil|ayarlar|hafıza)/i.test(text) && !/ses\s*ayar/i.test(text)) {
      window.SaMiRaApp?.openProfile?.();
      return { text: 'Profil ve hafıza penceresini açtım.', actionNote: 'Profil açıldı' };
    }

    for (const item of VIEW_ALIASES) {
      if (item.pattern.test(text)) {
        window.SaMiRaApp?.navigate?.(item.view);
        return {
          text: `${item.label} bölümüne geçtim.`,
          actionNote: `${item.label} açıldı`
        };
      }
    }
    return null;
  }

  // Yerel saat dilimine göre YYYY-AA-GG üretir (UTC saat farkı kaymasını önler)
  function toLocalIsoDate(dateObj) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, '0');
    const d = String(dateObj.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function parseTurkishDate(text) {
    const lower = String(text || '').toLowerCase();
    const base = new Date();
    base.setHours(12, 0, 0, 0); // Yaz/kış saati geçişlerinde gün kaymasını engelle

    const isoMatch = lower.match(/\b(\d{4})-(\d{2})-(\d{2})\b/);
    if (isoMatch) return isoMatch[0];

    const trDateMatch = lower.match(/\b(\d{1,2})[./](\d{1,2})[./](\d{4})\b/);
    if (trDateMatch) {
      const dd = trDateMatch[1].padStart(2, '0');
      const mm = trDateMatch[2].padStart(2, '0');
      return `${trDateMatch[3]}-${mm}-${dd}`;
    }

    const numWords = { bir: 1, bi: 1, iki: 2, üç: 3, uc: 3, dört: 4, dort: 4, beş: 5, bes: 5, altı: 6, alti: 6, yedi: 7, sekiz: 8, dokuz: 9, on: 10 };
    const toNum = (token) => (/^\d+$/.test(token) ? Number(token) : numWords[token] || 1);

    const weekMatch = lower.match(/(\d+|bir|bi|iki|üç|uc|dört|dort)\s*hafta\s*önce/);
    if (weekMatch) {
      base.setDate(base.getDate() - toNum(weekMatch[1]) * 7);
      return toLocalIsoDate(base);
    }

    if (/geçen\s*hafta/.test(lower)) {
      base.setDate(base.getDate() - 7);
      return toLocalIsoDate(base);
    }

    const dayMatch = lower.match(/(\d+|bir|bi|iki|üç|uc|dört|dort|beş|bes|altı|alti|yedi|sekiz|dokuz|on)\s*gün\s*önce/);
    if (dayMatch) {
      base.setDate(base.getDate() - toNum(dayMatch[1]));
      return toLocalIsoDate(base);
    }

    if (/evvelsi\s*gün|önceki\s*gün/.test(lower)) {
      base.setDate(base.getDate() - 2);
      return toLocalIsoDate(base);
    }

    if (/\bdün\b/.test(lower)) {
      base.setDate(base.getDate() - 1);
      return toLocalIsoDate(base);
    }

    return toLocalIsoDate(base);
  }

  function formatReadableTr(isoDate) {
    const dt = new Date(`${isoDate}T12:00:00`);
    return dt.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
  }

  window.SaMiRaDateUtil = {
    toLocalIsoDate,
    parseTurkishDate,
    formatReadableTr
  };

  function tryExecute(userMessage) {
    const store = window.SaMiRaStore;
    const state = store.getState();
    const namePrefix = state.profile.name ? `${state.profile.name}, ` : '';
    const raw = String(userMessage || '').trim();
    const lower = raw.toLowerCase();

    if (!raw) return null;

    // 1. Kapsam sınırı (Tıbbi / Psikolojik / Finansal)
    if (/teşhis|ilaç öner|yatırım tavsiyesi|hisse al|terapi uygula/.test(lower)) {
      return {
        text: `${namePrefix}bu konuda tıbbi, psikolojik veya finansal yatırım tavsiyesi veremem; bir uzmana danışman en doğrusu olur.`,
        actionNote: ''
      };
    }

    // 2. Sayfa Gezinme Komutları
    const navResult = tryNavigate(raw);
    if (navResult) return navResult;

    // 3. İsim ve Hafıza
    const nameMatch = raw.match(/(?:adım|ismim|benim adım)\s+([a-zA-ZçğıöşüÇĞİÖŞÜ]+)/i);
    if (nameMatch) {
      const learnedName = nameMatch[1];
      store.updateProfile({ name: learnedName });
      return {
        text: `Tanıştığıma çok memnun oldum ${learnedName}! Artık sana isminle hitap edeceğim.`,
        actionNote: `Hafızaya kaydedildi: ${learnedName}`
      };
    }

    const memMatch = raw.match(/(?:hatırla|unutma)\s*[:\-]?\s*(.+)/i);
    if (memMatch) {
      store.addLearnedMemory(memMatch[1]);
      return { text: `${namePrefix}bunu aklımda tutacağım.`, actionNote: `Hafızaya eklendi` };
    }

    // 4. Not Düzenleme / Silme / Ekleme
    const noteEditMatch = raw.match(/not(?:u|umu)?\s*(?:düzenle|güncelle|değiştir)\s*[:\-]?\s*(.+?)\s*(?:->|olarak|yerine|:)\s*(.+)/i);
    if (noteEditMatch) {
      const updated = store.updateNoteByKeyword(noteEditMatch[1], noteEditMatch[2]);
      if (updated) {
        return { text: `${namePrefix}"${updated.title}" notunu güncelledim.`, actionNote: `Not güncellendi` };
      }
      return { text: `${namePrefix}"${noteEditMatch[1].trim()}" ile eşleşen bir not bulamadım.`, actionNote: '' };
    }

    const noteDelMatch = raw.match(/not(?:u|umu)?\s*(?:sil|kaldır)\s*[:\-]?\s*(.+)/i);
    if (noteDelMatch) {
      const removed = store.deleteNoteByKeyword(noteDelMatch[1]);
      if (removed) {
        return { text: `${namePrefix}"${removed.title}" notunu sildim.`, actionNote: `Not silindi` };
      }
      return { text: `${namePrefix}"${noteDelMatch[1].trim()}" ile eşleşen bir not bulamadım.`, actionNote: '' };
    }

    const noteAddMatch = raw.match(/not\s*(?:ekle|al|kaydet)\s*[:\-]?\s*(.+)/i);
    if (noteAddMatch) {
      const content = noteAddMatch[1].trim();
      const note = store.addNote(
        content.slice(0, 32) + (content.length > 32 ? '...' : ''),
        content,
        'Genel'
      );
      return { text: `${namePrefix}notunu Notlarım bölümüne kaydettim.`, actionNote: `Not eklendi: "${note.title}"` };
    }

    // 5. Görev Düzenleme / Tamamlama / Silme / Ekleme
    const taskEditMatch = raw.match(/(?:görev|hedef)(?:i|imi)?\s*(?:düzenle|güncelle|değiştir)\s*[:\-]?\s*(.+?)\s*(?:->|olarak|yerine|:)\s*(.+)/i);
    if (taskEditMatch) {
      const updated = store.updateTaskByKeyword(taskEditMatch[1], taskEditMatch[2]);
      if (updated) {
        return { text: `${namePrefix}görevi "${updated.title}" olarak güncelledim.`, actionNote: `Görev güncellendi` };
      }
      return { text: `${namePrefix}"${taskEditMatch[1].trim()}" ile eşleşen bir görev bulamadım.`, actionNote: '' };
    }

    const taskDoneMatch = raw.match(/(?:görev|hedef)(?:i|imi)?\s*(?:tamamla|bitir|yapıldı)\s*[:\-]?\s*(.+)/i);
    if (taskDoneMatch) {
      const done = store.completeTaskByKeyword(taskDoneMatch[1]);
      if (done) {
        return { text: `${namePrefix}"${done.title}" görevini tamamlandı olarak işaretledim. Harikasın!`, actionNote: `Görev tamamlandı` };
      }
      return { text: `${namePrefix}"${taskDoneMatch[1].trim()}" ile eşleşen açık bir görev bulamadım.`, actionNote: '' };
    }

    const taskDelMatch = raw.match(/(?:görev|hedef)(?:i|imi)?\s*(?:sil|kaldır)\s*[:\-]?\s*(.+)/i);
    if (taskDelMatch) {
      const removed = store.deleteTaskByKeyword(taskDelMatch[1]);
      if (removed) {
        return { text: `${namePrefix}"${removed.title}" görevini listeden sildim.`, actionNote: `Görev silindi` };
      }
      return { text: `${namePrefix}"${taskDelMatch[1].trim()}" ile eşleşen bir görev bulamadım.`, actionNote: '' };
    }

    const taskAddMatch = raw.match(/(?:görev|hedef|yapılacak)\s*(?:ekle|oluştur)\s*[:\-]?\s*(.+)/i);
    if (taskAddMatch) {
      const task = store.addTask(taskAddMatch[1].trim(), 'Günlük');
      return { text: `${namePrefix}bunu Hayat Koçum listene ekledim.`, actionNote: `Görev eklendi: "${task.title}"` };
    }

    // 6. Regl Takvimi Komutları
    if (/son regl kaydını sil|regl kaydını sil/.test(lower)) {
      const removed = store.deleteLatestPeriod();
      return removed
        ? { text: `${namePrefix}${removed.startDate} tarihli regl kaydını sildim.`, actionNote: 'Kayıt silindi' }
        : { text: `${namePrefix}silinecek bir regl kaydı bulunmuyor.`, actionNote: '' };
    }

    if (/regl oldum|döngüm başladı|regl kaydet|regl olmuş|regl başladım/.test(lower)) {
      const targetDate = parseTurkishDate(raw);
      const readable = formatReadableTr(targetDate);
      store.addPeriod(targetDate, 28, '');
      return {
        text: `${namePrefix}${readable} tarihini Regl Takvimine kaydettim. Kendine iyi bak.`,
        actionNote: `Regl kaydı: ${targetDate}`
      };
    }

    if (/(?:regl|döngü).*(?:ne zaman|tahmin|kalan|kaç gün)|^(?:regl|döngü)$/.test(lower)) {
      const pred = store.getPeriodPrediction();
      if (!pred) {
        return { text: `${namePrefix}henüz Regl Takviminde bir kayıt yok. İstersen tarihini söyleyerek kaydedebilirsin.`, actionNote: '' };
      }
      return {
        text: `${namePrefix}son kaydına göre tahmini sonraki döngü tarihin ${formatReadableTr(pred.nextDate)}. Yaklaşık ${pred.daysRemaining} gün var.`,
        actionNote: ''
      };
    }

    // 7. Alter Ego Değiştirme
    const egoSwitchMatch = raw.match(/(?:karakter|kişilik|alter ego)\s*(?:değiştir|seç|geç)\s*[:\-]?\s*(.+)/i);
    if (egoSwitchMatch) {
      const ego = store.setActiveAlterEgoByName(egoSwitchMatch[1]);
      if (ego) {
        return { text: `Artık ${ego.name} kişiliğiyle seninleyim.`, actionNote: `Aktif karakter: ${ego.name}` };
      }
      return { text: `${namePrefix}"${egoSwitchMatch[1].trim()}" adında bir karakter bulamadım.`, actionNote: '' };
    }

    // 8. Günlük Özet
    if (/^(?:günlük özet|özet|görevlerim|notlarım|bugünkü özetimi.*)$/.test(lower)) {
      const openTasks = state.tasks.filter((t) => !t.done);
      const pred = store.getPeriodPrediction();
      const lines = [
        `${namePrefix}günlük özetin hazır:`,
        `• Açık görev sayısı: ${openTasks.length}${openTasks.length ? ` (İlk sıradaki: "${openTasks[0].title}")` : ''}`,
        `• Kayıtlı not sayısı: ${state.notes.length}`,
        pred ? `• Sonraki döngü tahmini: ${pred.nextDate} (${pred.daysRemaining} gün)` : '• Regl takvimi: Henüz kayıt yok'
      ];
      return { text: lines.join('\n'), actionNote: '' };
    }

    return null;
  }

  window.SaMiRaCommands = {
    tryExecute
  };
})();
