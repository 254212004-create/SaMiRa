/**
 * Dinamik SaMiRa Halkası (SaMiRa Orb)
 * Kırmızı-mor gradyan halkayı Canvas üzerinde duruma ve anlık ses seviyesine göre çizer.
 */
(function () {
  const canvas = document.getElementById('orb-canvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  const orbStage = document.getElementById('home-orb-trigger');
  const miniOrb = document.getElementById('chat-mini-orb');
  const stateText = document.getElementById('orb-state-text');

  let currentState = 'idle'; // idle | listening | thinking | speaking
  let accentPrimary = '#ff1e56';
  let accentSecondary = '#8a2be2';
  let audioLevel = 0; // 0..1 arası anlık ses genliği
  let tick = 0;

  const STATE_LABELS = {
    idle: 'Hazır',
    listening: 'Dinliyorum...',
    thinking: 'Düşünüyor...',
    speaking: 'Konuşuyor...'
  };

  function setState(nextState) {
    currentState = STATE_LABELS[nextState] ? nextState : 'idle';
    if (currentState === 'idle') audioLevel = 0;
    if (stateText) stateText.textContent = STATE_LABELS[currentState];
    if (orbStage) {
      orbStage.classList.remove('listening', 'thinking', 'speaking');
      if (currentState !== 'idle') orbStage.classList.add(currentState);
    }
    if (miniOrb) {
      miniOrb.classList.toggle('active', currentState !== 'idle');
    }
  }

  function setAudioLevel(level) {
    const clamped = Math.max(0, Math.min(1, Number(level) || 0));
    audioLevel = audioLevel * 0.65 + clamped * 0.35;
  }

  function setAccentColor(primary) {
    accentPrimary = primary || '#ff1e56';
    document.documentElement.style.setProperty('--accent-red', accentPrimary);
  }

  function drawOrb() {
    if (!ctx || !canvas) return;
    const w = canvas.width;
    const h = canvas.height;
    const cx = w / 2;
    const cy = h / 2;
    ctx.clearRect(0, 0, w, h);

    const speedMap = { idle: 0.02, listening: 0.08, thinking: 0.11, speaking: 0.09 };
    const ampMap = { idle: 4, listening: 14, thinking: 10, speaking: 18 };
    tick += speedMap[currentState] || 0.02;
    const baseAmp = ampMap[currentState] || 4;
    const amp = baseAmp + audioLevel * 22;

    const baseRadius = 152 + audioLevel * 8;
    const points = 90;

    ctx.save();
    ctx.beginPath();
    for (let i = 0; i <= points; i++) {
      const angle = (i / points) * Math.PI * 2;
      const wave =
        Math.sin(angle * 4 + tick * 2) * (amp * 0.55) +
        Math.cos(angle * 7 - tick * 3) * (amp * 0.45);
      const r = baseRadius + wave;
      const x = cx + Math.cos(angle) * r;
      const y = cy + Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();

    const grad = ctx.createLinearGradient(cx - baseRadius, cy - baseRadius, cx + baseRadius, cy + baseRadius);
    grad.addColorStop(0, accentPrimary);
    grad.addColorStop(1, accentSecondary);

    ctx.strokeStyle = grad;
    ctx.lineWidth = currentState === 'idle' ? 2 : 3.2 + audioLevel * 2;
    ctx.shadowColor = accentPrimary;
    ctx.shadowBlur = (currentState === 'idle' ? 16 : 26) + audioLevel * 18;
    ctx.stroke();
    ctx.restore();

    requestAnimationFrame(drawOrb);
  }

  if (ctx) {
    requestAnimationFrame(drawOrb);
  }

  window.SaMiRaOrb = {
    setState,
    setAudioLevel,
    setAccentColor,
    getState: () => currentState
  };
})();
