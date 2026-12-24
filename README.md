# SaMiRa: Kişisel AI Asistanım (`v1.3`)

> **Canlı Web Önizleme (GitHub Pages):** https://254212004-create.github.io/SaMiRa/  
> *(Not: GitHub Pages statik barındırma olduğu için 13 modülün tamamı ve yerel komutlar çalışır; Gemini AI sohbeti ve EmelNeural kadın sesi için yerel `server.js` kurulumu gerekir.)*

**Amasya Üniversitesi — Teknik Bilimler MYO — Bilgisayar Programcılığı (BLG206 Bitirme Projesi-I)** kapsamında modüler mimariyle geliştirilen, sesle kontrol edilebilen kişisel dijital asistan ve PWA web uygulaması.

## Mimari & Güvenlik
- **BFF (Backend-for-Frontend) Proxy (`server.js`):** API anahtarı yalnızca sunucudaki `.env` dosyasında tutulur; tarayıcıya asla gönderilmez.
- **Derinlemesine Savunma:** `decodeURIComponent` + `path.relative` path traversal koruması, hassas dosya/dizin engeli (`.env`, `server.js`, `node_modules/`, `tts/`), `CSP`, `X-Frame-Options: DENY`, `nosniff`, istemci tarafı `escapeHtml()` XSS temizliği ve JSON yedek doğrulaması.
- **3 Katmanlı Akıllı Akış:** Deterministik Türkçe komutlar (`js/commands.js`, 0 token) → İstemci/Sunucu önbellekleri → Google Gemini (`gemini-3.5-flash-lite`) Function Calling (8 araç) veya opsiyonel yerel Ollama.
- **Hibrit Ücretsiz Kadın Sesi:** Öncelik `tr-TR-EmelNeural` (`msedge-tts`), internet kesilirse otomatik yerel çevrimdışı `Piper` (`ilkiz.onnx`) yedeği.

## 13 Modül
1. **Ana Sayfa (`js/orb.js`):** Siyah zemin üzerinde ses duyarlı kırmızı–mor Canvas `SaMiRa` halkası ve hızlı özet hapları.
2. **Sohbet (`js/agent.js`, `js/app.js`):** Güvenli AI proxy, önbellek, mesaj saatleri, Dinle/Kopyala butonları ve *"Neler Söyleyebilirim?"* rehberi.
3. **Notlarım (`js/notes.js`):** Etiket filtreleri, üste sabitleme (`★`), arama ve tam CRUD.
4. **Hayat Koçum & Ajanda (`js/coach.js`):** Saate duyarlı selamlama, 7 günlük duygu grafiği, saatli ajanda, görevler ve JSON yedekleme/geri yükleme.
5. **Regl Takvimi (`js/period.js`):** Pembemsi temalı döngü fazı halkası, interaktif aylık takvim, semptom etiketleri ve *"bi hafta önce regl oldum"* Türkçe tarih algılama.
6. **Alter Ego Testi (`js/alterego_quiz.js`):** 20 soruluk 4 eksenli ağırlıklı kişilik testi, yüzdelik dağılım, ikincil arketip, 5 aşamalı yol haritası ve `Baştan Başla`.
7. **3D Tarot (`js/tarot.js`):** 22 Büyük Arkana (9.240 kombinasyon), 4 durumlu FSM, Fisher-Yates tekrarsız karıştırma, 3D kart seçimi ve element sentezi.
8. **Burçlar & Gökyüzü (`js/horoscope.js`):** 12 burç günlük/haftalık yorum, 144 kombinasyonlu uyum matrisi, Türkçe burç şakaları ve sesli okuma.
9. **Oyunlar (`js/games.js`):** 6 ayrı alt sayfa — Sayı Tahmin, Kozmik Hafıza, 10 soruluk Mini Quiz, Refleks (`ms`), 5 harfli Türkçe Kelime Avı ve Taş–Kağıt–Makas.
10. **Zaman Kapsülü (`js/capsule.js`):** Geleceğe tarih kilitli mektuplar ve kilit açılma bildirimi.
11. **Rüya Günlüğü (`js/dreams.js`):** 14 Türkçe rüya sembolü analizi ve sembol frekans takibi.
12. **Karar Çarkı (`js/wheel.js`):** HTML5 Canvas neon çarkı ve sürtünmeli yavaşlama fiziği.
13. **Vizyon Panosu (`js/vision.js`):** Temalı olumlama kartları ve sesli okuma.

## Kurulum & Çalıştırma
```bash
# 1. Bağımlılığı kur (yalnızca 1 paket: msedge-tts)
npm install

# 2. Ortam değişkenlerini hazırla
copy .env.example .env
# .env içine kendi GEMINI_API_KEY değerini yaz (veya Ollama için OLLAMA_MODEL tanımla)

# 3. Sunucuyu başlat
node server.js --open
```
Windows üzerinde doğrudan şu kısayolları da kullanabilirsin:
- **[SaMiRa-Baslat.bat](SaMiRa-Baslat.bat)** — Tarayıcıda aç (`http://localhost:3000`)
- **[SaMiRa-PC-Uygulama.bat](SaMiRa-PC-Uygulama.bat)** — Masaüstü uygulama penceresinde aç
- **[SaMiRa-Mobil-Baslat.bat](SaMiRa-Mobil-Baslat.bat)** — Aynı Wi-Fi üzerinden telefon erişimi (`--lan`)

> **Güvenlik Notu:** `.env`, `node_modules/` ve `tts/` klasörleri `.gitignore` ile sürüm kontrolünden hariç tutulmuştur. API anahtarınızı asla repoya göndermeyin.
