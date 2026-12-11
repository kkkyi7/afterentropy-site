// Zero-asset Web Audio API mechanical & Leica-inspired sound synthesizer
// + Global Afterentropy Runtime (Entropy Canvas controller, Scramble Text, Spotlight/Tilt)

export interface EntropyAPI {
  setEntropy: (val: number, userPinned?: boolean) => void;
  getEntropy: () => number;
  setShape: (shape: 'lattice' | 'gantt' | 'ae') => void;
  getShape: () => 'lattice' | 'gantt' | 'ae';
  pulse: (x?: number, y?: number) => void;
}

export interface AudioAPI {
  isEnabled: () => boolean;
  setEnabled: (on: boolean) => void;
  toggle: () => boolean;
  play: (kind: 'tick' | 'shutter' | 'toggle' | 'collapse' | 'key') => void;
}

declare global {
  interface Window {
    __aeAudio?: AudioAPI;
    __aeEntropy?: EntropyAPI;
    __aePalette?: { open: (mode?: 'cmd' | 'cli') => void; close: () => void };
    __aeSetTheme?: (theme: 'light' | 'dark') => void;
    openMediaModal?: (type: string, src: string, title: string) => void;
    __aeScramble?: (el: HTMLElement, finalText?: string) => void;
  }
}

export function initAudioEngine(): AudioAPI {
  if (window.__aeAudio) return window.__aeAudio;

  let ctx: AudioContext | null = null;
  let enabled = localStorage.getItem('ae-sfx') === 'on';
  let lastTick = 0;

  const ensureCtx = () => {
    if (!ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  };

  const makeNoise = (ac: AudioContext, dur: number) => {
    const len = Math.max(1, Math.floor(ac.sampleRate * dur));
    const buf = ac.createBuffer(1, len, ac.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.28));
    }
    const src = ac.createBufferSource();
    src.buffer = buf;
    return src;
  };

  const play = (kind: 'tick' | 'shutter' | 'toggle' | 'collapse' | 'key') => {
    if (!enabled) return;
    const nowMs = performance.now();
    if (kind === 'tick' && nowMs - lastTick < 42) return;
    if (kind === 'tick') lastTick = nowMs;

    const ac = ensureCtx();
    if (!ac) return;
    const t = ac.currentTime;

    if (kind === 'tick') {
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(1650, t);
      osc.frequency.exponentialRampToValueAtTime(520, t + 0.018);
      gain.gain.setValueAtTime(0.035, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.02);
      osc.connect(gain).connect(ac.destination);
      osc.start(t);
      osc.stop(t + 0.022);
    } else if (kind === 'key') {
      const n = makeNoise(ac, 0.016);
      const filt = ac.createBiquadFilter();
      filt.type = 'bandpass';
      filt.frequency.setValueAtTime(2400 + Math.random() * 600, t);
      filt.Q.setValueAtTime(2.5, t);
      const gain = ac.createGain();
      gain.gain.setValueAtTime(0.055, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.018);
      n.connect(filt).connect(gain).connect(ac.destination);
      n.start(t);
    } else if (kind === 'toggle') {
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(340, t);
      osc.frequency.exponentialRampToValueAtTime(760, t + 0.055);
      gain.gain.setValueAtTime(0.06, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.065);
      osc.connect(gain).connect(ac.destination);
      osc.start(t);
      osc.stop(t + 0.07);
    } else if (kind === 'shutter') {
      // Two-stage Leica focal-plane mechanical shutter impression
      [0, 0.042].forEach((offset, idx) => {
        const n = makeNoise(ac, idx === 0 ? 0.028 : 0.04);
        const filt = ac.createBiquadFilter();
        filt.type = 'bandpass';
        filt.frequency.setValueAtTime(idx === 0 ? 3100 : 1900, t + offset);
        filt.Q.setValueAtTime(1.6, t + offset);
        const g = ac.createGain();
        g.gain.setValueAtTime(idx === 0 ? 0.14 : 0.09, t + offset);
        g.gain.exponentialRampToValueAtTime(0.0001, t + offset + 0.042);
        n.connect(filt).connect(g).connect(ac.destination);
        n.start(t + offset);
      });
      const body = ac.createOscillator();
      const bg = ac.createGain();
      body.type = 'sine';
      body.frequency.setValueAtTime(185, t);
      body.frequency.exponentialRampToValueAtTime(68, t + 0.07);
      bg.gain.setValueAtTime(0.08, t);
      bg.gain.exponentialRampToValueAtTime(0.0001, t + 0.08);
      body.connect(bg).connect(ac.destination);
      body.start(t);
      body.stop(t + 0.085);
    } else if (kind === 'collapse') {
      const osc = ac.createOscillator();
      const filt = ac.createBiquadFilter();
      const gain = ac.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(110, t);
      osc.frequency.exponentialRampToValueAtTime(220, t + 0.24);
      filt.type = 'lowpass';
      filt.frequency.setValueAtTime(320, t);
      filt.frequency.exponentialRampToValueAtTime(1800, t + 0.18);
      filt.frequency.exponentialRampToValueAtTime(260, t + 0.34);
      gain.gain.setValueAtTime(0.045, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.36);
      osc.connect(filt).connect(gain).connect(ac.destination);
      osc.start(t);
      osc.stop(t + 0.38);
    }
  };

  const api: AudioAPI = {
    isEnabled: () => enabled,
    setEnabled: (on: boolean) => {
      enabled = on;
      localStorage.setItem('ae-sfx', on ? 'on' : 'off');
      document.dispatchEvent(new CustomEvent('ae:sfx-change', { detail: { enabled } }));
      if (on) play('toggle');
    },
    toggle: () => {
      api.setEnabled(!enabled);
      return enabled;
    },
    play,
  };

  window.__aeAudio = api;
  return api;
}

export function scrambleText(el: HTMLElement, finalText?: string) {
  const target = finalText ?? el.dataset.scrambleText ?? el.textContent ?? '';
  el.dataset.scrambleText = target;
  const glyphs = '01AEΣΔΩ░▒▓/\\[]#*+';
  let frame = 0;
  const totalFrames = 18;
  const prevTimer = Number(el.dataset.scrambleRaf || 0);
  if (prevTimer) cancelAnimationFrame(prevTimer);

  const step = () => {
    frame += 1;
    const progress = frame / totalFrames;
    let out = '';
    for (let i = 0; i < target.length; i++) {
      const ch = target[i];
      if (ch === ' ' || ch === '\n') {
        out += ch;
      } else if (i / target.length < progress) {
        out += ch;
      } else {
        out += glyphs[Math.floor(Math.random() * glyphs.length)];
      }
    }
    el.textContent = out;
    if (frame < totalFrames) {
      el.dataset.scrambleRaf = String(requestAnimationFrame(step));
    } else {
      el.textContent = target;
      delete el.dataset.scrambleRaf;
    }
  };
  el.dataset.scrambleRaf = String(requestAnimationFrame(step));
}

export function initEntropyCanvas(canvas: HTMLCanvasElement): EntropyAPI {
  if (window.__aeEntropy) return window.__aeEntropy;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    const noop: EntropyAPI = {
      setEntropy: () => {},
      getEntropy: () => 58,
      setShape: () => {},
      getShape: () => 'lattice',
      pulse: () => {},
    };
    return noop;
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width = 0;
  let height = 0;
  let dpr = 1;
  let entropy = 58; // 0 = pure order, 100 = high chaos
  let targetEntropy = 58;
  let shape: 'lattice' | 'gantt' | 'ae' = 'lattice';
  let userPinned = false;
  let hidden = document.hidden;

  const pointer = { x: -9999, y: -9999, active: false };
  const shock = { x: 0, y: 0, r: 0, alpha: 0 };

  interface Particle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    tx: number;
    ty: number;
    seed: number;
    size: number;
    tone: 'brass' | 'silver' | 'crimson';
  }

  let particles: Particle[] = [];

  function generateTargets(count: number, w: number, h: number, mode: 'lattice' | 'gantt' | 'ae') {
    const pts: Array<{ x: number; y: number }> = [];
    if (mode === 'lattice') {
      const cols = Math.max(8, Math.round(Math.sqrt(count * (w / Math.max(320, h)))));
      const rows = Math.max(6, Math.ceil(count / cols));
      const padX = Math.min(110, w * 0.1);
      const padY = Math.min(90, h * 0.12);
      const stepX = (w - padX * 2) / Math.max(1, cols - 1);
      const stepY = (h - padY * 2) / Math.max(1, rows - 1);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (pts.length >= count) break;
          const offsetX = r % 2 === 1 ? stepX * 0.25 : 0;
          pts.push({ x: padX + c * stepX + offsetX, y: padY + r * stepY });
        }
      }
    } else if (mode === 'gantt') {
      // Rhythmic APS scheduling bars across 6 machine tracks
      const tracks = 6;
      const top = h * 0.18;
      const spanH = h * 0.64;
      const left = w * 0.1;
      const spanW = w * 0.8;
      const segs = [
        [0.02, 0.22], [0.26, 0.44], [0.5, 0.72], [0.76, 0.96],
        [0.08, 0.3], [0.36, 0.58], [0.64, 0.88],
        [0.04, 0.18], [0.22, 0.5], [0.56, 0.84],
        [0.12, 0.38], [0.44, 0.68], [0.72, 0.94],
        [0.05, 0.28], [0.34, 0.62], [0.68, 0.92],
        [0.14, 0.42], [0.48, 0.78], [0.82, 0.98],
      ];
      for (let i = 0; i < count; i++) {
        const segIdx = i % segs.length;
        const tr = segIdx % tracks;
        const [a, b] = segs[segIdx];
        const t = ((i / segs.length) % 10) / 10;
        const x = left + (a + (b - a) * ((i * 0.6180339) % 1)) * spanW;
        const y = top + (tr / (tracks - 1)) * spanH + (t - 0.5) * 16;
        pts.push({ x, y });
      }
    } else {
      // Geometric AE emblem + concentric precision orbital ring
      const cx = w * 0.5;
      const cy = h * 0.48;
      const R = Math.min(w, h) * 0.29;
      const ringCount = Math.floor(count * 0.48);
      for (let i = 0; i < ringCount; i++) {
        const ang = (i / ringCount) * Math.PI * 2;
        const rMod = i % 3 === 0 ? R * 1.18 : R;
        pts.push({ x: cx + Math.cos(ang) * rMod, y: cy + Math.sin(ang) * rMod });
      }
      // Geometric 'A' and 'E' strokes inside the ring
      const rem = count - ringCount;
      const s = R * 0.62;
      const strokes: Array<[number, number, number, number]> = [
        // A
        [-0.85, 0.55, -0.45, -0.55],
        [-0.45, -0.55, -0.05, 0.55],
        [-0.71, 0.14, -0.19, 0.14],
        // E
        [0.2, -0.55, 0.2, 0.55],
        [0.2, -0.55, 0.82, -0.55],
        [0.2, 0.0, 0.72, 0.0],
        [0.2, 0.55, 0.84, 0.55],
      ];
      for (let i = 0; i < rem; i++) {
        const [x1, y1, x2, y2] = strokes[i % strokes.length];
        const u = ((i * 0.381966) % 1);
        pts.push({
          x: cx + (x1 + (x2 - x1) * u) * s,
          y: cy + (y1 + (y2 - y1) * u) * s,
        });
      }
    }
    return pts;
  }

  function rebuild() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

    const desired = reducedMotion ? 80 : width < 768 ? 130 : 280;
    const targets = generateTargets(desired, width, height, shape);

    if (particles.length !== desired) {
      particles = targets.map((t, idx) => {
        const r = Math.random();
        const tone = r < 0.06 ? 'crimson' : r < 0.55 ? 'brass' : 'silver';
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.9,
          vy: (Math.random() - 0.5) * 0.9,
          tx: t.x,
          ty: t.y,
          seed: idx * 1.37 + Math.random() * 10,
          size: tone === 'crimson' ? 2.1 : 1.15 + Math.random() * 1.25,
          tone,
        };
      });
    } else {
      for (let i = 0; i < particles.length; i++) {
        particles[i].tx = targets[i].x;
        particles[i].ty = targets[i].y;
      }
    }
  }

  function assignTargetsOnly() {
    const targets = generateTargets(particles.length, width, height, shape);
    for (let i = 0; i < particles.length; i++) {
      particles[i].tx = targets[i].x;
      particles[i].ty = targets[i].y;
    }
  }

  rebuild();

  let time = 0;
  function render() {
    if (!hidden) {
      time += 0.012;
      entropy += (targetEntropy - entropy) * 0.08;
      const chaos = entropy / 100; // 0 = order, 1 = chaos
      const order = 1 - chaos;
      const isLight = document.documentElement.dataset.theme === 'light';

      ctx!.clearRect(0, 0, width, height);

      // Shockwave ring
      if (shock.alpha > 0.01) {
        shock.r += 11;
        shock.alpha *= 0.92;
        ctx!.beginPath();
        ctx!.arc(shock.x, shock.y, shock.r, 0, Math.PI * 2);
        ctx!.strokeStyle = isLight
          ? `rgba(159, 109, 33, ${shock.alpha * 0.35})`
          : `rgba(212, 163, 89, ${shock.alpha * 0.4})`;
        ctx!.lineWidth = 1.2;
        ctx!.stroke();
      }

      const springK = 0.012 + order * 0.075;
      const damping = 0.84 - order * 0.08;
      const driftAmp = 0.08 + chaos * 0.52;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!reducedMotion) {
          // Smooth trigonometric curl-like field for organic entropy
          const angle =
            Math.sin(p.y * 0.0045 + time + p.seed * 0.07) * 2.4 +
            Math.cos(p.x * 0.0045 - time * 0.85) * 2.4;

          const fxChaos = Math.cos(angle) * driftAmp;
          const fyChaos = Math.sin(angle) * driftAmp;

          // Spring pull toward ordered target scaled by (1 - chaos)
          const dxT = p.tx - p.x;
          const dyT = p.ty - p.y;
          const pull = Math.pow(order, 1.35) * springK;

          p.vx += fxChaos * (0.25 + chaos * 0.9) + dxT * pull;
          p.vy += fyChaos * (0.25 + chaos * 0.9) + dyT * pull;

          // Cursor interaction: local ordering/repulsion ripple
          if (pointer.active) {
            const dxM = p.x - pointer.x;
            const dyM = p.y - pointer.y;
            const distSq = dxM * dxM + dyM * dyM;
            const rad = 165;
            if (distSq < rad * rad && distSq > 1) {
              const dist = Math.sqrt(distSq);
              const force = (1 - dist / rad) * 1.15;
              // Tangential swirl + gentle push
              p.vx += (dxM / dist) * force * 0.65 - (dyM / dist) * force * 0.35;
              p.vy += (dyM / dist) * force * 0.65 + (dxM / dist) * force * 0.35;
            }
          }

          p.vx *= damping;
          p.vy *= damping;
          p.x += p.vx;
          p.y += p.vy;

          // Wrap edges when high entropy
          if (chaos > 0.35) {
            if (p.x < -20) p.x = width + 20;
            if (p.x > width + 20) p.x = -20;
            if (p.y < -20) p.y = height + 20;
            if (p.y > height + 20) p.y = -20;
          }
        } else {
          p.x = p.tx;
          p.y = p.ty;
        }
      }

      // Draw fine order/proximity filaments (capped O(N) window for guaranteed 60fps)
      const linkDist = order > 0.55 ? 92 : 76;
      const linkDistSq = linkDist * linkDist;
      ctx!.lineWidth = 0.7;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        const maxJ = Math.min(particles.length, i + 28);
        for (let j = i + 1; j < maxJ; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < linkDistSq) {
            const alpha = (1 - Math.sqrt(d2) / linkDist) * (0.09 + order * 0.14);
            ctx!.strokeStyle = isLight
              ? `rgba(159, 109, 33, ${alpha.toFixed(3)})`
              : `rgba(212, 163, 89, ${alpha.toFixed(3)})`;
            ctx!.beginPath();
            ctx!.moveTo(a.x, a.y);
            ctx!.lineTo(b.x, b.y);
            ctx!.stroke();
          }
        }
      }

      // Draw particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const alpha = 0.32 + order * 0.42;
        if (p.tone === 'crimson') {
          ctx!.fillStyle = `rgba(217, 65, 54, ${Math.min(0.85, alpha + 0.15)})`;
        } else if (p.tone === 'brass') {
          ctx!.fillStyle = isLight
            ? `rgba(159, 109, 33, ${alpha})`
            : `rgba(212, 163, 89, ${alpha})`;
        } else {
          ctx!.fillStyle = isLight
            ? `rgba(22, 23, 26, ${alpha * 0.55})`
            : `rgba(236, 234, 228, ${alpha * 0.55})`;
        }
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.size * (0.85 + order * 0.25), 0, Math.PI * 2);
        ctx!.fill();
      }
    }
    requestAnimationFrame(render);
  }

  requestAnimationFrame(render);

  window.addEventListener('resize', rebuild, { passive: true });
  window.addEventListener('pointermove', (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = true;
  }, { passive: true });
  window.addEventListener('pointerleave', () => {
    pointer.active = false;
  }, { passive: true });
  document.addEventListener('visibilitychange', () => {
    hidden = document.hidden;
  });

  // Gently lower entropy as user scrolls down unless manually pinned
  window.addEventListener('scroll', () => {
    if (userPinned) return;
    const maxS = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(1, Math.max(0, window.scrollY / maxS));
    targetEntropy = Math.round(62 - pct * 44);
    document.dispatchEvent(new CustomEvent('ae:entropy-sync', { detail: { entropy: targetEntropy, shape, userPinned } }));
  }, { passive: true });

  const api: EntropyAPI = {
    setEntropy: (val: number, pin = true) => {
      const clamped = Math.max(0, Math.min(100, Math.round(val)));
      targetEntropy = clamped;
      if (pin) userPinned = true;
      document.dispatchEvent(new CustomEvent('ae:entropy-sync', { detail: { entropy: clamped, shape, userPinned } }));
    },
    getEntropy: () => Math.round(targetEntropy),
    setShape: (nextShape: 'lattice' | 'gantt' | 'ae') => {
      shape = nextShape;
      assignTargetsOnly();
      if (targetEntropy > 35) {
        targetEntropy = 12;
        userPinned = true;
      }
      document.dispatchEvent(new CustomEvent('ae:entropy-sync', { detail: { entropy: targetEntropy, shape, userPinned } }));
    },
    getShape: () => shape,
    pulse: (x = width * 0.5, y = height * 0.45) => {
      shock.x = x;
      shock.y = y;
      shock.r = 12;
      shock.alpha = 1;
    },
  };

  window.__aeEntropy = api;
  window.__aeScramble = scrambleText;
  return api;
}
