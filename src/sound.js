/* Sound — real recorded instruments, kept quiet and short.
   Piano and double-bass samples (tonejs-instruments). Clicking anywhere plays one note from a
   pentatonic scale (C D E G A): left is low, right is high. No hover sounds, nothing in the background.
   The ♪ button turns sound on and off. */
(function () {
  const AC = window.AudioContext || window.webkitAudioContext;
  const DATA = window.SL_SAMPLES;
  if (!AC || !DATA) return;
  const btn = document.getElementById('sound');
  let on = true;
  try { on = localStorage.getItem('sl-sound') !== 'off'; } catch (e) {}
  let inst = window.SOUND_INSTRUMENT || 'piano';             // 'piano' | 'bass' | 'duo'

  // the notes we play, and which recording (and how far to re-pitch it) each one uses
  const PIANO = ['C4', 'D4', 'E4', 'G4', 'A4', 'C5', 'D5', 'E5', 'G5', 'A5'].map((n) => ({ s: n, rate: 1 }));
  const BASS = [{ s: 'C2', rate: 1 }, { s: 'D2', rate: 1 }, { s: 'E2', rate: 1 }, { s: 'Fs2', rate: Math.pow(2, 1 / 12) }, { s: 'A2', rate: 1 }, { s: 'Cs3', rate: Math.pow(2, -1 / 12) }];

  const ctx = new AC();
  const out = ctx.createGain(); out.gain.value = 0.32;      // deliberately soft
  const warm = ctx.createBiquadFilter(); warm.type = 'lowpass'; warm.frequency.value = 5200;
  out.connect(warm).connect(ctx.destination);
  const buffers = {};
  const load = (kind) => Promise.all(Object.entries(DATA[kind]).map(async ([n, uri]) => {
    const buf = await (await fetch(uri)).arrayBuffer();   // works for data: URIs and for files
    buffers[kind + n] = await ctx.decodeAudioData(buf);
  }));
  const ready = Promise.all([load('piano'), load('bass')]).catch(() => {});

  function voice(kind, note, vel, t) {
    const b = buffers[kind + note.s]; if (!b) return;
    const s = ctx.createBufferSource(), g = ctx.createGain();
    s.buffer = b; s.playbackRate.value = note.rate;
    g.gain.setValueAtTime(vel, t); g.gain.setTargetAtTime(0, t + (kind === 'bass' ? 0.9 : 1.2), 0.18);
    s.connect(g).connect(out); s.start(t); s.stop(t + 2);
  }
  function play(x, vel) {
    const t = ctx.currentTime + 0.01;
    const pick = (list) => list[Math.min(list.length - 1, Math.max(0, Math.floor(x * list.length)))];
    if (inst === 'piano') voice('piano', pick(PIANO), vel, t);
    else if (inst === 'bass') voice('bass', pick(BASS), vel * 1.1, t);
    else { voice('piano', pick(PIANO), vel * 0.85, t); voice('bass', pick(BASS), vel * 0.6, t); }
  }

  function paint() {
    if (!btn) return;
    btn.setAttribute('aria-pressed', String(on));
    btn.setAttribute('aria-label', on ? 'Sound on — turn off' : 'Sound off — turn on');
    btn.classList.toggle('off', !on);
  }
  paint();

  addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || !on) return;
    if (e.target instanceof Element && (e.target.closest('#sound') || e.target.closest('.cc-lab'))) return;
    if (ctx.state === 'suspended') ctx.resume();
    ready.then(() => play(e.clientX / innerWidth, 0.9));
  }, true);

  btn?.addEventListener('click', () => {
    on = !on; paint();
    try { localStorage.setItem('sl-sound', on ? 'on' : 'off'); } catch (e) {}
    if (on) { if (ctx.state === 'suspended') ctx.resume(); ready.then(() => play(0.5, 0.6)); }
  });

  window.SylviaSound = { use(k) { inst = k; }, instruments: { piano: '钢琴', bass: '低音提琴', duo: '钢琴 + 低音提琴' } };
})();
