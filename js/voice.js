/**
 * SaMiRa Tek Kadın Sesi Modülü (STT + TTS + Web Audio Canlı Ses Görselleştirici)
 * - SaMiRa için tek ve sabit bir güçlü/karizmatik kadın sesi kullanır.
 * - Öncelik sırası:
 *   1) ElevenLabs (koddan API anahtarı tanımlıysa)
 *   2) OpenAI Shimmer (koddan API anahtarı tanımlıysa)
 *   3) Tarayıcıdaki Türkçe Kadın Sesi (Microsoft Emel / Google Türkçe) — erkek seslerini (Tolga/Ahmet) seçmez.
 */
(function () {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  let recognition = null;
  let isListening = false;
  let currentAudio = null;
  let currentAudioUrl = null;
  let activeUtterance = null;
  let speakDelayTimer = null;
  const playerAudio = new Audio();
  playerAudio.preload = 'auto';

  let audioCtx = null;
  let micStream = null;
  let analyser = null;
  let rafId = null;
  let dataArray = null;

  const MALE_VOICE_PATTERN = /(tolga|ahmet|mehmet|mustafa|david|mark|george|daniel|male)/i;
  const FEMALE_TR_PATTERN = /(emel|seda|filiz|ayla|yelda|google türkçe|female)/i;

  function playChime(freq = 660, duration = 0.09) {
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.25, ctx.currentTime + duration);
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
      setTimeout(() => ctx.close().catch(() => {}), 200);
    } catch {
      // ignore
    }
  }

  function drawVisualizer(level, freqData) {
    const canvas = document.getElementById('voice-visualizer');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const bars = 36;
    const barW = (w - (bars - 1) * 4) / bars;
    const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent-red').trim() || '#ff1e56';

    const grad = ctx.createLinearGradient(0, h, w, 0);
    grad.addColorStop(0, accent);
    grad.addColorStop(1, '#8a2be2');
    ctx.fillStyle = grad;

    for (let i = 0; i < bars; i++) {
      let ratio = 0.08;
      if (freqData && freqData.length) {
        const idx = Math.floor((i / bars) * (freqData.length * 0.6));
        ratio = Math.max(0.08, freqData[idx] / 255);
      } else if (level > 0) {
        ratio = Math.max(0.1, Math.abs(Math.sin(Date.now() * 0.01 + i * 0.45)) * level);
      }
      const barH = Math.max(6, ratio * (h - 16));
      const x = i * (barW + 4);
      const y = (h - barH) / 2;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(x, y, barW, barH, 4);
      else ctx.rect(x, y, barW, barH);
      ctx.fill();
    }
  }

  async function startMicMonitor() {
    if (!navigator.mediaDevices?.getUserMedia) return;
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      audioCtx = new AudioContextClass();
      micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const source = audioCtx.createMediaStreamSource(micStream);
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 128;
      source.connect(analyser);
      dataArray = new Uint8Array(analyser.frequencyBinCount);

      const loop = () => {
        if (!analyser) return;
        analyser.getByteFrequencyData(dataArray);
        let sum = 0;
        for (let i = 0; i < dataArray.length; i++) sum += dataArray[i];
        const level = Math.min(1, sum / (dataArray.length * 140));
        window.SaMiRaOrb?.setAudioLevel(level);
        drawVisualizer(level, dataArray);
        rafId = requestAnimationFrame(loop);
      };
      loop();
    } catch {
      // ignore
    }
  }

  function stopMicMonitor() {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
    analyser = null;
    if (micStream) {
      micStream.getTracks().forEach((t) => t.stop());
      micStream = null;
    }
    if (audioCtx) {
      audioCtx.close().catch(() => {});
      audioCtx = null;
    }
    window.SaMiRaOrb?.setAudioLevel(0);
    drawVisualizer(0, null);
  }

  function getAllVoices() {
    if (!('speechSynthesis' in window)) return [];
    return window.speechSynthesis.getVoices() || [];
  }

  function findTurkishFemaleVoice() {
    const all = getAllVoices();
    const trVoices = all.filter(
      (v) =>
        v.lang.toLowerCase().startsWith('tr') ||
        v.name.toLowerCase().includes('turkish') ||
        v.name.toLowerCase().includes('türkçe')
    );
    const nonMaleTr = trVoices.filter((v) => !MALE_VOICE_PATTERN.test(v.name));
    if (!nonMaleTr.length) return null;

    return (
      nonMaleTr.find((v) => FEMALE_TR_PATTERN.test(v.name)) ||
      nonMaleTr[0]
    );
  }

  function getVoiceDiagnostics() {
    const info = window.SaMiRaAgent?.getModeInfo?.() || { localFemaleTtsReady: false, ttsReady: false, elevenReady: false, serverActive: false };
    const femaleTr = findTurkishFemaleVoice();
    return {
      hasSpeechSynthesis: 'speechSynthesis' in window,
      hasRecognition: Boolean(SpeechRecognition),
      isFileProtocol: window.location?.protocol === 'file:',
      serverActive: Boolean(info.serverActive),
      localFemaleTtsReady: Boolean(info.localFemaleTtsReady),
      cloudFemaleReady: Boolean(info.ttsReady),
      elevenReady: Boolean(info.elevenReady),
      browserFemaleVoice: femaleTr ? femaleTr.name : null
    };
  }

  function speakWithBrowserFemale(text, vs, onDone, onError) {
    if (!('speechSynthesis' in window)) {
      onError?.('Tarayıcı seslendirmeyi desteklemiyor.');
      onDone?.();
      return;
    }

    const femaleVoice = findTurkishFemaleVoice();
    if (!femaleVoice) {
      const isFile = window.location?.protocol === 'file:';
      onError?.(
        isFile
          ? 'Açık kaynak Türkçe kadın sesi (İlkiz) için klasördeki SaMiRa-Baslat.bat dosyasına çift tıklayıp http://localhost:3000 adresini aç.'
          : 'Yerel açık kaynak kadın sesi (İlkiz) henüz aktif değil; sunucuyu yeniden başlatmayı dene.'
      );
      onDone?.();
      return;
    }

    if (speakDelayTimer) clearTimeout(speakDelayTimer);
    const wasActive = window.speechSynthesis.speaking || window.speechSynthesis.pending;
    if (wasActive) window.speechSynthesis.cancel();

    const startUtterance = () => {
      try {
        window.speechSynthesis.resume();
      } catch {
        // ignore
      }

      const utter = new SpeechSynthesisUtterance(text);
      activeUtterance = utter;
      utter.voice = femaleVoice;
      utter.lang = femaleVoice.lang;
      utter.volume = 1.0;
      utter.rate = Number(vs.rate) || 0.92;
      utter.pitch = Number(vs.pitch) || 0.88;

      let speakTimer = null;
      utter.onstart = () => {
        window.SaMiRaOrb?.setState('speaking');
        speakTimer = setInterval(() => {
          const pulse = 0.25 + Math.random() * 0.55;
          window.SaMiRaOrb?.setAudioLevel(pulse);
          drawVisualizer(pulse, null);
        }, 90);
      };

      const cleanup = () => {
        if (speakTimer) clearInterval(speakTimer);
        activeUtterance = null;
        window.SaMiRaOrb?.setState('idle');
        drawVisualizer(0, null);
        onDone?.();
      };

      utter.onend = cleanup;
      utter.onerror = (ev) => {
        if (ev?.error && ev.error !== 'interrupted' && ev.error !== 'canceled') {
          onError?.(`Seslendirme hatası (${ev.error}).`);
        }
        cleanup();
      };

      window.speechSynthesis.speak(utter);
    };

    speakDelayTimer = setTimeout(startUtterance, wasActive ? 80 : 10);
  }

  async function speakWithCloudFemale(text, vs, onDone, onError) {
    const info = window.SaMiRaAgent?.getModeInfo?.() || { serverActive: false, localFemaleTtsReady: false };
    try {
      window.SaMiRaOrb?.setState('thinking');
      if (!info.serverActive || !info.localFemaleTtsReady) {
        throw new Error('Yerel İlkiz ses sunucusu aktif değil.');
      }
      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, speed: vs.rate || 0.92 })
      });

      if (!res.ok) {
        const errBody = await res.text();
        throw new Error(`Ses sunucusu hatası (${res.status}): ${errBody.slice(0, 100)}`);
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      stopSpeaking();
      currentAudioUrl = url;
      currentAudio = playerAudio;
      currentAudio.src = url;
      currentAudio.volume = 1.0;

      let timer = null;
      currentAudio.onplay = () => {
        window.SaMiRaOrb?.setState('speaking');
        timer = setInterval(() => {
          const pulse = 0.3 + Math.random() * 0.6;
          window.SaMiRaOrb?.setAudioLevel(pulse);
          drawVisualizer(pulse, null);
        }, 85);
      };
      const done = () => {
        if (timer) clearInterval(timer);
        if (currentAudioUrl) {
          URL.revokeObjectURL(currentAudioUrl);
          currentAudioUrl = null;
        }
        currentAudio = null;
        window.SaMiRaOrb?.setState('idle');
        drawVisualizer(0, null);
        onDone?.();
      };
      currentAudio.onended = done;
      currentAudio.onerror = (e) => {
        done();
        onError?.(`Ses oynatma hatası oluştu (${e?.type || 'audio'}).`);
      };
      await currentAudio.play();
    } catch (err) {
      window.SaMiRaOrb?.setState('idle');
      if (info.localFemaleTtsReady) {
        onError?.(`İlkiz sesi çalınamadı: ${err.message}`);
        onDone?.();
      } else {
        speakWithBrowserFemale(text, vs, onDone, onError);
      }
    }
  }

  const SILENT_WAV_DATA_URI = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

  function unlockPlayerAudio() {
    try {
      playerAudio.src = SILENT_WAV_DATA_URI;
      playerAudio.volume = 0;
      const p = playerAudio.play();
      if (p && p.catch) p.catch(() => {});
    } catch {
      // ignore
    }
  }

  function stripForSpeech(text) {
    return String(text || '')
      .replace(/[*#`_~]/g, '')
      .replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, '')
      .replace(/\s{2,}/g, ' ')
      .trim();
  }

  function speak(text, onDone, forceSpeak = false, onError = null) {
    const state = window.SaMiRaStore.getState();
    const cleanText = stripForSpeech(text);
    if (!cleanText || (!state.ttsEnabled && !forceSpeak)) {
      onDone?.();
      return;
    }

    const vs = state.voiceSettings || {};
    const info = window.SaMiRaAgent?.getModeInfo?.() || { ttsReady: false };
    if (info.ttsReady) {
      unlockPlayerAudio();
      speakWithCloudFemale(cleanText, vs, onDone, onError);
    } else {
      speakWithBrowserFemale(cleanText, vs, onDone, onError);
    }
  }

  function stopSpeaking() {
    if (speakDelayTimer) clearTimeout(speakDelayTimer);
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    if (currentAudio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
      currentAudio = null;
    }
    if (currentAudioUrl) {
      URL.revokeObjectURL(currentAudioUrl);
      currentAudioUrl = null;
    }
    activeUtterance = null;
    window.SaMiRaOrb?.setState('idle');
    drawVisualizer(0, null);
  }

  let mediaRecorder = null;
  let recorderStream = null;
  let recorderStopTimer = null;
  let recorderSilenceInterval = null;
  let recorderAudioCtx = null;
  let activeNativeCallbacks = null;

  window.__samiraNativeSttResult = (text) => {
    isListening = false;
    window.SaMiRaOrb?.setState('idle');
    const cbs = activeNativeCallbacks;
    activeNativeCallbacks = null;
    cbs?.onStateChange?.(false);
    const cleaned = String(text || '').trim();
    if (cleaned) cbs?.onResult?.(cleaned);
    else cbs?.onError?.('Ses anlaşılamadı, tekrar deneyebilirsin.');
  };

  window.__samiraNativeSttError = (err) => {
    isListening = false;
    window.SaMiRaOrb?.setState('idle');
    const cbs = activeNativeCallbacks;
    activeNativeCallbacks = null;
    cbs?.onStateChange?.(false);
    if (err && err !== 'cancelled') {
      cbs?.onError?.(String(err));
    }
  };

  function cleanupRecorder() {
    if (recorderStopTimer) { clearTimeout(recorderStopTimer); recorderStopTimer = null; }
    if (recorderSilenceInterval) { clearInterval(recorderSilenceInterval); recorderSilenceInterval = null; }
    if (recorderAudioCtx) { try { recorderAudioCtx.close(); } catch {} recorderAudioCtx = null; }
    if (recorderStream) {
      recorderStream.getTracks().forEach((t) => { try { t.stop(); } catch {} });
      recorderStream = null;
    }
    mediaRecorder = null;
    isListening = false;
    window.SaMiRaOrb?.setState('idle');
    drawVisualizer(0, null);
  }

  function blobToBase64(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const res = String(reader.result || '');
        const idx = res.indexOf(',');
        resolve(idx >= 0 ? res.slice(idx + 1) : res);
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  }

  async function startRecorderListening(onResult, onError, onStateChange, onInterim) {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined') {
      onError?.('Bu cihazda mikrofon kaydı desteklenmiyor.');
      return;
    }
    try {
      stopSpeaking();
      playChime(740, 0.08);
      recorderStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const preferred = ['audio/webm;codecs=opus', 'audio/webm', 'audio/ogg;codecs=opus', 'audio/mp4'];
      const mimeType = preferred.find((m) => MediaRecorder.isTypeSupported?.(m)) || '';
      const chunks = [];

      mediaRecorder = mimeType ? new MediaRecorder(recorderStream, { mimeType }) : new MediaRecorder(recorderStream);
      mediaRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) chunks.push(e.data);
      };

      mediaRecorder.onstop = async () => {
        const usedMime = mediaRecorder?.mimeType || mimeType || 'audio/webm';
        cleanupRecorder();
        onStateChange?.(false);

        if (!chunks.length) {
          onError?.('Ses kaydı alınamadı, lütfen tekrar dene.');
          return;
        }
        try {
          window.SaMiRaOrb?.setState('thinking');
          onInterim?.('Sesin çözümleniyor...');
          const blob = new Blob(chunks, { type: usedMime });
          const audioBase64 = await blobToBase64(blob);
          const res = await fetch('/api/stt', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ audioBase64, mimeType: usedMime })
          });
          const data = await res.json().catch(() => ({}));
          window.SaMiRaOrb?.setState('idle');
          if (!res.ok) {
            onError?.(data.error || 'Ses çözümlenemedi.');
            return;
          }
          const transcript = String(data.text || '').trim();
          if (transcript) {
            onResult?.(transcript);
          } else {
            onError?.('Konuşma algılanamadı; mikrofona biraz daha yakın konuşabilirsin.');
          }
        } catch (err) {
          window.SaMiRaOrb?.setState('idle');
          onError?.(`Ses çözümleme hatası: ${err.message}`);
        }
      };

      isListening = true;
      window.SaMiRaOrb?.setState('listening');
      onStateChange?.(true);
      onInterim?.('Dinliyorum... (Bitince durur veya tekrar dokun)');
      mediaRecorder.start();

      // Canlı seviye ölçümü + akıllı sessizlik algılama (konuşma bitince 1.6 sn sonra otomatik durur)
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          recorderAudioCtx = new AudioCtx();
          const analyser = recorderAudioCtx.createAnalyser();
          analyser.fftSize = 256;
          const src = recorderAudioCtx.createMediaStreamSource(recorderStream);
          src.connect(analyser);
          const dataArr = new Uint8Array(analyser.frequencyBinCount);
          let heardSpeech = false;
          let lastLoudAt = Date.now();

          recorderSilenceInterval = setInterval(() => {
            if (!isListening || !mediaRecorder || mediaRecorder.state !== 'recording') return;
            analyser.getByteFrequencyData(dataArr);
            let sum = 0;
            for (let i = 0; i < dataArr.length; i++) sum += dataArr[i];
            const level = Math.min(1, (sum / dataArr.length) / 95);
            window.SaMiRaOrb?.setAudioLevel(level);
            drawVisualizer(level, dataArr);

            if (level > 0.08) {
              heardSpeech = true;
              lastLoudAt = Date.now();
            } else if (heardSpeech && Date.now() - lastLoudAt > 1600) {
              try { mediaRecorder.stop(); } catch {}
            }
          }, 90);
        }
      } catch {}

      recorderStopTimer = setTimeout(() => {
        if (mediaRecorder && mediaRecorder.state === 'recording') {
          try { mediaRecorder.stop(); } catch {}
        }
      }, 12000);
    } catch (err) {
      cleanupRecorder();
      onStateChange?.(false);
      onError?.('Mikrofon erişimi alınamadı. Lütfen Windows mikrofon izinlerini kontrol et.');
    }
  }

  function startListening(onResult, onError, onStateChange, onInterim) {
    // 1) Android APK yerel ses tanıma köprüsü
    if (window.SaMiRaAndroidVoice && typeof window.SaMiRaAndroidVoice.startListening === 'function') {
      stopSpeaking();
      playChime(740, 0.08);
      isListening = true;
      activeNativeCallbacks = { onResult, onError, onStateChange, onInterim };
      window.SaMiRaOrb?.setState('listening');
      onStateChange?.(true);
      onInterim?.('Android ses tanıma dinliyor...');
      window.SaMiRaAndroidVoice.startListening('tr-TR');
      return;
    }

    // Aktif kayıt varsa durdurup çözümle
    if (isListening && mediaRecorder && mediaRecorder.state === 'recording') {
      try { mediaRecorder.stop(); } catch {}
      return;
    }
    if (isListening && recognition) {
      recognition.stop();
      return;
    }

    const isElectron = /Electron/i.test(navigator.userAgent || '');
    const info = window.SaMiRaAgent?.getModeInfo?.() || { serverActive: false };

    // 2) Electron masaüstü uygulamasında doğrudan güvenilir MediaRecorder -> /api/stt kullan
    if (isElectron && info.serverActive) {
      startRecorderListening(onResult, onError, onStateChange, onInterim);
      return;
    }

    if (!SpeechRecognition) {
      if (info.serverActive) {
        startRecorderListening(onResult, onError, onStateChange, onInterim);
      } else {
        onError?.('Tarayıcın ses tanımayı desteklemiyor (Edge veya Chrome kullanabilirsin).');
      }
      return;
    }

    stopSpeaking();
    playChime(740, 0.08);
    recognition = new SpeechRecognition();
    recognition.lang = 'tr-TR';
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      isListening = true;
      window.SaMiRaOrb?.setState('listening');
      startMicMonitor();
      onStateChange?.(true);
    };

    recognition.onresult = (event) => {
      let interim = '';
      let finalText = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const piece = event.results[i][0].transcript;
        if (event.results[i].isFinal) finalText += piece;
        else interim += piece;
      }
      if (interim) onInterim?.(interim);
      if (finalText.trim()) onResult?.(finalText.trim());
    };

    recognition.onerror = (event) => {
      if ((event.error === 'network' || event.error === 'service-not-allowed') && info.serverActive) {
        try { recognition.abort(); } catch {}
        isListening = false;
        stopMicMonitor();
        startRecorderListening(onResult, onError, onStateChange, onInterim);
        return;
      }
      const msg = event.error === 'not-allowed'
        ? 'Mikrofon izni verilmedi. Lütfen tarayıcıdan mikrofon iznini aç (veya http://localhost:3000 üzerinden aç).'
        : `Ses algılama hatası: ${event.error}`;
      onError?.(msg);
    };

    recognition.onend = () => {
      isListening = false;
      stopMicMonitor();
      window.SaMiRaOrb?.setState('idle');
      onStateChange?.(false);
    };

    recognition.start();
  }

  function stopListening() {
    if (isListening && mediaRecorder && mediaRecorder.state === 'recording') {
      try { mediaRecorder.stop(); } catch {}
      return;
    }
    if (isListening && recognition) recognition.stop();
  }

  function testVoice(onStatus, onError) {
    playChime(580, 0.08);
    const name = window.SaMiRaStore.getState().profile.name;
    const sample = name
      ? `Merhaba ${name}... Ben SaMiRa. Kontrol tamamen bende. Bugün senin için ne planlayalım?`
      : 'Merhaba... Ben SaMiRa. Kontrol tamamen bende. Senin için ne yapmamı istersin?';

    onStatus?.('SaMiRa konuşuyor...');
    speak(
      sample,
      () => onStatus?.('Hazır'),
      true,
      (err) => onError?.(err)
    );
  }

  drawVisualizer(0, null);

  window.SaMiRaVoice = {
    speak,
    stopSpeaking,
    startListening,
    stopListening,
    testVoice,
    playChime,
    getVoiceDiagnostics,
    isListening: () => isListening
  };
})();
