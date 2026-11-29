/* ==========================================================================
   effects.js — canvas starfield, particle effects (confetti, fireworks,
   sparkles) and tiny synthesized sound effects. No dependencies.
   ========================================================================== */
(function () {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const DPR = () => Math.min(window.devicePixelRatio || 1, 2);
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = (arr) => arr[(Math.random() * arr.length) | 0];

  /* Pre-rendered glow sprite (much cheaper than shadowBlur) */
  function makeSprite(color, size = 64) {
    const c = document.createElement("canvas");
    c.width = c.height = size;
    const g = c.getContext("2d");
    const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, "rgba(255,255,255,1)");
    grad.addColorStop(0.18, color);
    grad.addColorStop(0.5, color.replace(/[\d.]+\)$/, "0.25)"));
    grad.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, size, size);
    return c;
  }

  /* ------------------------------------------------------------------
     SKY — twinkling stars, drifting golden dust, shooting stars, warp
     ------------------------------------------------------------------ */
  const Sky = (() => {
    const canvas = document.getElementById("sky");
    if (!canvas) return { warp() {} };
    const ctx = canvas.getContext("2d");
    const goldSprite = makeSprite("rgba(240,205,120,0.9)");
    const lilacSprite = makeSprite("rgba(190,160,255,0.8)");
    let W = 0, H = 0, stars = [], dust = [], shooters = [];
    let mouseX = 0, mouseY = 0, smx = 0, smy = 0, scrollY = 0;
    let warpStart = 0, running = true, last = performance.now(), nextShoot = 3000;
    const WARP_MS = 1900;

    function resize() {
      const d = DPR();
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = W * d; canvas.height = H * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
      const n = Math.min(380, Math.round((W * H) / 4200));
      stars = Array.from({ length: n }, () => ({
        x: Math.random() * W, y: Math.random() * H, z: rand(0.15, 1),
        r: rand(0.3, 1.5), p: Math.random() * Math.PI * 2, s: rand(0.6, 2.2),
        gold: Math.random() < 0.18,
      }));
      const m = Math.min(70, Math.round((W * H) / 22000));
      dust = Array.from({ length: m }, () => newDust(true));
    }
    function newDust(anywhere) {
      return { x: Math.random() * W, y: anywhere ? Math.random() * H : H + 20, r: rand(4, 14),
        vy: rand(6, 18), sway: rand(10, 30), ph: Math.random() * 6.28, a: rand(0.25, 0.75), lilac: Math.random() < 0.25 };
    }

    function frame(now) {
      if (!running) return;
      const dt = Math.min(64, now - last); last = now;
      const t = now / 1000;
      smx += (mouseX - smx) * 0.04; smy += (mouseY - smy) * 0.04;
      ctx.clearRect(0, 0, W, H);

      const wt = warpStart ? (now - warpStart) / WARP_MS : 0;
      if (wt >= 1) warpStart = 0;
      const w = warpStart ? Math.sin(Math.PI * Math.min(1, wt)) ** 2 : 0;
      const cx = W / 2, cy = H * 0.45;

      // stars
      for (const st of stars) {
        const px = smx * 18 * st.z, py = smy * 12 * st.z - (scrollY * 0.04 * st.z) % H;
        const x = st.x + px, y = (((st.y + py) % H) + H) % H;
        const tw = reduceMotion ? 0.8 : 0.55 + 0.45 * Math.sin(t * st.s + st.p);
        const alpha = tw * (0.35 + st.z * 0.65);
        if (w > 0.01) {
          const dx = x - cx, dy = y - cy;
          const k = 1 + w * 1.6 * st.z;
          const x2 = cx + dx * k, y2 = cy + dy * k;
          const x1 = cx + dx * (1 + w * 0.3 * st.z), y1 = cy + dy * (1 + w * 0.3 * st.z);
          ctx.strokeStyle = st.gold ? `rgba(247,220,150,${alpha})` : `rgba(230,220,255,${alpha})`;
          ctx.lineWidth = st.r * (1 + w);
          ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        } else {
          ctx.fillStyle = st.gold ? `rgba(247,220,150,${alpha})` : `rgba(235,228,255,${alpha})`;
          ctx.beginPath(); ctx.arc(x, y, st.r * st.z + 0.25, 0, 6.283); ctx.fill();
          if (st.r > 1.3 && tw > 0.92) { // a little cross-sparkle on the brightest
            ctx.strokeStyle = `rgba(255,240,200,${(tw - 0.92) * 6})`; ctx.lineWidth = 0.6;
            ctx.beginPath(); ctx.moveTo(x - 5, y); ctx.lineTo(x + 5, y); ctx.moveTo(x, y - 5); ctx.lineTo(x, y + 5); ctx.stroke();
          }
        }
      }

      // golden dust
      if (!reduceMotion) {
        ctx.globalCompositeOperation = "lighter";
        for (let i = 0; i < dust.length; i++) {
          const d = dust[i];
          d.y -= d.vy * dt / 1000 * (1 + w * 6);
          const x = d.x + Math.sin(t * 0.6 + d.ph) * d.sway + smx * 26;
          if (d.y < -30) dust[i] = newDust(false);
          const a = d.a * (0.6 + 0.4 * Math.sin(t * 1.3 + d.ph));
          ctx.globalAlpha = a;
          ctx.drawImage(d.lilac ? lilacSprite : goldSprite, x - d.r, d.y - d.r, d.r * 2, d.r * 2);
        }
        ctx.globalAlpha = 1;

        // shooting stars
        nextShoot -= dt;
        if (nextShoot < 0) {
          nextShoot = rand(5000, 11000);
          shooters.push({ x: rand(W * 0.2, W), y: rand(0, H * 0.4), vx: -rand(500, 800), vy: rand(180, 300), life: 1 });
        }
        for (let i = shooters.length - 1; i >= 0; i--) {
          const s = shooters[i];
          s.x += s.vx * dt / 1000; s.y += s.vy * dt / 1000; s.life -= dt / 1100;
          if (s.life <= 0) { shooters.splice(i, 1); continue; }
          const g = ctx.createLinearGradient(s.x, s.y, s.x - s.vx * 0.18, s.y - s.vy * 0.18);
          g.addColorStop(0, `rgba(255,244,210,${s.life})`); g.addColorStop(1, "rgba(255,244,210,0)");
          ctx.strokeStyle = g; ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(s.x - s.vx * 0.18, s.y - s.vy * 0.18); ctx.stroke();
        }
        ctx.globalCompositeOperation = "source-over";
      }

      // warp flash
      if (w > 0.01) {
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(W, H) * 0.6);
        g.addColorStop(0, `rgba(255,236,180,${0.35 * w})`); g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      }
      requestAnimationFrame(frame);
    }

    window.addEventListener("resize", debounce(resize, 150));
    window.addEventListener("pointermove", (e) => { mouseX = e.clientX / W - 0.5; mouseY = e.clientY / H - 0.5; }, { passive: true });
    window.addEventListener("scroll", () => { scrollY = window.scrollY; }, { passive: true });
    document.addEventListener("visibilitychange", () => {
      running = !document.hidden;
      if (running) { last = performance.now(); requestAnimationFrame(frame); }
    });
    resize();
    requestAnimationFrame(frame);
    return { warp() { if (!reduceMotion) warpStart = performance.now(); } };
  })();

  /* ------------------------------------------------------------------
     FX — on-demand particle layer (runs only while particles exist)
     ------------------------------------------------------------------ */
  const FX = (() => {
    const canvas = document.getElementById("fx");
    const noop = { confetti() {}, fireworks() {}, sparkle() {}, burst() {} };
    if (!canvas) return noop;
    const ctx = canvas.getContext("2d");
    const P = [];
    let W = 0, H = 0, raf = 0, last = 0, fwUntil = 0, fwNext = 0;
    const PALETTE = ["#f7e7b4", "#e2bf62", "#fff3c4", "#c99a32", "#eaa7bb", "#b48cf0", "#ffffff"];
    const sprites = {};
    const sprite = (c) => sprites[c] || (sprites[c] = makeSprite(hexToRgba(c, 0.95), 48));

    function resize() {
      const d = DPR(); W = window.innerWidth; H = window.innerHeight;
      canvas.width = W * d; canvas.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    }
    function start() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); } }

    function loop(now) {
      const dt = Math.min(48, now - last) / 1000; last = now;
      ctx.clearRect(0, 0, W, H);

      if (now < fwUntil && now > fwNext) {
        fwNext = now + rand(260, 620);
        P.push({ t: "rocket", x: rand(W * 0.12, W * 0.88), y: H + 10, vx: rand(-40, 40), vy: -rand(H * 0.9, H * 1.25), life: 1, c: pick(PALETTE) });
      }

      for (let i = P.length - 1; i >= 0; i--) {
        const p = P[i];
        if (p.t === "confetti") {
          p.vy += 380 * dt; p.vx *= 0.985; p.vy *= 0.985;
          p.x += (p.vx + Math.sin(p.ph += dt * p.fs) * 40) * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
          p.life -= dt * 0.22;
          if (p.y > H + 30 || p.life <= 0) { P.splice(i, 1); continue; }
          ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
          ctx.globalAlpha = Math.min(1, p.life * 2);
          ctx.fillStyle = p.c;
          const sy = Math.cos(p.ph * 1.7);
          if (p.shape) { ctx.beginPath(); ctx.arc(0, 0, p.w * 0.4, 0, 6.283); ctx.fill(); }
          else ctx.fillRect(-p.w / 2, -p.h / 2 * sy, p.w, p.h * sy);
          ctx.restore();
        } else if (p.t === "rocket") {
          p.vy += 520 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
          ctx.globalCompositeOperation = "lighter";
          ctx.drawImage(sprite(p.c), p.x - 8, p.y - 8, 16, 16);
          ctx.globalCompositeOperation = "source-over";
          if (p.vy > -60) { P.splice(i, 1); explode(p.x, p.y, p.c); }
        } else { // spark / glitter
          p.vy += (p.g || 0) * dt; p.vx *= p.drag || 0.96; p.vy *= p.drag || 0.96;
          p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt * (p.decay || 0.8);
          if (p.life <= 0) { P.splice(i, 1); continue; }
          ctx.globalCompositeOperation = "lighter";
          ctx.globalAlpha = Math.max(0, p.life);
          const s = p.size * (0.5 + p.life * 0.5);
          ctx.drawImage(sprite(p.c), p.x - s, p.y - s, s * 2, s * 2);
          ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over";
        }
      }

      if (P.length || now < fwUntil) raf = requestAnimationFrame(loop);
      else { raf = 0; ctx.clearRect(0, 0, W, H); }
    }

    function explode(x, y, c) {
      const n = 70, c2 = pick(PALETTE);
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2, sp = rand(140, 320) * (i % 2 ? 1 : 0.7);
        P.push({ t: "spark", x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, g: 120, drag: 0.965, life: 1, decay: rand(0.55, 0.85), size: rand(4, 8), c: i % 3 ? c : c2 });
      }
      if (P.length > 1600) P.splice(0, P.length - 1600);
    }

    window.addEventListener("resize", debounce(resize, 150));
    resize();

    return {
      confetti({ x = W / 2, y = H * 0.35, count = 160, spread = 1 } = {}) {
        if (reduceMotion) count = Math.min(count, 40);
        for (let i = 0; i < count; i++) {
          const a = rand(-Math.PI, 0), sp = rand(250, 720) * spread;
          P.push({ t: "confetti", x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 120, w: rand(6, 11), h: rand(10, 16),
            rot: rand(0, 6.28), vr: rand(-8, 8), ph: rand(0, 6.28), fs: rand(3, 8), c: pick(PALETTE), life: 1, shape: Math.random() < 0.2 });
        }
        start();
      },
      rain(count = 140) {
        for (let i = 0; i < count; i++) {
          P.push({ t: "confetti", x: rand(0, W), y: rand(-H * 0.6, -10), vx: rand(-60, 60), vy: rand(40, 160), w: rand(6, 11), h: rand(10, 16),
            rot: rand(0, 6.28), vr: rand(-8, 8), ph: rand(0, 6.28), fs: rand(3, 8), c: pick(PALETTE), life: 1.6, shape: Math.random() < 0.2 });
        }
        start();
      },
      fireworks(ms = 6000) {
        if (reduceMotion) { this.rain(80); return; }
        const now = performance.now();
        fwUntil = Math.max(fwUntil, now + ms); fwNext = now; start();
      },
      burst(x, y, count = 26, colors = PALETTE) {
        for (let i = 0; i < count; i++) {
          const a = Math.random() * 6.283, sp = rand(60, 260);
          P.push({ t: "spark", x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, g: 60, drag: 0.94, life: 1, decay: rand(0.9, 1.5), size: rand(3, 7), c: pick(colors) });
        }
        start();
      },
      sparkle(x, y) {
        if (reduceMotion) return;
        P.push({ t: "spark", x: x + rand(-4, 4), y: y + rand(-4, 4), vx: rand(-20, 20), vy: rand(-10, 30), g: 30, drag: 0.98, life: 1, decay: rand(1.4, 2.2), size: rand(2.5, 5), c: pick(["#f7e7b4", "#e2bf62", "#fff3c4"]) });
        start();
      },
    };
  })();

  /* ------------------------------------------------------------------
     SFX — tiny Web Audio sounds (created only after a user gesture)
     ------------------------------------------------------------------ */
  const SFX = (() => {
    let ac = null, master = null;
    function ctx() {
      if (!ac) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        ac = new AC(); master = ac.createGain(); master.gain.value = 0.55; master.connect(ac.destination);
      }
      if (ac.state === "suspended") ac.resume();
      return ac;
    }
    function bell(freq, when, dur = 1.4, vol = 0.12) {
      const a = ctx(); if (!a) return;
      const o = a.createOscillator(), o2 = a.createOscillator(), g = a.createGain();
      o.type = "sine"; o2.type = "sine"; o.frequency.value = freq; o2.frequency.value = freq * 2.01;
      g.gain.setValueAtTime(0, when); g.gain.linearRampToValueAtTime(vol, when + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
      const g2 = a.createGain(); g2.gain.value = 0.3;
      o.connect(g); o2.connect(g2); g2.connect(g); g.connect(master);
      o.start(when); o2.start(when); o.stop(when + dur); o2.stop(when + dur);
    }
    return {
      unlock() { ctx(); },
      chime() {
        const a = ctx(); if (!a) return;
        const t = a.currentTime; [783.99, 987.77, 1174.66, 1567.98].forEach((f, i) => bell(f, t + i * 0.09, 1.8, 0.09));
      },
      twinkle() {
        const a = ctx(); if (!a) return;
        const t = a.currentTime; [1318.5, 1567.98, 2093].forEach((f, i) => bell(f, t + i * 0.06, 0.8, 0.05));
      },
      meow(pitch = 1) {
        const a = ctx(); if (!a) return;
        const t = a.currentTime, p = pitch * rand(0.9, 1.15), d = rand(0.45, 0.7);
        const o = a.createOscillator(), f = a.createBiquadFilter(), g = a.createGain();
        o.type = "sawtooth";
        o.frequency.setValueAtTime(420 * p, t);
        o.frequency.linearRampToValueAtTime(760 * p, t + d * 0.28);
        o.frequency.linearRampToValueAtTime(520 * p, t + d * 0.7);
        o.frequency.linearRampToValueAtTime(360 * p, t + d);
        f.type = "bandpass"; f.Q.value = 3.5;
        f.frequency.setValueAtTime(700, t); f.frequency.linearRampToValueAtTime(2100, t + d * 0.3); f.frequency.linearRampToValueAtTime(900, t + d);
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.16, t + 0.05); g.gain.setValueAtTime(0.16, t + d * 0.6); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
        o.connect(f); f.connect(g); g.connect(master); o.start(t); o.stop(t + d + 0.05);
      },
      puff() {
        const a = ctx(); if (!a) return;
        const t = a.currentTime, len = 0.35, buf = a.createBuffer(1, a.sampleRate * len, a.sampleRate), ch = buf.getChannelData(0);
        for (let i = 0; i < ch.length; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / ch.length);
        const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
        s.buffer = buf; f.type = "lowpass"; f.frequency.value = 900; g.gain.value = 0.22;
        s.connect(f); f.connect(g); g.connect(master); s.start(t);
      },
      pop() {
        const a = ctx(); if (!a) return;
        const t = a.currentTime, o = a.createOscillator(), g = a.createGain();
        o.frequency.setValueAtTime(600, t); o.frequency.exponentialRampToValueAtTime(1400, t + 0.08);
        g.gain.setValueAtTime(0.12, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
        o.connect(g); g.connect(master); o.start(t); o.stop(t + 0.13);
      },
      paper() {
        const a = ctx(); if (!a) return;
        const t = a.currentTime, len = 0.6, buf = a.createBuffer(1, a.sampleRate * len, a.sampleRate), ch = buf.getChannelData(0);
        for (let i = 0; i < ch.length; i++) ch[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / ch.length) * (0.5 + 0.5 * Math.random());
        const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
        s.buffer = buf; f.type = "highpass"; f.frequency.value = 2200; g.gain.value = 0.1;
        s.connect(f); f.connect(g); g.connect(master); s.start(t);
      },
    };
  })();

  /* helpers */
  function debounce(fn, ms) { let id; return (...a) => { clearTimeout(id); id = setTimeout(() => fn(...a), ms); }; }
  function hexToRgba(hex, a) {
    const h = hex.replace("#", ""), n = parseInt(h.length === 3 ? h.split("").map((c) => c + c).join("") : h, 16);
    return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
  }

  window.Universe = { Sky, FX, SFX, reduceMotion, rand, pick };
})();
