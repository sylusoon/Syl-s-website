/* Custom cursor — several concepts, one engine. Fine pointers only; touch keeps native behaviour.
   .cc-pt sits exactly on the pointer, .cc-lag follows with a soft delay, canvas.cc-trail draws light trails,
   .cc-fx holds transient ripples. Each concept is styled through html[data-cc="…"]. */
(function () {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  const DIAMOND = `<svg viewBox="-20 -20 40 40" width="40" height="40" aria-hidden="true">
    <path d="M0 -13 L13 0 L0 13 L-13 0 Z" fill="none" stroke="currentColor" stroke-opacity=".7" stroke-width=".6"/>
    <path d="M0 -13 L0 13 M-13 0 L13 0" stroke="currentColor" stroke-opacity=".18" stroke-width=".45"/>
    <path d="M0 -17 L0 -14.5 M0 17 L0 14.5 M-17 0 L-14.5 0 M17 0 L14.5 0" stroke="currentColor" stroke-opacity=".85" stroke-width=".7"/></svg>`;
  const FRAME = `<svg class="vf" viewBox="-20 -20 40 40" width="40" height="40" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1">
    <path d="M-14 -8 V-14 H-8 M8 -14 H14 V-8 M14 8 V14 H8 M-8 14 H-14 V8"/></svg><i class="rec"></i>`;

  const CONCEPTS = {
    trail:     { name: '长曝光光轨', pt: '<i class="dot"></i>', lag: DIAMOND, trail: true },
    frame:     { name: '取景框',     pt: '<i class="dot"></i>', lag: FRAME },
    safelight: { name: '暗房安全灯', pt: '<i class="glow"></i><i class="dot"></i>', lag: '<i class="ring"></i>' },
    loupe:     { name: '银盐放大镜', pt: '<i class="dot"></i>', lag: '<i class="lens"></i>' },
    ripple:    { name: '声波涟漪',   pt: '<i class="dot"></i>', lag: '', ripple: true },
    invert:    { name: '反色圆点',   pt: '<i class="dot"></i>', lag: '<i class="ring"></i>' },
    combo:     { name: '光轨 + 取景框', pt: '<i class="dot"></i>', lag: FRAME, trail: true },
  };

  const root = document.documentElement;
  const mk = (cls, tag = 'div') => { const e = document.createElement(tag); e.className = cls; e.setAttribute('aria-hidden', 'true'); return e; };
  const canvas = mk('cc-trail', 'canvas'), fx = mk('cc-fx'), lag = mk('cc-lag'), pt = mk('cc-pt');
  document.body.append(canvas, fx, lag, pt);
  root.classList.add('cc');
  const ctx = canvas.getContext('2d');
  let dpr = 1;
  function size() { dpr = Math.min(2, devicePixelRatio || 1); canvas.width = innerWidth * dpr; canvas.height = innerHeight * dpr; }
  size(); addEventListener('resize', size);

  let concept = null;
  function use(key) {
    concept = CONCEPTS[key] || CONCEPTS.trail;
    root.dataset.cc = CONCEPTS[key] ? key : 'trail';
    pt.innerHTML = concept.pt; lag.innerHTML = concept.lag;
    trail.length = 0; hx = x; hy = y; vx = vy = 0; ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  window.SylviaCursor = { use, concepts: CONCEPTS };

  let x = -200, y = -200, rx = x, ry = y, hx = x, hy = y, vx = 0, vy = 0, seen = false, on = false, spin = 0, last = performance.now(), nextRipple = 0;
  const trail = [];
  const INTERACTIVE = 'a, button, [role="button"], .node, .label, summary, label';
  const reduced = () => root.classList.contains('reduce') || matchMedia('(prefers-reduced-motion: reduce)').matches;

  function ripple(big) {
    const r = mk('wave'); r.style.left = x + 'px'; r.style.top = y + 'px';
    if (big) r.classList.add('big');
    fx.append(r); setTimeout(() => r.remove(), 1800);
  }

  addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    x = e.clientX; y = e.clientY;
    if (!seen) { seen = true; rx = hx = x; ry = hy = y; vx = vy = 0; root.classList.add('cc-in'); }
    const t = e.target instanceof Element && e.target.closest(INTERACTIVE);
    if (!!t !== on) { on = !!t; root.classList.toggle('cc-hot', on); if (on && concept.ripple) nextRipple = 0; }
    root.classList.toggle('cc-light', !!(e.target instanceof Element && e.target.closest('.work-page')));
  }, { passive: true });
  document.addEventListener('pointerleave', () => root.classList.remove('cc-in'));
  document.addEventListener('pointerenter', () => seen && root.classList.add('cc-in'));
  addEventListener('pointerdown', () => { root.classList.add('cc-down'); if (concept.ripple) ripple(true); });
  addEventListener('pointerup', () => root.classList.remove('cc-down'));

  // The trail follows a softly sprung "head" (not the raw pointer samples), sampled every frame,
  // and is drawn as quadratic curves through segment midpoints — so turns come out round and fluid.
  const LIFE = 1600;
  function feedTrail(now, dt) {
    // a gently damped spring with momentum: the head sweeps through turns in arcs instead of corners
    const K = 150, D = 2 * Math.sqrt(K) * 0.82, n = 4, h = dt / n;
    for (let i = 0; i < n; i++) {
      vx += ((x - hx) * K - vx * D) * h; vy += ((y - hy) * K - vy * D) * h;
      hx += vx * h; hy += vy * h;
    }
    const lastP = trail[trail.length - 1];
    if (!lastP || Math.hypot(hx - lastP.x, hy - lastP.y) > 0.6) trail.push({ x: hx, y: hy, t: now });
  }
  function drawTrail(now) {
    while (trail.length && now - trail[0].t > LIFE) trail.shift();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (trail.length < 3) return;
    const light = root.classList.contains('cc-light');
    const P = trail.concat([{ x, y, t: now }]);
    ctx.lineCap = 'butt'; ctx.lineJoin = 'round';
    const mid = (a, b) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
    let from = P[0];
    for (let i = 1; i < P.length - 1; i++) {
      const to = mid(P[i], P[i + 1]);
      const f = Math.pow(Math.max(0, 1 - (now - P[i].t) / LIFE), 2.2);
      ctx.strokeStyle = light ? `rgba(16,16,20,${0.5 * f})` : `rgba(236,238,246,${0.7 * f})`;
      ctx.lineWidth = (0.35 + 1.15 * f) * dpr;
      ctx.beginPath();
      ctx.moveTo(from.x * dpr, from.y * dpr);
      ctx.quadraticCurveTo(P[i].x * dpr, P[i].y * dpr, to.x * dpr, to.y * dpr);
      ctx.stroke();
      from = to;
    }
  }

  function tick(now) {
    const dt = Math.min(0.05, Math.max(0, (now - last) / 1000)); last = now;
    const still = reduced();
    const k = still ? 1 : 1 - Math.pow(0.0008, dt);
    rx += (x - rx) * k; ry += (y - ry) * k;
    if (!still) spin += dt * (on ? 40 : 12);
    pt.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    const rot = root.dataset.cc === 'trail' ? ` rotate(${spin}deg)` : '';
    lag.style.transform = `translate3d(${rx}px, ${ry}px, 0)${rot}`;
    if (concept.trail) { if (seen && !still) feedTrail(now, dt); drawTrail(now); }
    if (concept.ripple && on && !still && now > nextRipple) { ripple(false); nextRipple = now + 950; }
    requestAnimationFrame(tick);
  }
  use(window.CURSOR_VARIANT || 'trail');
  requestAnimationFrame(tick);
})();
