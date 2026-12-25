/* Sound — real recorded instruments, kept quiet and short, plus a soft night-sky soundtrack.

   · Clicking anywhere plays one piano note from a pentatonic scale (C D E G A): left is low, right is high.
   · Every nebula on the home map has its own instrument, heard when you click it and when the pointer
     touches it:
       Curiosities → handpan        Through My Lens → harp       About → morin khuur (马头琴)
       Selected Work → drum kit     Felis → music box            Music → bass guitar
       Connect → glass harmonica
   · Browsers keep a page silent until the visitor's first click or key press. That first gesture plays
     its note, and the background music then fades in slowly.
   · The ♪ button turns all of it on and off (remembered in localStorage).

   Samples: piano, double bass, harp, cello, electric bass from tonejs-instruments (CC-BY 3.0);
   drums from the Tone.js audio repo. Handpan, music box and glass harmonica are synthesised here.

   To use a recorded track as the background music instead of the generated one, put the file in
   src/music/ and set BGM_FILE below, e.g. 'music/night.mp3'. It loops and fades in the same way. */
(function () {
  const AC = window.AudioContext || window.webkitAudioContext;
  const DATA = window.SL_SAMPLES;
  if (!AC || !DATA) return;

  const BGM_ON = false;         // background music is switched off for now; set true to bring it back
  const BGM_FILE = '';          // '' → the generated soundtrack below
  const BGM_LEVEL = 0.4;        // background music loudness, relative to the click sounds
  const BGM_FADE = 9;           // seconds to fade in

  const btn = document.getElementById('sound');
  let on = true;
  try { on = localStorage.getItem('sl-sound') !== 'off'; } catch (e) {}

  const semi = (n) => Math.pow(2, n / 12);
  const NOTE = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const hz = (name) => { const m = /^([A-G])(s?)(\d)$/.exec(name); return 440 * semi(NOTE[m[1]] + (m[2] ? 1 : 0) + (+m[3] - 4) * 12 - 9); };

  // ---------- audio graph ----------
  const ctx = new AC();
  const master = ctx.createGain(); master.gain.value = on ? 1 : 0;
  const warm = ctx.createBiquadFilter(); warm.type = 'lowpass'; warm.frequency.value = 5200;
  master.connect(warm).connect(ctx.destination);
  const fx = ctx.createGain(); fx.gain.value = 0.32;        // clicks and nebulas: deliberately soft
  fx.connect(master);
  const music = ctx.createGain(); music.gain.value = 0;     // background music, faded in later
  music.connect(master);

  // a small generated hall, shared by the music and (lightly) by the nebula instruments
  const verb = ctx.createConvolver();
  if (BGM_ON) verb.buffer = (() => {
    const len = Math.round(ctx.sampleRate * 3.2), b = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); }
    return b;
  })();
  const verbOut = ctx.createGain(); verbOut.gain.value = 0.55;
  verb.connect(verbOut).connect(master);
  // the reverb runs on the audio thread all the time, so it is only wired up when the background music is on
  if (BGM_ON) {
    const musicVerb = ctx.createGain(); musicVerb.gain.value = 0.5; music.connect(musicVerb).connect(verb);
    const fxVerb = ctx.createGain(); fxVerb.gain.value = 0.12; fx.connect(fxVerb).connect(verb);
  }

  // ---------- samples ----------
  const buffers = {};
  const loading = {};
  function load(kind) {
    if (!DATA[kind]) return Promise.resolve();
    return loading[kind] || (loading[kind] = Promise.all(Object.entries(DATA[kind]).map(async ([n, uri]) => {
      try { buffers[kind + n] = await ctx.decodeAudioData(await (await fetch(uri)).arrayBuffer()); } catch (e) {}
    })));
  }
  const ready = Promise.all([load('piano'), load('bass')]);
  let extrasRequested = false;
  function loadExtras() {          // the nebula instruments are fetched only once sound has been unlocked
    if (extrasRequested) return; extrasRequested = true;
    ['harp', 'cello', 'ebass', 'drum'].forEach(load);
  }

  function sample(kind, note, vel, t, opts = {}) {
    const b = buffers[kind + note.s]; if (!b) return null;
    const s = ctx.createBufferSource(), g = ctx.createGain();
    s.buffer = b; s.playbackRate.value = note.rate || 1;
    const atk = opts.attack || 0, hold = opts.hold ?? 1.2, rel = opts.release ?? 0.18;
    if (atk) { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vel, t + atk); } else g.gain.setValueAtTime(vel, t);
    g.gain.setTargetAtTime(0, t + hold, rel);
    s.connect(g).connect(opts.dest || fx); s.start(t); s.stop(t + hold + rel * 6);
    return s;
  }

  // ---------- click piano (unchanged character) ----------
  const PIANO = ['C4', 'D4', 'E4', 'G4', 'A4', 'C5', 'D5', 'E5', 'G5', 'A5'].map((n) => ({ s: n, rate: 1 }));
  const pick = (list, x) => list[Math.min(list.length - 1, Math.max(0, Math.floor(x * list.length)))];
  const any = (list) => list[Math.floor(Math.random() * list.length)];
  function piano(x, vel) { sample('piano', pick(PIANO, x), vel, ctx.currentTime + 0.01); }

  // ---------- synthesised voices ----------
  function partials(f, t, vel, list, dest = fx) {
    // list: [ratio, level, decay seconds, attack seconds]
    list.forEach(([ratio, lvl, dec, atk = 0.004]) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sine'; o.frequency.value = f * ratio;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vel * lvl, t + atk);
      g.gain.setTargetAtTime(0, t + atk, dec / 4);
      o.connect(g).connect(dest); o.start(t); o.stop(t + atk + dec * 1.6);
    });
  }
  function handpan(f, vel, t) {     // steel-tongue drum: warm fundamental, octave and compound fifth, a soft knock
    partials(f, t, vel, [[1, 0.55, 3.2, 0.006], [2, 0.28, 2.2, 0.005], [3, 0.12, 1.4, 0.004], [4.02, 0.04, 0.6, 0.003]]);
    const n = ctx.createBufferSource(), nb = ctx.createBuffer(1, 2048, ctx.sampleRate), d = nb.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
    const lp = ctx.createBiquadFilter(), g = ctx.createGain();
    lp.type = 'lowpass'; lp.frequency.value = 900; g.gain.value = vel * 0.18;
    n.buffer = nb; n.connect(lp).connect(g).connect(fx); n.start(t);
  }
  function musicBox(f, vel, t) {    // small comb tines: bright, quick, slightly inharmonic
    partials(f, t, vel, [[1, 0.5, 1.6, 0.002], [3.98, 0.16, 0.5, 0.001], [10.6, 0.05, 0.15, 0.001]]);
  }
  function glass(f, vel, t) {       // glass harmonica: a slow, pure swell that shimmers
    const g = ctx.createGain(), trem = ctx.createOscillator(), td = ctx.createGain();
    trem.frequency.value = 4.4; td.gain.setValueAtTime(0.035, t); td.gain.linearRampToValueAtTime(0, t + 1.4); trem.connect(td).connect(g.gain);   // a faint shimmer that settles, not a wobble
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + 0.28); g.gain.setTargetAtTime(0, t + 0.9, 0.45);
    g.connect(fx);
    [[1, 0.42], [2, 0.1], [3.01, 0.04]].forEach(([r, l]) => {
      const o = ctx.createOscillator(), og = ctx.createGain();
      o.type = 'sine'; o.frequency.value = f * r; og.gain.value = vel * l;
      o.connect(og).connect(g); o.start(t); o.stop(t + 3.6);
    });
    trem.start(t); trem.stop(t + 3.6);
  }
  function morinKhuur(note, vel, t) { // cello recordings, bowed in softly with a singer's vibrato and a nasal edge
    const s = sample('cello', note, vel * 1.15, t, { attack: 0.09, hold: 0.95, release: 0.3, dest: khuurIn });
    if (!s) return;
    const lfo = ctx.createOscillator(), depth = ctx.createGain();
    lfo.frequency.value = 5.4; depth.gain.setValueAtTime(0, t); depth.gain.linearRampToValueAtTime(14, t + 0.35);
    lfo.connect(depth).connect(s.detune); lfo.start(t); lfo.stop(t + 2.4);
  }
  const khuurIn = ctx.createBiquadFilter(); khuurIn.type = 'peaking'; khuurIn.frequency.value = 1400; khuurIn.Q.value = 1.1; khuurIn.gain.value = 5;
  khuurIn.connect(fx);

  // ---------- one instrument per nebula ----------
  const HARP = ['D4', 'A4', 'C5', 'E5', 'G5', 'D6'].map((s) => ({ s }));
  const CELLO = ['C3', 'D3', 'E3', 'G3', 'A3', 'C4'].map((s) => ({ s }));
  const EBASS = [{ s: 'E1' }, { s: 'G1' }, { s: 'As2', rate: semi(-1) }, { s: 'Cs3', rate: semi(-1) }, { s: 'E2', rate: semi(-2) }, { s: 'E2' }, { s: 'G2' }];
  const PAN = ['D3', 'A3', 'C4', 'D4', 'E4', 'G4', 'A4'].map(hz);
  const BOX = ['C6', 'D6', 'E6', 'G6', 'A6', 'C7'].map(hz);
  const GLASS = ['C5', 'D5', 'E5', 'G5', 'A5'].map(hz);
  const DRUM = (s) => ({ s });
  const NEBULA = {
    curiosities: (v, t, big) => { handpan(any(PAN), v, t); if (big) handpan(any(PAN), v * 0.55, t + 0.16); },
    lens: (v, t, big) => { if (big) { [0, 1, 2, 3].forEach((i) => sample('harp', HARP[(i * 2) % HARP.length], v * (0.9 - i * 0.12), t + i * 0.07, { hold: 2.2, release: 0.5 })); } else sample('harp', any(HARP), v, t, { hold: 2.2, release: 0.5 }); },
    about: (v, t) => morinKhuur(any(CELLO), v, t),
    work: (v, t, big) => {
      v *= 0.8;
      if (big) { sample('drum', DRUM('kick'), v * 1.1, t, { hold: 0.7 }); sample('drum', DRUM('hihat'), v * 0.5, t + 0.12, { hold: 0.3 }); sample('drum', DRUM('snare'), v * 0.85, t + 0.24, { hold: 0.6 }); }
      else sample('drum', DRUM(any(['tom1', 'tom2', 'tom3', 'hihat'])), v * 0.8, t, { hold: 0.8 });
    },
    felis: (v, t, big) => { const i = Math.floor(Math.random() * (BOX.length - 2)); musicBox(BOX[i], v, t); if (big) { musicBox(BOX[i + 1], v * 0.8, t + 0.14); musicBox(BOX[i + 2], v * 0.7, t + 0.28); } },
    music: (v, t) => sample('ebass', any(EBASS), v * 1.3, t, { hold: 1.1, release: 0.2 }),
    connect: (v, t) => glass(any(GLASS), v, t),
  };
  let lastHover = { id: null, t: 0 };
  function nebula(id, vel = 0.9, big = true) {
    const fn = NEBULA[id]; if (!fn || !on) return false;
    if (!big && ctx.state !== 'running') return false;   // hovering never unlocks sound; only a click does
    loadExtras();
    fn(vel, ctx.currentTime + 0.01, big);
    return true;
  }
  function hoverNebula(id) {      // the pointer brushing a nebula: a quieter version of its voice
    const now = performance.now();
    if (!on || ctx.state !== 'running' || (lastHover.id === id && now - lastHover.t < 450)) return;
    lastHover = { id, t: now };
    nebula(id, 0.5, false);
  }

  // ---------- background music ----------
  // A slow piece in A minor pentatonic for a night sky: bass roots, a few unhurried piano notes and a faint
  // glass pad. The progression repeats every 16 bars; the melody is re-chosen each time, so it never loops audibly.
  const BAR = 3.2;
  const CHORDS = [
    { root: { s: 'A2' }, tones: ['A4', 'C5', 'E5', 'G5', 'E4'], pad: ['A3', 'E4', 'C5'] },
    { root: { s: 'E2', rate: semi(1) }, tones: ['A4', 'C5', 'E5', 'G4', 'C4'], pad: ['F3', 'C4', 'A4'] },
    { root: { s: 'C2' }, tones: ['G4', 'C5', 'E5', 'G5', 'D5'], pad: ['C4', 'G4', 'E4'] },
    { root: { s: 'Fs2', rate: semi(1) }, tones: ['G4', 'D5', 'A4', 'D4', 'G5'], pad: ['G3', 'D4', 'A4'] },
  ];
  const PIANO_FOR = (n) => { // any natural note from the piano samples, re-pitched from the nearest recording
    const have = { C: 0, D: 2, E: 4, G: 7, A: 9 }, l = n[0], o = n.slice(-1);
    if (have[l] !== undefined) return { s: n, rate: 1 };
    if (l === 'F') return { s: 'E' + o, rate: semi(1) };
    return { s: 'A' + o, rate: semi(2) };   // B
  };
  let bgmTimer = 0, bgmNext = 0, bgmBar = 0, bgmStarted = false, bgmEl = null;
  function scheduleBar(t, bar) {
    const c = CHORDS[bar % CHORDS.length];
    sample('bass', c.root, 0.5, t, { attack: 0.02, hold: BAR * 0.9, release: 0.6, dest: music });
    // pad: three quiet sines swelling under the bar
    const pg = ctx.createGain(); pg.gain.setValueAtTime(0, t); pg.gain.linearRampToValueAtTime(0.05, t + BAR * 0.5); pg.gain.linearRampToValueAtTime(0, t + BAR * 1.15);
    pg.connect(music);
    c.pad.forEach((n) => { const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = hz(n); o.detune.value = (Math.random() - 0.5) * 8; o.connect(pg); o.start(t); o.stop(t + BAR * 1.2); });
    // melody: two to four notes, placed on the quarter-beats, never crowded
    const beats = [0, 1, 2, 3].filter(() => Math.random() < 0.55);
    if (!beats.length) beats.push(Math.random() < 0.5 ? 0 : 2);
    beats.forEach((b, i) => {
      const n = c.tones[Math.floor(Math.random() * c.tones.length)];
      const when = t + b * (BAR / 4) + (Math.random() * 0.04);
      sample('piano', PIANO_FOR(n), 0.32 + Math.random() * 0.14 - i * 0.03, when, { hold: 1.8, release: 0.7, dest: music });
    });
  }
  function bgmTick() {
    while (bgmNext < ctx.currentTime + 1.5) { scheduleBar(bgmNext, bgmBar++); bgmNext += BAR; }
  }
  function startMusic() {
    if (bgmStarted || !BGM_ON) return; bgmStarted = true;
    const t = ctx.currentTime;
    music.gain.cancelScheduledValues(t); music.gain.setValueAtTime(0, t);
    music.gain.linearRampToValueAtTime(BGM_LEVEL, t + BGM_FADE);
    if (BGM_FILE) {
      bgmEl = new Audio(BGM_FILE); bgmEl.loop = true; bgmEl.crossOrigin = 'anonymous';
      ctx.createMediaElementSource(bgmEl).connect(music);
      bgmEl.play().catch(() => {});
      return;
    }
    ready.then(() => { bgmNext = ctx.currentTime + 0.6; bgmTick(); bgmTimer = setInterval(bgmTick, 400); });
  }
  document.addEventListener('visibilitychange', () => {   // stay quiet in background tabs
    if (!bgmStarted || !on) return;
    if (document.hidden) { ctx.suspend(); bgmEl?.pause(); } else { ctx.resume().catch(() => {}); bgmEl?.play().catch(() => {}); bgmNext = Math.max(bgmNext, ctx.currentTime + 0.3); }
  });

  // ---------- unlock on the first gesture ----------
  // iPhone and iPad need three things the desktop browsers don't:
  //  · a touch only counts as permission to play when the finger lifts (touchend / click), never on
  //    pointerdown, so the unlock below also listens for those;
  //  · the context has to start a sound inside that gesture, so a one-sample silent buffer is played;
  //  · with the ring/silent switch on, Safari mutes Web Audio unless the page says it is playing media.
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
  function unlock() {
    if (ctx.state === 'running') return;
    ctx.resume().catch(() => {});
    try { const s = ctx.createBufferSource(); s.buffer = ctx.createBuffer(1, 1, 22050); s.connect(ctx.destination); s.start(0); } catch (e) {}
  }
  function wake() {
    unlock();
    loadExtras();
    if (on && !bgmStarted) setTimeout(startMusic, 700);   // the click's own note first, then the music drifts in
  }

  function paint() {
    if (!btn) return;
    btn.setAttribute('aria-pressed', String(on));
    btn.setAttribute('aria-label', on ? 'Sound on — turn off' : 'Sound off — turn on');
    btn.classList.toggle('off', !on);
  }
  paint();

  addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    const el = e.target instanceof Element ? e.target : null;
    if (el && (el.closest('#sound') || el.closest('.cc-lab') || el.closest('.mu-taste'))) return;   // the record player makes its own sound
    if (!on) return;
    wake();
    const node = el && el.closest('.node[data-id]');
    const felis = el && el.closest('.felis-hit');
    const page = (location.hash.match(/^#\/?([^/]+)/) || [])[1];   // inside a chapter, clicks play that chapter's own instrument
    const id = node ? node.dataset.id : felis ? 'felis' : (page && NEBULA[page] ? page : null);
    const asked = performance.now(), late = () => performance.now() - asked > 1000;   // samples still downloading: drop the note rather than play a pile of them later
    ready.then(() => {
      if (late()) return;
      if (id && NEBULA[id]) { loadExtras(); Promise.resolve(loading[INSTR[id]]).then(() => { if (!late()) nebula(id, 0.95, true); }); }
      else piano(e.clientX / innerWidth, 0.9);
    });
  }, true);
  addEventListener('keydown', (e) => { if (on && (e.key === 'Enter' || e.key === ' ')) wake(); }, true);
  ['touchend', 'click'].forEach((type) => addEventListener(type, () => { if (on && ctx.state !== 'running') unlock(); }, true));
  const INSTR = { lens: 'harp', about: 'cello', work: 'drum', music: 'ebass' };

  // hovering a nebula on the map
  document.addEventListener('pointerover', (e) => {
    if (e.pointerType === 'touch') return;
    const node = e.target instanceof Element && e.target.closest('.node[data-id]');
    if (!node || (e.relatedTarget instanceof Node && node.contains(e.relatedTarget))) return;
    hoverNebula(node.dataset.id);
  });

  btn?.addEventListener('click', () => {
    on = !on; paint();
    try { localStorage.setItem('sl-sound', on ? 'on' : 'off'); } catch (e) {}
    const t = ctx.currentTime;
    master.gain.cancelScheduledValues(t); master.gain.setValueAtTime(master.gain.value, t);
    master.gain.linearRampToValueAtTime(on ? 1 : 0, t + (on ? 0.05 : 0.6));
    if (on) {
      unlock();
      ready.then(() => piano(0.5, 0.6));
      if (!bgmStarted) setTimeout(startMusic, 700);
      else { bgmEl?.play().catch(() => {}); bgmNext = Math.max(bgmNext, ctx.currentTime + 0.3); }
    } else {
      setTimeout(() => { if (!on) bgmEl?.pause(); }, 700);
    }
  });

  window.SylviaSound = { nebula: (id) => nebula(id, 0.95, true), hover: hoverNebula, startMusic };
})();
