/**
 * Инструментальный boom-bap, синтезированный прямо в браузере.
 * Никаких внешних файлов и лицензий: кик, рабочий, хэты, бас,
 * пыльные родес-аккорды и потрескивание винила.
 *
 * Если захочешь поставить свой трек — положи mp3 в /public/audio
 * и подмени движок в components/MusicProvider.jsx.
 */

const BPM = 86;
const STEP = 60 / BPM / 4; // длительность 1/16
const SWING = 0.055;

const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);

// 4 такта: Cm9 — Fm9 — Abmaj7 — G7
const CHORDS = [
  [63, 67, 70, 74],
  [65, 68, 72, 75],
  [68, 72, 75, 79],
  [67, 71, 74, 77],
];
const ROOTS = [36, 41, 44, 43];

const KICK = [0, 10];
const KICK_ALT = [0, 7, 10];
const SNARE = [4, 12];

export function createBeat() {
  let ctx = null;
  let master = null;
  let bus = null;
  let noiseBuf = null;
  let crackle = null;
  let timer = null;
  let nextTime = 0;
  let step = 0;
  let volume = 0.6;
  let running = false;

  function ensure() {
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    ctx = new AC();

    master = ctx.createGain();
    master.gain.value = 0;

    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -18;
    comp.ratio.value = 4;
    comp.attack.value = 0.004;
    comp.release.value = 0.18;

    // «плёночный» фильтр — срезаем верх, чтобы звучало пыльно
    const tone = ctx.createBiquadFilter();
    tone.type = "lowpass";
    tone.frequency.value = 7200;
    tone.Q.value = 0.4;

    bus = ctx.createGain();
    bus.gain.value = 1;

    bus.connect(tone);
    tone.connect(comp);
    comp.connect(master);
    master.connect(ctx.destination);

    // буфер белого шума на 2 секунды
    const len = ctx.sampleRate * 2;
    noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;

    return ctx;
  }

  function noise(t, dur, hp, lp, gain) {
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    src.loop = true;
    const f1 = ctx.createBiquadFilter();
    f1.type = "highpass";
    f1.frequency.value = hp;
    const f2 = ctx.createBiquadFilter();
    f2.type = "lowpass";
    f2.frequency.value = lp;
    const g = ctx.createGain();
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    src.connect(f1);
    f1.connect(f2);
    f2.connect(g);
    g.connect(bus);
    src.start(t);
    src.stop(t + dur + 0.02);
  }

  function kick(t) {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(148, t);
    o.frequency.exponentialRampToValueAtTime(46, t + 0.13);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.95, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0008, t + 0.44);
    o.connect(g);
    g.connect(bus);
    o.start(t);
    o.stop(t + 0.5);
    // щелчок атаки
    noise(t, 0.02, 900, 6000, 0.18);
  }

  function snare(t) {
    noise(t, 0.19, 1500, 8000, 0.42);
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "triangle";
    o.frequency.setValueAtTime(196, t);
    o.frequency.exponentialRampToValueAtTime(150, t + 0.1);
    g.gain.setValueAtTime(0.28, t);
    g.gain.exponentialRampToValueAtTime(0.0008, t + 0.16);
    o.connect(g);
    g.connect(bus);
    o.start(t);
    o.stop(t + 0.2);
  }

  function hat(t, open) {
    noise(t, open ? 0.2 : 0.045, 7200, 16000, open ? 0.13 : 0.1);
  }

  function bass(t, note, dur) {
    const o = ctx.createOscillator();
    const s = ctx.createOscillator();
    const f = ctx.createBiquadFilter();
    const g = ctx.createGain();
    o.type = "triangle";
    s.type = "sine";
    o.frequency.value = midi(note);
    s.frequency.value = midi(note - 12);
    f.type = "lowpass";
    f.frequency.setValueAtTime(420, t);
    f.frequency.exponentialRampToValueAtTime(180, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.5, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    o.connect(f);
    s.connect(f);
    f.connect(g);
    g.connect(bus);
    o.start(t);
    s.start(t);
    o.stop(t + dur + 0.05);
    s.stop(t + dur + 0.05);
  }

  function rhodes(t, notes, dur, level) {
    const f = ctx.createBiquadFilter();
    f.type = "lowpass";
    f.frequency.setValueAtTime(2100, t);
    f.frequency.exponentialRampToValueAtTime(700, t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(level, t + 0.05);
    g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    f.connect(g);
    g.connect(bus);

    notes.forEach((n, i) => {
      [0, 6].forEach((detune) => {
        const o = ctx.createOscillator();
        o.type = i % 2 ? "sine" : "triangle";
        o.frequency.value = midi(n);
        o.detune.value = detune - 3;
        const og = ctx.createGain();
        og.gain.value = 0.26;
        o.connect(og);
        og.connect(f);
        o.start(t);
        o.stop(t + dur + 0.1);
      });
    });
  }

  function startCrackle() {
    if (crackle) return;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    src.loop = true;
    const hp = ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 2200;
    const g = ctx.createGain();
    g.gain.value = 0.02;
    src.connect(hp);
    hp.connect(g);
    g.connect(bus);
    src.start();
    crackle = { src, g };
  }

  function scheduleStep(s, t) {
    const bar = Math.floor(s / 16) % 4;
    const i = s % 16;
    const swung = i % 2 === 1 ? t + STEP * SWING : t;

    const kicks = bar % 2 === 1 ? KICK_ALT : KICK;
    if (kicks.includes(i)) kick(swung);
    if (SNARE.includes(i)) snare(swung);
    if (i % 2 === 0) hat(swung, i === 14);
    if (i === 14) hat(t + STEP * 0.5, false);

    if (i === 0) {
      bass(t, ROOTS[bar], STEP * 5);
      rhodes(t, CHORDS[bar], STEP * 7, 0.16);
    }
    if (i === 6) bass(swung, ROOTS[bar] + 7, STEP * 2.4);
    if (i === 8) rhodes(swung, CHORDS[bar], STEP * 3.2, 0.09);
    if (i === 11 && bar === 3) bass(swung, ROOTS[bar] - 2, STEP * 2);
  }

  function pump() {
    if (!running) return;
    while (nextTime < ctx.currentTime + 0.18) {
      scheduleStep(step, nextTime);
      nextTime += STEP;
      step = (step + 1) % 64;
    }
  }

  return {
    async start() {
      ensure();
      if (ctx.state === "suspended") await ctx.resume();
      startCrackle();
      running = true;
      nextTime = ctx.currentTime + 0.1;
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), ctx.currentTime);
      master.gain.linearRampToValueAtTime(volume, ctx.currentTime + 0.45);
      clearInterval(timer);
      timer = setInterval(pump, 25);
      pump();
    },
    stop() {
      if (!ctx) return;
      running = false;
      clearInterval(timer);
      timer = null;
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
      master.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.35);
    },
    setVolume(v) {
      volume = Math.max(0, Math.min(1, v));
      if (ctx && running) {
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
        master.gain.linearRampToValueAtTime(Math.max(0.0001, volume), ctx.currentTime + 0.12);
      }
    },
    dispose() {
      running = false;
      clearInterval(timer);
      if (crackle) {
        try {
          crackle.src.stop();
        } catch (e) {
          /* уже остановлен */
        }
        crackle = null;
      }
      if (ctx) {
        ctx.close();
        ctx = null;
      }
    },
  };
}
