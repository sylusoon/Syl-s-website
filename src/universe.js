/* Sylvia Liu — 3D universe layer.
   A fixed WebGL canvas behind the page. Map nodes remain real HTML links (app.js);
   this module places them in 3D space, projects them to the screen every frame and
   drives the camera between the map and each section.
   Build: npm run build (bundles three.js into ../universe.js as a classic script). */
import * as THREE from './vendor/three.module.min.js';

(function () {
  const SITE = window.SITE;
  if (!SITE) return;

  // ---------- capability check ----------
  const canvas = document.createElement('canvas');
  canvas.id = 'universe';
  canvas.setAttribute('aria-hidden', 'true');
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  } catch (e) {
    return; // no WebGL: app.js keeps the 2D SVG map
  }
  document.body.prepend(canvas);
  const vignette = document.createElement('div');
  vignette.className = 'u-vignette';
  vignette.setAttribute('aria-hidden', 'true');
  const veil = document.createElement('div');
  veil.className = 'u-veil';
  veil.setAttribute('aria-hidden', 'true');
  const safelight = document.createElement('div');
  safelight.className = 'u-safelight';
  safelight.setAttribute('aria-hidden', 'true');
  canvas.after(vignette, safelight, veil);
  document.documentElement.classList.add('webgl');

  const isSmall = () => innerWidth < 768;
  const lowPower = isSmall() || (navigator.hardwareConcurrency || 8) <= 4;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, lowPower ? 1.5 : 2));
  renderer.setClearColor(0x0a0a0f, 1);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, innerWidth / innerHeight, 0.1, 400);
  const homeCam = camera.clone(); // rest pose used for layout maths

  // world = nodes, relations, galaxy dust (rotates with the pointer)
  // stars and nebula rotate by a fraction of that → layered parallax
  const world = new THREE.Group();
  const starLayer = new THREE.Group();
  const nebulaLayer = new THREE.Group();
  scene.add(nebulaLayer, starLayer, world);

  const uniforms = {
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector2(9, 9) },
    uMouseOn: { value: 0 },
    // click ripples: up to 4 at once, each (ndc x, ndc y, start time, strength), so rapid clicks overlap instead of cutting
    // hover focus: ndc x, y and strength 0..1 — every star leans in toward the cluster under the pointer
    uFocus: { value: new THREE.Vector3(0, 0, 0) },
    uWaves: { value: [0, 1, 2, 3].map(() => new THREE.Vector4(9, 9, -100, 0)) },
    uAspect: { value: innerWidth / innerHeight },
    uPixel: { value: renderer.getPixelRatio() },
    uFade: { value: 0 },
    uHome: { value: 0 },
    uRes: { value: new THREE.Vector2(1, 1) },
    uTan: { value: Math.tan(THREE.MathUtils.degToRad(21)) },
  };

  // ---------- helpers ----------
  function rng(seed) {
    let a = seed >>> 0;
    return () => ((a = (a * 1664525 + 1013904223) >>> 0) / 4294967296);
  }
  function radialTexture(stops, size = 128) {
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const g = c.getContext('2d');
    const gr = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    stops.forEach(([o, col]) => gr.addColorStop(o, col));
    g.fillStyle = gr;
    g.fillRect(0, 0, size, size);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }
  function cloudTexture(seed) {
    const size = 256, c = document.createElement('canvas');
    c.width = c.height = size;
    const g = c.getContext('2d'), r = rng(seed);
    g.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 26; i++) {
      const x = size * (0.25 + r() * 0.5), y = size * (0.3 + r() * 0.4), rad = size * (0.08 + r() * 0.22);
      const gr = g.createRadialGradient(x, y, 0, x, y, rad);
      gr.addColorStop(0, `rgba(255,255,255,${0.05 + r() * 0.07})`);
      gr.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = gr;
      g.fillRect(0, 0, size, size);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }
  const texCore = radialTexture([[0, 'rgba(255,255,255,1)'], [0.1, 'rgba(255,255,255,.95)'], [0.22, 'rgba(225,228,240,.35)'], [0.5, 'rgba(200,205,225,.06)'], [1, 'rgba(200,205,225,0)']]);
  // a fine point of light: tiny core, hairline diffraction spikes, almost no glow
  function starTexture(size = 256) {
    const c = document.createElement('canvas'); c.width = c.height = size;
    const g = c.getContext('2d'), h = size / 2;
    const glow = g.createRadialGradient(h, h, 0, h, h, h * 0.22);
    glow.addColorStop(0, 'rgba(255,255,255,.22)'); glow.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = glow; g.fillRect(0, 0, size, size);
    const spike = (dx, dy, len, w, a) => {
      const gr = g.createLinearGradient(h, h, h + dx * len, h + dy * len);
      gr.addColorStop(0, `rgba(255,255,255,${a})`); gr.addColorStop(1, 'rgba(255,255,255,0)');
      g.strokeStyle = gr; g.lineWidth = w; g.beginPath(); g.moveTo(h, h); g.lineTo(h + dx * len, h + dy * len); g.stroke();
    };
    [[1,0],[-1,0],[0,1],[0,-1]].forEach(([x,y]) => spike(x, y, h * 0.95, 1.4, 0.85));
    const d = Math.SQRT1_2;
    [[d,d],[-d,d],[d,-d],[-d,-d]].forEach(([x,y]) => spike(x, y, h * 0.32, 1, 0.35));
    g.fillStyle = '#fff'; g.beginPath(); g.arc(h, h, size * 0.022, 0, Math.PI * 2); g.fill();
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }
  // an engraved dial, like the limb of an old astrolabe: hairline circles + graduations
  function dialTexture(seed, size = 512) {
    const c = document.createElement('canvas'); c.width = c.height = size;
    const g = c.getContext('2d'), h = size / 2, r = rng(seed);
    g.strokeStyle = '#fff'; g.lineCap = 'round';
    const R = size * 0.42;
    g.globalAlpha = 0.9; g.lineWidth = 1.3; g.beginPath(); g.arc(h, h, R, 0, Math.PI * 2); g.stroke();
    g.globalAlpha = 0.45; g.lineWidth = 1; g.beginPath(); g.arc(h, h, R * 0.955, 0, Math.PI * 2); g.stroke();
    for (let i = 0; i < 120; i++) {
      const a = (i / 120) * Math.PI * 2, major = i % 10 === 0, mid = i % 5 === 0;
      const l = major ? 0.075 : mid ? 0.045 : 0.025;
      g.globalAlpha = major ? 0.95 : mid ? 0.7 : 0.45; g.lineWidth = major ? 1.3 : 1;
      g.beginPath(); g.moveTo(h + Math.cos(a) * R, h + Math.sin(a) * R); g.lineTo(h + Math.cos(a) * R * (1 + l), h + Math.sin(a) * R * (1 + l)); g.stroke();
    }
    // a short arc of the inner circle drawn as a dotted scale, offset per node
    const a0 = r() * Math.PI * 2;
    g.globalAlpha = 0.6;
    for (let i = 0; i < 28; i++) { const a = a0 + i * 0.05; g.beginPath(); g.arc(h + Math.cos(a) * R * 0.86, h + Math.sin(a) * R * 0.86, 1.1, 0, Math.PI * 2); g.fillStyle = '#fff'; g.fill(); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
  }
  // Each section gets its own engraving, drawn in the same hairline language as the dial:
  // about = a compass rose round the north star · work = a lattice being built · music = sound rings
  // lens = an aperture iris · curiosities = an unfinished dotted spiral · connect = two orbits that cross
  function themedTexture(id, seed, size = 512) {
    const c = document.createElement('canvas'); c.width = c.height = size;
    const g = c.getContext('2d'), h = size / 2, R = size * 0.42, r = rng(seed), TAU = Math.PI * 2;
    g.strokeStyle = g.fillStyle = '#fff'; g.lineCap = 'round'; g.lineJoin = 'round';
    const ring = (rad, a = 0.9, w = 1.3) => { g.globalAlpha = a; g.lineWidth = w; g.beginPath(); g.arc(h, h, rad, 0, TAU); g.stroke(); };
    const ticks = (n, every, a0 = 0) => { for (let i = 0; i < n; i++) { const a = a0 + (i / n) * TAU, major = i % every === 0, l = major ? 0.07 : 0.03;
      g.globalAlpha = major ? 0.9 : 0.45; g.lineWidth = major ? 1.3 : 1; g.beginPath(); g.moveTo(h + Math.cos(a) * R, h + Math.sin(a) * R); g.lineTo(h + Math.cos(a) * R * (1 + l), h + Math.sin(a) * R * (1 + l)); g.stroke(); } };
    const dot = (x, y, rad, a = 0.9) => { g.globalAlpha = a; g.beginPath(); g.arc(x, y, rad, 0, TAU); g.fill(); };
    if (id === 'about') {            // compass rose: the north star you navigate by
      ring(R); ring(R * 0.94, 0.4, 1); ticks(72, 9, -Math.PI / 2);
      for (let k = 0; k < 8; k++) { const a = -Math.PI / 2 + k * TAU / 8, len = k % 2 ? 0.55 : 0.86, w = k % 2 ? 0.05 : 0.075;
        g.globalAlpha = k % 2 ? 0.45 : 0.8; g.lineWidth = 1.1; g.beginPath();
        g.moveTo(h + Math.cos(a) * R * len, h + Math.sin(a) * R * len);
        g.lineTo(h + Math.cos(a + Math.PI / 2) * R * w, h + Math.sin(a + Math.PI / 2) * R * w);
        g.lineTo(h + Math.cos(a + Math.PI) * R * 0.02, h + Math.sin(a + Math.PI) * R * 0.02);
        g.lineTo(h + Math.cos(a - Math.PI / 2) * R * w, h + Math.sin(a - Math.PI / 2) * R * w); g.closePath(); g.stroke(); }
      g.globalAlpha = 0.9; g.font = `${size * 0.05}px Georgia, serif`; g.textAlign = 'center'; g.fillText('N', h, h - R * 1.13);
    } else if (id === 'work') {      // a lattice under construction: structure, method, value being built
      ring(R, 0.7); ticks(60, 5);
      const pts = []; for (let k = 0; k < 6; k++) { const a = -Math.PI / 2 + k * TAU / 6; pts.push([h + Math.cos(a) * R * 0.78, h + Math.sin(a) * R * 0.78]); }
      g.globalAlpha = 0.6; g.lineWidth = 1; for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) { if ((i + j) % 2 && j - i !== 3) continue; g.beginPath(); g.moveTo(...pts[i]); g.lineTo(...pts[j]); g.stroke(); }
      g.globalAlpha = 0.85; g.lineWidth = 1.2; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.closePath(); g.stroke();
      pts.forEach(p => dot(p[0], p[1], 3.2));
    } else if (id === 'music') {     // sound rings: a voice moving outward through the air
      for (let k = 0; k < 5; k++) { const rad = R * (0.46 + k * 0.135); g.globalAlpha = 0.85 - k * 0.12; g.lineWidth = 1.1; g.beginPath();
        for (let i = 0; i <= 240; i++) { const a = (i / 240) * TAU, w = 1 + (0.035 - k * 0.004) * Math.sin(a * (6 + k * 2) + k) * Math.sin(a * 2 + seed); const x = h + Math.cos(a) * rad * w, y = h + Math.sin(a) * rad * w; i ? g.lineTo(x, y) : g.moveTo(x, y); }
        g.stroke(); }
    } else if (id === 'lens') {      // an aperture iris inside a focusing ring
      ring(R); ring(R * 0.97, 0.35, 1); ticks(48, 4);
      const n = 7, ri = R * 0.36; g.globalAlpha = 0.75; g.lineWidth = 1.1;
      for (let k = 0; k < n; k++) { const a = k * TAU / n, b = a + TAU / n;
        g.beginPath(); g.moveTo(h + Math.cos(a) * ri, h + Math.sin(a) * ri); g.lineTo(h + Math.cos(b + 0.6) * R * 0.92, h + Math.sin(b + 0.6) * R * 0.92); g.stroke(); }
      g.globalAlpha = 0.9; g.beginPath(); for (let k = 0; k <= n; k++) { const a = k * TAU / n; k ? g.lineTo(h + Math.cos(a) * ri, h + Math.sin(a) * ri) : g.moveTo(h + Math.cos(a) * ri, h + Math.sin(a) * ri); } g.stroke();
    } else if (id === 'curiosities') { // an unfinished dotted spiral: still unfolding
      for (let i = 0; i < 170; i++) { const t = i / 170, a = t * TAU * 2.4 + 0.4, rad = R * (0.12 + t * 0.9); dot(h + Math.cos(a) * rad, h + Math.sin(a) * rad, 1.2 + t * 1.3, 0.25 + t * 0.6); }
      dot(h + Math.cos(TAU * 2.4 + 0.4) * R * 1.02, h + Math.sin(TAU * 2.4 + 0.4) * R * 1.02, 3.4, 0.95);
    } else if (id === 'connect') {   // two orbits that cross: perhaps our paths will cross
      const off = R * 0.3;
      g.globalAlpha = 0.85; g.lineWidth = 1.2; g.beginPath(); g.ellipse(h - off * 0.55, h, R * 0.7, R * 0.7, 0, 0, TAU); g.stroke();
      g.setLineDash([5, 7]); g.globalAlpha = 0.7; g.beginPath(); g.ellipse(h + off * 0.55, h, R * 0.7, R * 0.7, 0, 0, TAU); g.stroke(); g.setLineDash([]);
      const yx = Math.sqrt(Math.max(0, (R * 0.7) ** 2 - (off * 0.55) ** 2)); dot(h, h - yx, 3.2); dot(h, h + yx, 3.2);
      ring(R * 1.02, 0.35, 1);
    } else return dialTexture(seed, size);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
  }
  const texStar = starTexture();
  const texHalo = radialTexture([[0, 'rgba(255,255,255,.5)'], [0.35, 'rgba(255,255,255,.12)'], [1, 'rgba(255,255,255,0)']]);

  // ---------- point shader (stars + dust) ----------
  const pointVert = /* glsl */ `
    attribute float aSize; attribute float aSeed; attribute vec3 aColor;
    uniform float uTime, uMouseOn, uAspect, uPixel, uFade; uniform vec2 uMouse; uniform vec4 uWaves[4]; uniform vec3 uFocus;
    varying vec3 vColor; varying float vAlpha;
    void main(){
      vec4 mv = modelViewMatrix * vec4(position, 1.0);
      vec4 clip = projectionMatrix * mv;
      vec2 ndc = clip.xy / clip.w;
      vec2 d2 = (ndc - uMouse) * vec2(uAspect, 1.0);
      float d = length(d2);
      float m = smoothstep(0.32, 0.0, d) * uMouseOn;
      // stars lean away from the cursor, like a ripple in space
      mv.xy += normalize(d2 + 1e-5) * m * 0.008 * -mv.z;
      // each click sends a slow ring through the sky, like a ripple across night water; rings overlap freely
      float wave = 0.0; vec2 push = vec2(0.0);
      for (int i = 0; i < 4; i++) {
        vec4 W = uWaves[i];
        float wt = uTime - W.z;
        if (wt > 0.0 && wt < 3.2) {
          vec2 wd = (ndc - W.xy) * vec2(uAspect, 1.0);
          float front = 0.04 + wt * 0.42;
          float w = exp(-pow((length(wd) - front) * 7.0, 2.0)) * pow(1.0 - wt / 3.2, 1.5) * W.w;
          wave += w;
          push += normalize(wd + 1e-5) * w;
        }
      }
      // soft ceiling so several rings crossing never flare or tear the field
      float sat = wave > 1e-4 ? 2.4 * (1.0 - exp(-wave / 2.4)) / wave : 1.0;
      wave *= sat; push *= sat;
      mv.xy += push * 0.010 * -mv.z;
      // hovering a cluster draws the whole sky toward it: nearer stars travel further, with a slight swirl
      float gather = 0.0;
      if (uFocus.z > 0.001) {
        vec2 fd = uFocus.xy - ndc;
        float fdist = length(fd * vec2(uAspect, 1.0));
        gather = uFocus.z * (0.16 + 0.2 * aSeed) * smoothstep(2.8, 0.05, fdist);
        vec2 dn = fd * gather + vec2(-fd.y, fd.x) * gather * 0.22;
        mv.x += dn.x * -mv.z / projectionMatrix[0][0];
        mv.y += dn.y * -mv.z / projectionMatrix[1][1];
      }
      gl_Position = projectionMatrix * mv;
      float tw = 0.62 + 0.38 * sin(uTime * (0.35 + aSeed * 1.4) + aSeed * 61.0);
      float depthFade = smoothstep(140.0, 30.0, -mv.z) * smoothstep(0.6, 3.0, -mv.z);
      vColor = mix(aColor, vec3(1.0), m * 0.4);
      float px = aSize * uPixel * (1.0 + m * 0.35) * (24.0 / -mv.z);
      float ps = clamp(px, 1.2, 1.9 * uPixel);
      gl_PointSize = ps;
      vAlpha = tw * depthFade * uFade * (1.0 + m * 0.9 + wave * 1.6 + gather * 1.4) * min(1.0, px / ps);
    }`;
  const pointFrag = /* glsl */ `
    varying vec3 vColor; varying float vAlpha;
    void main(){
      float r = length(gl_PointCoord - 0.5);
      float a = 1.0 - smoothstep(0.3, 0.5, r);   // a crisp dot with a soft edge, no blur halo
      gl_FragColor = vec4(vColor, a * vAlpha);
    }`;
  function pointsMaterial(extra = {}) {
    return new THREE.ShaderMaterial({
      uniforms: { ...uniforms, ...extra },
      vertexShader: pointVert,
      fragmentShader: pointFrag,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
  }
  function pointCloud(count, place) {
    const pos = new Float32Array(count * 3), col = new Float32Array(count * 3);
    const size = new Float32Array(count), seed = new Float32Array(count);
    const c = new THREE.Color();
    for (let i = 0; i < count; i++) {
      const p = place(i, c);
      pos.set(p.xyz, i * 3);
      col.set([c.r, c.g, c.b], i * 3);
      size[i] = p.size;
      seed[i] = p.seed;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('aColor', new THREE.BufferAttribute(col, 3));
    g.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
    g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
    return new THREE.Points(g, pointsMaterial());
  }

  const SILVER = new THREE.Color('#c4c8d2'), PORCELAIN = new THREE.Color('#f5f4f0');
  const VIOLET = new THREE.Color('#8a76b0'), NAVY = new THREE.Color('#4a6090');

  // deep starfield: a big shell + a nearer band for parallax
  {
    const r = rng(7331), n = lowPower ? 5200 : 12000;
    const stars = pointCloud(n, (i, c) => {
      const near = i < n * 0.22;
      const rad = near ? 8 + r() * 22 : 35 + r() * 75;
      const u = r() * 2 - 1, th = r() * Math.PI * 2, s = Math.sqrt(1 - u * u);
      const tint = r();
      c.copy(PORCELAIN).lerp(tint < 0.1 ? VIOLET : tint < 0.2 ? NAVY : SILVER, tint < 0.2 ? 0.55 : 0.25);
      const big = r() < 0.03;
      return { xyz: [rad * s * Math.cos(th), rad * u * 0.75, rad * s * Math.sin(th) - (near ? 4 : 10)], size: big ? 1.5 + r() * 0.8 : 0.45 + r() * 0.75, seed: r() };
    });
    starLayer.add(stars);
  }

  // long-exposure star trails: arcs around a pole beyond the upper right.
  // The exposure builds after load (uArc grows), then keeps turning, slowly but visibly.
  uniforms.uArc = { value: 0 };
  {
    const r = rng(6060), n = lowPower ? 160 : 320, S = 48;
    const verts = n * S * 2;
    const pos = new Float32Array(verts * 3), aT = new Float32Array(verts), aRad = new Float32Array(verts), aAng = new Float32Array(verts), aBr = new Float32Array(verts);
    let v = 0;
    for (let i = 0; i < n; i++) {
      const rad = 2.5 + Math.sqrt(r()) * 58, ang = r() * Math.PI * 2, z = (r() - 0.5) * 3;
      const br = r() < 0.15 ? 0.6 + r() * 0.4 : 0.18 + r() * 0.3;
      for (let j = 0; j < S; j++) {
        for (const tt of [j / S, (j + 1) / S]) {
          pos[v * 3 + 2] = z; aT[v] = tt; aRad[v] = rad; aAng[v] = ang; aBr[v] = br; v++;
        }
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('aT', new THREE.BufferAttribute(aT, 1));
    g.setAttribute('aRad', new THREE.BufferAttribute(aRad, 1));
    g.setAttribute('aAng', new THREE.BufferAttribute(aAng, 1));
    g.setAttribute('aBr', new THREE.BufferAttribute(aBr, 1));
    const mat = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: /* glsl */ `
        attribute float aT, aRad, aAng, aBr; uniform float uTime, uArc, uFade; varying float vA;
        void main(){
          float a = aAng + uTime * 0.032 - aT * uArc;   // turns quietly: one revolution in ~3 min
          vec4 mv = modelViewMatrix * vec4(cos(a) * aRad, sin(a) * aRad, position.z, 1.0);
          vA = aBr * pow(1.0 - aT, 1.6) * uFade * smoothstep(150.0, 40.0, -mv.z);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `varying float vA; void main(){ gl_FragColor = vec4(vec3(0.86, 0.87, 0.92), vA * 0.8); }`,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    });
    const trails = new THREE.LineSegments(g, mat);
    trails.frustumCulled = false;
    const pole = new THREE.Group();
    pole.position.set(30, 20, -40);
    pole.lookAt(0, 0, 17);
    pole.add(trails);
    starLayer.add(pole);
  }

  // galaxy dust: a tilted, slowly turning spiral disc around About
  const galaxy = new THREE.Group();
  galaxy.rotation.set(-1.18, 0, 0.32);
  world.add(galaxy);
  {
    const r = rng(9091), n = lowPower ? 7000 : 16000, arms = 3;
    const dust = pointCloud(n, (i, c) => {
      const arm = i % arms;
      const t = Math.pow(r(), 0.7);
      const rad = 1.2 + t * 15;
      const ang = arm * ((Math.PI * 2) / arms) + Math.log(rad) * 2.1 + (r() - 0.5) * (0.9 - t * 0.4);
      const scatter = (r() - 0.5) * (0.6 + t * 1.8);
      const x = Math.cos(ang) * rad + scatter, z = Math.sin(ang) * rad + (r() - 0.5) * (0.6 + t * 1.8);
      const y = (r() + r() + r() - 1.5) * (0.5 - t * 0.25);
      c.copy(PORCELAIN).lerp(SILVER, t).lerp(r() < 0.5 ? VIOLET : NAVY, Math.min(1, t * 0.9) * 0.75);
      return { xyz: [x, y, z], size: 0.4 + r() * 0.55 + (t < 0.1 ? 0.25 : 0), seed: r() };
    });
    galaxy.add(dust);
  }

  // nebula: soft navy / violet clouds far behind
  {
    const r = rng(404);
    const tints = ['#2b3a63', '#3d3060', '#24304f', '#4a3c6e', '#33405e', '#1f2a46'];
    tints.forEach((hex, i) => {
      const m = new THREE.SpriteMaterial({ map: cloudTexture(100 + i * 13), color: hex, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
      m.userData.target = 0.38 + r() * 0.3;
      const s = new THREE.Sprite(m);
      const a = (i / tints.length) * Math.PI * 2 + r();
      s.position.set(Math.cos(a) * (14 + r() * 14), Math.sin(a) * (7 + r() * 6), -26 - r() * 18);
      s.scale.setScalar(38 + r() * 30);
      s.material.rotation = r() * Math.PI;
      nebulaLayer.add(s);
    });
  }

  // ---------- signature: darkroom light beam + floating dust (home only) ----------
  // One beam from the upper right, falling toward "Through My Lens". Dust is barely
  // there outside the beam; the cursor works like a small torch.
  scene.add(camera); // beam + dust ride with the camera (screen space, no parallax)
  const beamGLSL = /* glsl */ `
    uniform float uAspect;
    float beam(vec2 uv){
      vec2 p = vec2(uv.x * uAspect, uv.y);
      vec2 o = vec2(0.80 * uAspect, 1.14);
      vec2 tgt = vec2(0.24 * uAspect, 0.20);
      vec2 dir = normalize(tgt - o);
      vec2 v = p - o;
      float along = dot(v, dir);
      float across = abs(v.x * dir.y - v.y * dir.x);
      float len = length(tgt - o);
      float w = 0.045 + max(along, 0.0) * 0.12;
      float core = exp(-pow(across / w, 2.0));
      float fade = smoothstep(0.0, 0.3, along) * (1.0 - smoothstep(len * 0.7, len * 1.3, along));
      return core * fade;
    }`;
  {
    const mat = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: `void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }`,
      fragmentShader: beamGLSL + /* glsl */ `
        uniform vec2 uRes; uniform float uTime, uHome, uFade;
        void main(){
          vec2 uv = gl_FragCoord.xy / uRes;
          float b = beam(uv);
          float breathe = 0.88 + 0.12 * sin(uTime * 0.21);
          float streak = 0.9 + 0.1 * sin((uv.x * 1.7 + uv.y) * 23.0 + uTime * 0.03);
          float a = b * 0.075 * breathe * streak * uHome * uFade;
          gl_FragColor = vec4(vec3(1.0, 0.975, 0.94), a);
        }`,
      transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending,
    });
    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat);
    quad.frustumCulled = false;
    quad.renderOrder = 10;
    camera.add(quad);
  }
  {
    const r = rng(2718), n = lowPower ? 110 : 220;
    const pos = new Float32Array(n * 3), vel = new Float32Array(n * 2), seed = new Float32Array(n), size = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      pos[i * 3] = r(); pos[i * 3 + 1] = r(); pos[i * 3 + 2] = -(2.6 + Math.pow(r(), 0.8) * 7.5);
      const a = r() * Math.PI * 2, sp = 0.0015 + r() * 0.0035; // screen-widths per second: very slow
      vel[i * 2] = Math.cos(a) * sp; vel[i * 2 + 1] = Math.sin(a) * sp - 0.0008; // a faint settling
      seed[i] = r();
      size[i] = 0.7 + r() * 0.8;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('aVel', new THREE.BufferAttribute(vel, 2));
    g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
    g.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
    const mat = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: beamGLSL + /* glsl */ `
        attribute vec2 aVel; attribute float aSeed, aSize;
        uniform float uTime, uPixel, uMouseOn, uHome, uTan, uFade; uniform vec2 uMouse;
        varying float vA, vSoft;
        void main(){
          float z = position.z;
          float hh = uTan * -z, hw = hh * uAspect;
          vec2 wobble = 0.012 * vec2(sin(uTime * 0.13 + aSeed * 20.0), cos(uTime * 0.11 + aSeed * 31.0));
          vec2 q = fract(position.xy + aVel * uTime + wobble);
          vec2 e = smoothstep(0.0, 0.08, q) * smoothstep(1.0, 0.92, q);
          vec4 mv = modelViewMatrix * vec4((q.x * 2.0 - 1.0) * hw, (q.y * 2.0 - 1.0) * hh, z, 1.0);
          vec4 clip = projectionMatrix * mv;
          vec2 ndc = clip.xy / clip.w;
          float b = beam(ndc * 0.5 + 0.5);
          float md = length((ndc - uMouse) * vec2(uAspect, 1.0));
          float m = exp(-pow(md / 0.2, 2.0)) * uMouseOn;
          float glint = 0.65 + 0.35 * sin(uTime * (0.25 + aSeed * 0.5) + aSeed * 50.0);
          float near = smoothstep(-5.0, -2.8, z);
          vA = (0.02 + b * 0.55 * glint + m * 0.5) * e.x * e.y * uHome * uFade * (1.0 - near * 0.45);
          vSoft = near;
          gl_PointSize = min(aSize * uPixel * (1.0 + m * 0.25), 2.0 * uPixel);
          gl_Position = clip;
        }`,
      fragmentShader: /* glsl */ `
        varying float vA, vSoft;
        void main(){
          float r = length(gl_PointCoord - 0.5);
          float a = 1.0 - smoothstep(0.3, 0.5, r);   // crisp specks
          gl_FragColor = vec4(vec3(1.0, 0.975, 0.94), a * vA);
        }`,
      transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending,
    });
    const dust = new THREE.Points(g, mat);
    dust.frustumCulled = false;
    dust.renderOrder = 11;
    camera.add(dust);
  }

  // ---------- section nodes ----------
  const DEPTH = { about: 0, work: -2.8, music: 1.3, lens: 2.1, curiosities: -5.2, connect: -3.6 };
  const nodes = {};
  SITE.sections.forEach((s, idx) => {
    const r = rng(941 + idx * 47);
    const size = s.size || 1;
    const quiet = s.status === 'placeholder';
    const g = new THREE.Group();
    const tilt = new THREE.Group();
    tilt.rotation.set(1.05 + r() * 0.35, r() * 0.6, (r() - 0.5) * 0.4);
    g.add(tilt);

    const core = new THREE.Sprite(new THREE.SpriteMaterial({ map: texStar, color: quiet ? '#c2b8d8' : '#f6f4ee', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    core.scale.setScalar(0.95 * size);
    core.material.rotation = (r() - 0.5) * 0.25;
    // the halo is now an engraved dial that faces the viewer, not a glow
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: themedTexture(s.id, 300 + idx * 17), color: s.id === 'music' ? '#c3b6e2' : s.id === 'connect' ? '#adbde0' : '#d4d7e2', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
    halo.scale.setScalar(1.9 * size);
    halo.material.rotation = s.id === 'about' ? 0 : r() * Math.PI;   // the compass keeps north up
    g.add(halo, core);

    // island contours → irregular orbit rings
    const rings = [];
    // armillary orbits: two clean ellipses at different inclinations, one dashed
    for (let j = 0; j < 2; j++) {
      const pts = [];
      const rad = (j === 0 ? 1.05 : 1.4) * size, ecc = j === 0 ? 1.0 : 0.82;
      for (let k = 0; k < 64; k++) {
        const a = (k / 64) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(a) * rad, 0, Math.sin(a) * rad * ecc));
      }
      const curve = new THREE.CatmullRomCurve3(pts, true, 'centripetal');
      const geo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(240));
      const mat = j === 1
        ? new THREE.LineDashedMaterial({ color: '#c4c8d2', dashSize: 0.05 * size, gapSize: 0.07 * size, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })
        : new THREE.LineBasicMaterial({ color: '#c4c8d2', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
      const line = new THREE.LineLoop(geo, mat);
      if (j === 1) { line.computeLineDistances(); line.rotation.set(0.5 + r() * 0.3, 0, -0.35 + r() * 0.2); }
      line.userData = { base: (j === 0 ? 0.2 : 0.16) * (quiet ? 0.6 : 1), speed: (r() - 0.5) * 0.05, curve };
      tilt.add(line);
      rings.push(line);
    }
    // a small satellite riding the outer ring
    const moon = new THREE.Sprite(new THREE.SpriteMaterial({ map: texStar, color: '#e8e9f0', transparent: true, opacity: 0.7, depthWrite: false, blending: THREE.AdditiveBlending }));
    moon.scale.setScalar(0.32);
    tilt.add(moon);

    world.add(g);
    nodes[s.id] = { s, g, tilt, core, halo, rings, moon, phase: r() * 10, hover: 0, dim: 0, size, quiet };
  });

  // ---------- relations: curved, flowing lines ----------
  const lineVert = /* glsl */ `
    attribute float aT; varying float vT; varying float vDepth;
    void main(){ vT = aT; vec4 mv = modelViewMatrix * vec4(position,1.0); vDepth = -mv.z; gl_Position = projectionMatrix * mv; }`;
  const lineFrag = /* glsl */ `
    uniform float uTime, uActive, uDim, uFade, uDir; varying float vT; varying float vDepth;
    void main(){
      float t = uDir > 0.5 ? vT : 1.0 - vT;
      float dash = smoothstep(0.35, 0.5, fract(t * 46.0 - uTime * 0.25));
      float base = 0.10 * dash;
      float head = fract(uTime * 0.28);
      float pulse = exp(-pow((t - head) * 14.0, 2.0)) * 0.9;
      float a = mix(base, 0.32 + pulse, uActive) * (1.0 - uDim * 0.65);
      a *= smoothstep(40.0, 8.0, vDepth) * uFade;
      gl_FragColor = vec4(mix(vec3(0.72,0.74,0.82), vec3(1.0), uActive * pulse), a);
    }`;
  const relations = [];
  {
    const seen = new Set();
    SITE.sections.forEach((s) => (s.relations || []).forEach((id) => {
      const key = [s.id, id].sort().join('|');
      if (seen.has(key) || !nodes[id]) return;
      seen.add(key);
      const N = 96;
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3));
      const t = new Float32Array(N);
      for (let i = 0; i < N; i++) t[i] = i / (N - 1);
      geo.setAttribute('aT', new THREE.BufferAttribute(t, 1));
      const mat = new THREE.ShaderMaterial({
        uniforms: { uTime: uniforms.uTime, uFade: uniforms.uFade, uActive: { value: 0 }, uDim: { value: 0 }, uDir: { value: 1 } },
        vertexShader: lineVert, fragmentShader: lineFrag, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      });
      const line = new THREE.Line(geo, mat);
      world.add(line);
      relations.push({ a: s.id, b: id, line, N, active: 0 });
    }));
  }
  const tmpA = new THREE.Vector3(), tmpB = new THREE.Vector3(), tmpC = new THREE.Vector3();
  function rebuildRelations() {
    relations.forEach((rel) => {
      tmpA.copy(nodes[rel.a].g.position);
      tmpB.copy(nodes[rel.b].g.position);
      const mid = tmpC.copy(tmpA).add(tmpB).multiplyScalar(0.5);
      const dist = tmpA.distanceTo(tmpB);
      mid.y += dist * 0.12;
      mid.z += dist * 0.18;
      const curve = new THREE.QuadraticBezierCurve3(tmpA.clone(), mid.clone(), tmpB.clone());
      const arr = rel.line.geometry.attributes.position.array;
      for (let i = 0; i < rel.N; i++) {
        const p = curve.getPoint(i / (rel.N - 1));
        arr[i * 3] = p.x; arr[i * 3 + 1] = p.y; arr[i * 3 + 2] = p.z;
      }
      rel.line.geometry.attributes.position.needsUpdate = true;
      rel.line.geometry.computeBoundingSphere();
    });
  }

  // ---------- layout: place nodes where the HTML map expects them, at real depth ----------
  let mapEl = null;
  const HOME_POS = new THREE.Vector3(0, 0.5, 17), HOME_TARGET = new THREE.Vector3(0, 0, 0);
  function setHomeCam() {
    homeCam.aspect = innerWidth / innerHeight;
    homeCam.fov = camera.fov;
    homeCam.position.copy(HOME_POS);
    homeCam.lookAt(HOME_TARGET);
    homeCam.updateProjectionMatrix();
    homeCam.updateMatrixWorld();
  }
  function layout() {
    setHomeCam();
    const small = isSmall();
    const rect = mapEl ? mapEl.getBoundingClientRect() : { left: 0, top: 0, width: innerWidth, height: innerHeight };
    const scrollY = window.scrollY || 0;
    SITE.sections.forEach((s) => {
      const p = small ? s.mobile : s.desktop;
      const sx = rect.left + (p[0] / 100) * rect.width;
      const sy = rect.top + scrollY + (p[1] / 100) * rect.height;
      const v = new THREE.Vector3((sx / innerWidth) * 2 - 1, -(sy / innerHeight) * 2 + 1, 0.5).unproject(homeCam);
      const dir = v.sub(homeCam.position).normalize();
      const z = (DEPTH[s.id] ?? 0) * (small ? 0.55 : 1);
      const t = (z - homeCam.position.z) / dir.z;
      nodes[s.id].g.position.copy(homeCam.position).addScaledVector(dir, t);
    });
    rebuildRelations();
    dirty = true;
  }

  // ---------- camera rig ----------
  const cam = { pos: new THREE.Vector3(0, 2.5, 34), target: new THREE.Vector3(0, 0, 0) };
  let goal = { pos: HOME_POS.clone(), target: HOME_TARGET.clone() };
  let tween = null;
  let view = 'home', pageId = null, hoverId = null, flying = false, focusS = 0;
  const focusV = new THREE.Vector3(), focusT = new THREE.Vector2(), focusP = new THREE.Vector2();
  let motionOff = document.documentElement.classList.contains('reduce');
  const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

  function moveTo(next, dur, done) {
    if (motionOff || dur <= 0) {
      cam.pos.copy(next.pos); cam.target.copy(next.target); goal = next; tween = null;
      dirty = true; done && done();
      return;
    }
    tween = { fromPos: cam.pos.clone(), fromTarget: cam.target.clone(), next, start: performance.now(), dur, done };
    goal = next;
  }
  function pagePose(id) {
    const n = nodes[id];
    if (!n) return { pos: HOME_POS.clone().add(new THREE.Vector3(0, 0, 4)), target: HOME_TARGET.clone() };
    const p = n.g.position.clone();
    if (isSmall()) return { pos: p.clone().add(new THREE.Vector3(0.2, 1.2, 7.5)), target: p.clone().add(new THREE.Vector3(0, -2.2, 0)) };
    return { pos: p.clone().add(new THREE.Vector3(-1.4, 0.7, 6.2)), target: p.clone().add(new THREE.Vector3(-3.1, -0.2, 0)) };
  }

  // ---------- pointer ----------
  const pointer = { x: 0, y: 0, tx: 0, ty: 0, on: 0, ton: 0 };
  addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    pointer.tx = (e.clientX / innerWidth) * 2 - 1;
    pointer.ty = -(e.clientY / innerHeight) * 2 + 1;
    pointer.ton = 1;
    dirty = true;
  }, { passive: true });
  document.addEventListener('pointerleave', () => { pointer.ton = 0; });
  addEventListener('blur', () => { pointer.ton = 0; });

  // ---------- resize / scroll ----------
  function resize() {
    renderer.setSize(innerWidth, innerHeight, false);
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    uniforms.uAspect.value = camera.aspect;
    renderer.getDrawingBufferSize(uniforms.uRes.value);
    if (view === 'home') layout();
    else if (view === 'page') { layoutSilently(); goal = pagePose(pageId); if (!tween) { cam.pos.copy(goal.pos); cam.target.copy(goal.target); } }
    dirty = true;
  }
  function layoutSilently() { if (!Object.values(nodes).some((n) => n.g.position.lengthSq() > 0)) layout(); }
  addEventListener('resize', resize);
  let mapObserver = null;

  // ---------- label projection ----------
  const proj = new THREE.Vector3();
  function placeLabels() {
    if (!mapEl || !mapEl.isConnected) return;
    const rect = mapEl.getBoundingClientRect();
    const camDist = camera.position.length();
    Object.values(nodes).forEach((n) => {
      if (!n.el || !n.el.isConnected) n.el = mapEl.querySelector(`.node[data-id="${n.s.id}"]`);
      if (!n.el) return;
      n.g.getWorldPosition(proj);
      const depth = camera.position.distanceTo(proj);
      proj.project(camera);
      const x = (proj.x * 0.5 + 0.5) * innerWidth - rect.left;
      const y = (-proj.y * 0.5 + 0.5) * innerHeight - rect.top;
      const k = THREE.MathUtils.clamp(camDist / depth, 0.82, 1.14);
      n.el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) translate(-50%,-50%)`;
      n.el.style.setProperty('--depth', THREE.MathUtils.clamp((k - 0.82) / 0.32, 0, 1).toFixed(2));
    });
  }

  // ---------- frame loop ----------
  let dirty = true, last = performance.now(), running = true, fadeIn = 0, rafId = 0;
  const lerp = THREE.MathUtils.lerp;
  let slow = 1 / 60, lastDrop = performance.now();
  function frame(now) {
    if (!running) return;
    rafId = requestAnimationFrame(frame);
    const tNow = performance.now();
    const raw = (tNow - last) / 1000;
    const dt = THREE.MathUtils.clamp(raw, 0, 0.05);
    last = tNow;
    // if this machine can't keep up (slower than ~40 fps for two seconds), render at a lower resolution
    if (raw < 0.25 && !motionOff) {
      slow = slow * 0.97 + raw * 0.03;
      if (slow > 0.025 && tNow - lastDrop > 2000 && renderer.getPixelRatio() > 1) {
        renderer.setPixelRatio(Math.max(1, renderer.getPixelRatio() - 0.5));
        uniforms.uPixel.value = renderer.getPixelRatio();
        lastDrop = tNow; slow = 1 / 60; resize();
      }
    }
    const animate = !motionOff;
    if (!animate && !dirty && !tween) return;
    dirty = false;
    const k = animate ? 1 - Math.pow(0.001, dt) : 1; // frame-rate independent smoothing

    if (animate) uniforms.uTime.value += dt;
    fadeIn = animate ? Math.min(1, fadeIn + dt * 0.7) : 1;
    uniforms.uFade.value = fadeIn;
    uniforms.uArc.value = animate ? Math.min(1.0, uniforms.uArc.value + dt * 0.045) : 0.7; // exposure builds over ~20s

    // pointer smoothing
    pointer.x = lerp(pointer.x, pointer.tx, k * 0.6);
    pointer.y = lerp(pointer.y, pointer.ty, k * 0.6);
    pointer.on = lerp(pointer.on, animate && view === 'home' ? pointer.ton : 0, k * 0.4);
    uniforms.uMouse.value.set(pointer.x, pointer.y);
    uniforms.uMouseOn.value = pointer.on;
    uniforms.uHome.value = lerp(uniforms.uHome.value, view === 'home' && !flying ? 1 : 0, animate ? k * 0.12 : 1);

    // world tilt follows the pointer (map only), plus a slow idle drift
    const t = uniforms.uTime.value;
    const follow = view === 'home' && animate ? 1 : 0.25 * (animate ? 1 : 0);
    const ry = (pointer.x * 0.16 + Math.sin(t * 0.05) * 0.05) * follow;
    const rx = (-pointer.y * 0.08 + Math.cos(t * 0.04) * 0.025) * follow;
    world.rotation.y = lerp(world.rotation.y, ry, k * 0.35);
    world.rotation.x = lerp(world.rotation.x, rx, k * 0.35);
    starLayer.rotation.y = world.rotation.y * 0.45 + t * 0.004;
    starLayer.rotation.x = world.rotation.x * 0.45;
    nebulaLayer.rotation.y = world.rotation.y * 0.18;
    nebulaLayer.rotation.x = world.rotation.x * 0.18;
    galaxy.rotation.y = t * 0.012;

    // camera
    if (tween) {
      const p = THREE.MathUtils.clamp((performance.now() - tween.start) / tween.dur, 0, 1);
      const e = ease(p);
      cam.pos.lerpVectors(tween.fromPos, tween.next.pos, e);
      cam.target.lerpVectors(tween.fromTarget, tween.next.target, e);
      if (p >= 1) { const d = tween.done; tween = null; d && d(); }
    } else {
      cam.pos.lerp(goal.pos, k * 0.08);
      cam.target.lerp(goal.target, k * 0.08);
    }
    camera.position.copy(cam.pos);
    if (animate) {
      camera.position.x += Math.sin(t * 0.07) * 0.18;
      camera.position.y += Math.cos(t * 0.09) * 0.12;
      if (view === 'page') camera.position.z += Math.min(window.scrollY, 2400) * 0.0012;
    }
    camera.lookAt(cam.target);

    // stars gather toward the hovered cluster, and drift home when the pointer leaves
    // the gathering point glides from cluster to cluster instead of jumping; strength eases in and out slowly
    const fN = hoverId && nodes[hoverId];
    if (fN) { camera.updateMatrixWorld(); const fp = fN.g.getWorldPosition(focusV).project(camera); focusT.set(fp.x, fp.y); }
    if (focusS < 0.02) focusP.copy(focusT);                       // nothing gathered yet: start right at the cluster
    else focusP.lerp(focusT, animate ? 1 - Math.exp(-dt * 1.5) : 1);
    focusS = lerp(focusS, fN && animate ? 1 : 0, animate ? 1 - Math.exp(-dt * (fN ? 1.3 : 0.9)) : 1);
    uniforms.uFocus.value.set(focusP.x, focusP.y, focusS * focusS * (3 - 2 * focusS));

    // nodes
    Object.values(nodes).forEach((n) => {
      const isHover = hoverId === n.s.id;
      const related = hoverId && (n.s.relations || []).includes(hoverId);
      n.hover = lerp(n.hover, isHover ? 1 : 0, animate ? k * 0.25 : 1);
      n.dim = lerp(n.dim, hoverId && !isHover && !related ? 1 : 0, animate ? k * 0.2 : 1);
      const breathe = animate ? 0.5 + 0.5 * Math.sin(t * (Math.PI * 2 / 5.5) + n.phase) : 0.5;
      const cs = n.size * (0.85 + breathe * 0.1 + n.hover * 0.35);
      n.core.scale.setScalar(cs);
      n.core.material.opacity = (n.quiet ? 0.7 : 1) * (1 - n.dim * 0.45) * fadeIn;
      n.halo.material.opacity = (0.24 + breathe * 0.05 + n.hover * 0.45) * (n.quiet ? 0.6 : 1) * (1 - n.dim * 0.65) * fadeIn;
      n.halo.scale.setScalar(1.9 * n.size * (1 + n.hover * 0.12));
      if (animate && n.s.id !== 'about') n.halo.material.rotation += dt * (0.012 + n.hover * 0.05);
      n.tilt.rotation.y += animate ? dt * (0.03 + n.hover * 0.12) : 0;
      n.rings.forEach((ring, j) => {
        ring.material.opacity = (ring.userData.base * (1 + n.hover * 1.8)) * (1 - n.dim * 0.6) * fadeIn;
        const sc = 1 + n.hover * (0.08 + j * 0.05);
        ring.scale.setScalar(sc);
        if (animate) ring.rotation.y += dt * ring.userData.speed;
      });
      const outer = n.rings[n.rings.length - 1];
      outer.userData.curve.getPointAt((t * 0.02 + n.phase) % 1, n.moon.position);
      n.moon.position.applyEuler(outer.rotation).multiplyScalar(outer.scale.x);
      n.moon.material.opacity = (0.35 + n.hover * 0.6) * (1 - n.dim * 0.6) * fadeIn;
      n.g.position.y += 0; // positions are fixed by layout
    });

    // relations
    relations.forEach((rel) => {
      const on = hoverId && (rel.a === hoverId || rel.b === hoverId) ? 1 : 0;
      rel.active = lerp(rel.active, on, animate ? k * 0.25 : 1);
      rel.line.material.uniforms.uActive.value = rel.active;
      rel.line.material.uniforms.uDim.value = hoverId && !on ? 1 : 0;
      rel.line.material.uniforms.uDir.value = rel.b === hoverId ? 0 : 1; // flow outward from hovered node
    });

    // nebula fade-in
    nebulaLayer.children.forEach((s) => { s.material.opacity = lerp(s.material.opacity, s.material.userData.target * (view === 'home' ? 1 : 0.7), animate ? k * 0.05 : 1); });

    renderer.render(scene, camera);
    if (view === 'home') placeLabels();
  }

  document.addEventListener('visibilitychange', () => {
    // one frame loop only: drop the frame that was queued before the tab was hidden, then start afresh
    if (document.hidden) { running = false; cancelAnimationFrame(rafId); }
    else if (!running) { running = true; last = performance.now(); cancelAnimationFrame(rafId); rafId = requestAnimationFrame(frame); }
  });

  function setView(v, id) {
    const prev = view;
    view = v;
    pageId = id || null;
    document.documentElement.classList.toggle('u-home', v === 'home');
    document.documentElement.classList.toggle('u-page', v === 'page');
    document.documentElement.classList.toggle('u-index', v === 'index');
    veil.classList.remove('on');
    flying = false;
    hoverId = null;
    if (v === 'page') {
      layoutSilently();
      moveTo(pagePose(id), prev === 'page' ? 1100 : 900);
    } else if (v === 'index') {
      moveTo({ pos: HOME_POS.clone().add(new THREE.Vector3(0, 1.5, 6)), target: HOME_TARGET.clone() }, 900);
    }
    dirty = true;
  }

  // ---------- public API (used by app.js) ----------
  window.Universe = {
    attachMap(el) {
      mapEl = el;
      mapObserver?.disconnect();
      mapObserver = new ResizeObserver(() => layout());
      mapObserver.observe(el);
      const prev = view;
      setView('home');
      layout();
      Object.values(nodes).forEach((n) => (n.el = null));
      // arriving from a section: pull back out to the map
      moveTo({ pos: HOME_POS.clone(), target: HOME_TARGET.clone() }, prev === 'home' && !tween && fadeIn > 0 ? 0 : prev === 'home' ? 2200 : 900);
      placeLabels();
    },
    setView,
    hover(id) { hoverId = id || null; dirty = true; },
    ripple(clientX, clientY, amp = 1) {
      if (motionOff) return;
      // reuse the oldest of the four slots; the others keep running untouched
      const slots = uniforms.uWaves.value;
      const slot = slots.reduce((o, w) => (w.z < o.z ? w : o), slots[0]);
      slot.set((clientX / innerWidth) * 2 - 1, -((clientY / innerHeight) * 2 - 1), uniforms.uTime.value, amp);
      dirty = true;
    },
    flyTo(id, done) {
      const n = nodes[id];
      if (!n || motionOff) { done(); return; }
      hoverId = id;
      const wp = n.g.getWorldPosition(new THREE.Vector3());
      const dir = camera.position.clone().sub(wp).normalize();
      veil.classList.add('on');
      flying = true;
      moveTo({ pos: wp.clone().addScaledVector(dir, 1.4), target: wp }, 680, done);
    },
    setMotion(off) {
      motionOff = !!off;
      if (motionOff && tween) { const d = tween.done; cam.pos.copy(tween.next.pos); cam.target.copy(tween.next.target); tween = null; d && d(); }
      dirty = true;
    },
    ready: true,
  };

  // app.js may have drawn the page already (it stops waiting for this module after a few seconds on slow
  // connections). Pick up whatever is on screen now, so a late start still turns into the 3D view.
  const drawnMap = document.querySelector('.map');
  if (drawnMap) window.Universe.attachMap(drawnMap);
  else {
    const m = location.hash.match(/^#\/([\w-]+)/);
    if (m && nodes[m[1]]) setView('page', m[1]);
    else if (document.querySelector('.sommaire')) setView('index');
  }

  resize();
  rafId = requestAnimationFrame(frame);
})();
