/* Crystal / obsidian cursors (archived concept set).
   Six pointer shapes with a shared diamond reticle on hover. Fine pointers only. */
(function () {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  const DEFS = `
  <linearGradient id="obA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#55566a"/><stop offset=".45" stop-color="#191921"/><stop offset="1" stop-color="#060608"/></linearGradient>
  <linearGradient id="obB" x1="0" y1="0" x2=".4" y2="1"><stop offset="0" stop-color="#22222c"/><stop offset="1" stop-color="#030305"/></linearGradient>
  <linearGradient id="obC" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2b2c3a"/><stop offset="1" stop-color="#0a0a0f"/></linearGradient>
  <linearGradient id="ice" x1="0" y1="0" x2="1" y2=".7"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".55" stop-color="#d3dbee" stop-opacity=".5"/><stop offset="1" stop-color="#a9b8da" stop-opacity="0"/></linearGradient>
  <radialGradient id="obR" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#4b4c5e"/><stop offset=".35" stop-color="#17171f"/><stop offset="1" stop-color="#050507"/></radialGradient>`;
  const svg = (vb, w, h, body) => `<svg viewBox="${vb}" width="${w}" height="${h}" aria-hidden="true"><defs>${DEFS}</defs>${body}</svg>`;
  const EDGE = 'rgba(218,226,242,.55)';

  const VARIANTS = {
    shard: { name: 'Shard 黑曜碎片（初版）', hx: 1.5, hy: 1.5, html: svg('0 0 30 38', 30, 38, `
      <path d="M1.5 1.5 L23 15.2 L13.2 16.6 Z" fill="url(#obA)"/>
      <path d="M1.5 1.5 L13.2 16.6 L8.6 28.5 Z" fill="url(#obB)"/>
      <path d="M13.2 16.6 L23 15.2 L8.6 28.5 Z" fill="url(#obC)"/>
      <path d="M1.5 1.5 L23 15.2 L8.6 28.5 Z" fill="none" stroke="rgba(214,222,238,.6)" stroke-width=".6"/>
      <path d="M1.5 1.5 L23 15.2" stroke="url(#ice)" stroke-width=".9" fill="none"/>
      <path d="M1.5 1.5 L13.2 16.6" stroke="rgba(235,240,250,.45)" stroke-width=".5" fill="none"/>
      <path d="M13.2 16.6 L23 15.2 M13.2 16.6 L8.6 28.5" stroke="rgba(190,200,225,.22)" stroke-width=".45" fill="none"/>
      <circle class="glint" cx="3.2" cy="3.4" r=".9" fill="#fff"/>`) },
    needle: { name: 'Needle 水晶针', hx: 1.5, hy: 1.5, html: svg('0 0 24 32', 24, 32, `
      <path d="M1.5 1.5 L10 7.2 L20.5 28 Z" fill="url(#obA)"/>
      <path d="M1.5 1.5 L20.5 28 L6.6 10.6 Z" fill="url(#obB)"/>
      <path d="M1.5 1.5 L10 7.2 L20.5 28 L6.6 10.6 Z" fill="none" stroke="${EDGE}" stroke-width=".5" stroke-linejoin="round"/>
      <path d="M1.5 1.5 L10 7.2" stroke="url(#ice)" stroke-width=".8"/>
      <path d="M1.5 1.5 L20.5 28" stroke="rgba(235,240,250,.3)" stroke-width=".4"/>
      <circle class="glint" cx="2.6" cy="2.7" r=".75" fill="#fff"/>`) },
    brilliant: { name: 'Brilliant 钻石切面', hx: 8, hy: 11, html: svg('0 0 16 22', 16, 22, `
      <path d="M8 1.5 L14 8 L8 20.5 L2 8 Z" fill="url(#obB)"/>
      <path d="M8 1.5 L14 8 L10.4 8 Z M8 1.5 L5.6 8 L2 8 Z" fill="#3a3b4b"/>
      <path d="M8 1.5 L10.4 8 L5.6 8 Z" fill="#26262f"/>
      <path d="M5.6 8 L8 20.5 L10.4 8 Z" fill="#101016"/>
      <path d="M8 1.5 L14 8 L8 20.5 L2 8 Z" fill="none" stroke="${EDGE}" stroke-width=".5" stroke-linejoin="round"/>
      <path d="M2 8 H14 M8 1.5 L5.6 8 L8 20.5 L10.4 8 Z" fill="none" stroke="rgba(220,228,244,.28)" stroke-width=".4"/>
      <path d="M8 1.5 L14 8" stroke="url(#ice)" stroke-width=".7"/>
      <circle class="glint" cx="8" cy="11" r=".8" fill="#fff"/>`) },
    nib: { name: 'Nib 黑曜石笔尖', hx: 2, hy: 2, html: svg('0 0 26 30', 26, 30, `
      <g transform="translate(2 2) rotate(-32)">
        <path d="M0 0 C1.6 5 5.2 9 5.2 15 L5.2 22 C3.6 23.4 -3.6 23.4 -5.2 22 L-5.2 15 C-5.2 9 -1.6 5 0 0 Z" fill="url(#obB)"/>
        <path d="M0 0 C-1.6 5 -5.2 9 -5.2 15 L-5.2 22 C-3.8 23.1 -1.6 23.3 0 23.3 Z" fill="url(#obA)"/>
        <path d="M0 0 C1.6 5 5.2 9 5.2 15 L5.2 22 C3.6 23.4 -3.6 23.4 -5.2 22 L-5.2 15 C-5.2 9 -1.6 5 0 0 Z" fill="none" stroke="${EDGE}" stroke-width=".5"/>
        <path d="M0 0 C-1.6 5 -5.2 9 -5.2 15" fill="none" stroke="url(#ice)" stroke-width=".75"/>
        <path d="M0 1.6 V10.6" stroke="rgba(230,236,248,.75)" stroke-width=".45"/>
        <circle cx="0" cy="11.8" r="1.15" fill="none" stroke="rgba(230,236,248,.75)" stroke-width=".45"/>
        <path d="M-5.2 18.4 H5.2" stroke="rgba(220,228,244,.2)" stroke-width=".4"/>
      </g>
      <circle class="glint" cx="2.9" cy="3.6" r=".6" fill="#fff"/>`) },
    spark: { name: 'Spark 黑曜星芒', hx: 10, hy: 13, html: svg('0 0 20 26', 20, 26, `
      <path d="M10 0.8 Q10.9 11.3 18.6 13 Q10.9 14.7 10 25.2 Q9.1 14.7 1.4 13 Q9.1 11.3 10 0.8 Z" fill="url(#obR)"/>
      <path d="M10 0.8 Q10.9 11.3 18.6 13 Q10.9 14.7 10 25.2 Q9.1 14.7 1.4 13 Q9.1 11.3 10 0.8 Z" fill="none" stroke="${EDGE}" stroke-width=".5"/>
      <path d="M10 0.8 Q10.9 11.3 18.6 13" fill="none" stroke="url(#ice)" stroke-width=".7"/>
      <path d="M10 1.5 V24.5 M2 13 H18" stroke="rgba(225,232,246,.22)" stroke-width=".35"/>
      <circle class="glint" cx="10" cy="13" r=".95" fill="#fff"/>`) },
    drop: { name: 'Drop 黑曜泪滴', hx: 1.5, hy: 1.5, html: svg('0 0 22 24', 22, 24, `
      <path d="M1.5 1.5 Q18.6 6.6 19.6 14.6 Q20.2 20.8 14.6 21.6 Q9 22.3 7 19.4 Q3.8 12.4 1.5 1.5 Z" fill="url(#obR)"/>
      <path d="M1.5 1.5 Q18.6 6.6 19.6 14.6 Q20.2 20.8 14.6 21.6 Q9 22.3 7 19.4 Q3.8 12.4 1.5 1.5 Z" fill="none" stroke="${EDGE}" stroke-width=".5"/>
      <path d="M1.5 1.5 Q15.5 6 18.2 12.6" fill="none" stroke="url(#ice)" stroke-width=".8" stroke-linecap="round"/>
      <path d="M6.2 9.2 Q7.6 15.6 10.8 18.6" fill="none" stroke="rgba(235,240,250,.22)" stroke-width=".9" stroke-linecap="round"/>
      <circle class="glint" cx="2.7" cy="2.6" r=".7" fill="#fff"/>`) },
  };

  const RETICLE = `<svg viewBox="-20 -20 40 40" width="40" height="40" aria-hidden="true">
  <path d="M0 -13 L13 0 L0 13 L-13 0 Z" fill="none" stroke="rgba(220,228,242,.7)" stroke-width=".6"/>
  <path d="M0 -13 L0 13 M-13 0 L13 0" stroke="rgba(220,228,242,.18)" stroke-width=".45"/>
  <path d="M0 -17 L0 -14.5 M0 17 L0 14.5 M-17 0 L-14.5 0 M17 0 L14.5 0" stroke="rgba(235,240,250,.8)" stroke-width=".7"/></svg>`;

  const root = document.documentElement;
  const shard = document.createElement('div'); shard.className = 'cx-shard';
  const ring = document.createElement('div'); ring.className = 'cx-ring'; ring.innerHTML = RETICLE;
  document.body.append(ring, shard);
  root.classList.add('cx');

  function use(key) {
    const v = VARIANTS[key] || VARIANTS.needle;
    shard.innerHTML = v.html;
    shard.style.setProperty('--hx', v.hx + 'px');
    shard.style.setProperty('--hy', v.hy + 'px');
  }
  window.SylviaCursor = { use, concepts: VARIANTS };

  let x = -100, y = -100, rx = x, ry = y, seen = false, on = false, spin = 0, last = performance.now();
  const INTERACTIVE = 'a, button, [role="button"], .node, .label, summary, label';
  addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    x = e.clientX; y = e.clientY;
    if (!seen) { seen = true; rx = x; ry = y; root.classList.add('cx-in'); }
    const t = e.target instanceof Element && e.target.closest(INTERACTIVE);
    if (!!t !== on) { on = !!t; root.classList.toggle('cx-hot', on); }
    root.classList.toggle('cx-light', !!(e.target instanceof Element && e.target.closest('.work-page')));
  }, { passive: true });
  document.addEventListener('pointerleave', () => root.classList.remove('cx-in'));
  document.addEventListener('pointerenter', () => seen && root.classList.add('cx-in'));
  addEventListener('pointerdown', () => root.classList.add('cx-down'));
  addEventListener('pointerup', () => root.classList.remove('cx-down'));

  function tick(now) {
    const dt = Math.min(0.05, Math.max(0, (now - last) / 1000)); last = now;
    const still = root.classList.contains('reduce');
    const k = still ? 1 : 1 - Math.pow(0.0008, dt);
    rx += (x - rx) * k; ry += (y - ry) * k;
    if (!still) spin += dt * (on ? 40 : 12);
    shard.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) rotate(${spin}deg)`;
    requestAnimationFrame(tick);
  }
  use('needle');
  requestAnimationFrame(tick);
})();
