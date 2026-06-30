(() => {
  const c = document.getElementById('starCanvas');
  const ctx = c.getContext('2d', { alpha: true });
  let dpr = window.devicePixelRatio || 1;

  /* ===================== TUNABLE SETTINGS ===================== */
  const SETTINGS = {
    COLOR_HSL_BASE: 330,        // 💗 Hue for #FF71C5 ≈ 330° (change if you want another hue)
    COLOR_HSL_JITTER: 8,        // ± hue variation for a bit of depth
    LIGHTNESS: 70,              // HSL lightness (0–100)
    SATURATION: 100,            // HSL saturation (0–100)

    ALPHA_MAX: 0.4,             // ⭐ max opacity right after tap (lower = more subtle)
    SHADOW_BLUR: 2,             // ⭐ glow strength (2 = subtle, 6 = bright)

    STAR_COUNT_MIN: 10,         // ⭐ how many stars per burst (min)
    STAR_COUNT_MAX: 14,         // ⭐ how many stars per burst (max)

    STAR_SIZE_MIN: 4,           // ⭐ star size in px (min)
    STAR_SIZE_MAX: 7,           // ⭐ star size in px (max)

    SPEED_MIN: 120,             // ⭐ base velocity in px/s (lower = tighter burst)
    SPEED_MAX: 200,             // ⭐ base velocity in px/s (upper bound)

    TTL_MIN: 380,               // ⭐ lifetime in ms (shorter = quicker fade)
    TTL_MAX: 680,               // ⭐ lifetime in ms (upper bound)

    TRAVEL_SCALE: 0.65,         // ⭐ global travel scaler (0.5 tight • 1.0 wide)

    MAX_TRAVEL_PX: 96,          // ⛔ hard cap on travel radius (set null to disable)
                                //    ensures stars never fly further than this from tap
  };
  /* ============================================================ */

  // Resize / HiDPI setup
  function resize() {
    c.width = Math.floor(c.clientWidth * dpr);
    c.height = Math.floor(c.clientHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  addEventListener('resize', () => { dpr = window.devicePixelRatio || 1; resize(); });

  const stars = [];
  const TAU = Math.PI * 2;

  function randIn(min, max) { return min + Math.random() * (max - min); }
  function chooseCount(min, max) { return Math.floor(randIn(min, max + 1)); }

  function addBurst(x, y) {
    const count = chooseCount(SETTINGS.STAR_COUNT_MIN, SETTINGS.STAR_COUNT_MAX);

    for (let i = 0; i < count; i++) {
      // Direction spread: around a circle with slight jitter so it feels organic
      const baseAngle = (i / count) * TAU;
      const jitter = (Math.random() * 0.6) - 0.3; // ±0.3 rad
      const angle = baseAngle + jitter;

      // Velocity
      const speed = randIn(SETTINGS.SPEED_MIN, SETTINGS.SPEED_MAX) * SETTINGS.TRAVEL_SCALE;
      let vx = Math.cos(angle) * speed;
      let vy = Math.sin(angle) * speed;

      // Optional hard cap on travel distance (ensures tighter bursts no matter speed/ttl)
      if (SETTINGS.MAX_TRAVEL_PX) {
        const len = Math.hypot(vx, vy);
        const maxV = SETTINGS.MAX_TRAVEL_PX / (SETTINGS.TTL_MIN / 1000); // rough cap
        if (len > maxV) {
          vx = vx * (maxV / len);
          vy = vy * (maxV / len);
        }
      }

      stars.push({
        x, y,
        vx, vy,
        life: 0,
        ttl: randIn(SETTINGS.TTL_MIN, SETTINGS.TTL_MAX),
        size: randIn(SETTINGS.STAR_SIZE_MIN, SETTINGS.STAR_SIZE_MAX),
        hue: SETTINGS.COLOR_HSL_BASE + (Math.random() * SETTINGS.COLOR_HSL_JITTER * 2 - SETTINGS.COLOR_HSL_JITTER),
      });
    }
  }

  function drawStar(x, y, r, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(-Math.PI / 2);
    ctx.beginPath();

    const spikes = 5;
    const outer = r;
    const inner = r * 0.45;
    let rot = 0;
    for (let i = 0; i < spikes; i++) {
      ctx.lineTo(Math.cos(rot) * outer, Math.sin(rot) * outer); rot += Math.PI / spikes;
      ctx.lineTo(Math.cos(rot) * inner, Math.sin(rot) * inner); rot += Math.PI / spikes;
    }
    ctx.closePath();

    ctx.fillStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = SETTINGS.SHADOW_BLUR;
    ctx.fill();
    ctx.restore();
  }

  let last = performance.now();
  function tick(now) {
    const dt = now - last; last = now;
    ctx.clearRect(0, 0, c.width, c.height);

    for (let i = stars.length - 1; i >= 0; i--) {
      const s = stars[i];
      s.life += dt;
      const t = Math.min(s.life / s.ttl, 1); // 0 → 1 progress

      // Opacity curve (fade out)
      const alpha = (1 - t) * SETTINGS.ALPHA_MAX;
      ctx.globalAlpha = alpha;

      // Motion
      s.x += s.vx * (dt / 1000);
      s.y += s.vy * (dt / 1000);

      // Color (HSL → CSS string)
      const color = `hsl(${s.hue} ${SETTINGS.SATURATION}% ${SETTINGS.LIGHTNESS}%)`;

      // Slight shrink over life
      const radius = s.size * (1 - t * 0.2);

      drawStar(s.x, s.y, radius, color);

      // Done?
      if (t >= 1) stars.splice(i, 1);
    }

    ctx.globalAlpha = 1;
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  // Tap handler
  const supportsPointer = 'PointerEvent' in window;
  const handler = (e) => {
    const x = supportsPointer ? e.clientX : (e.touches?.[0]?.clientX ?? e.clientX);
    const y = supportsPointer ? e.clientY : (e.touches?.[0]?.clientY ?? e.clientY);
    addBurst(x, y);
  };

  if (supportsPointer) {
    document.addEventListener('pointerdown', handler, { passive: true });
  } else {
    document.addEventListener('touchstart', handler, { passive: true });
    document.addEventListener('mousedown', handler);
  }
})();