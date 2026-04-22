import { useEffect, useRef } from "react";

// ── Welcome message ───────────────────────────────────────
const WELCOME =
  "Welcome! My name is Semir. You've landed on my QA engineering portfolio. Here you'll find my projects, work experience, certifications, and contact info. Feel free to explore — and reach out if you'd like to collaborate!";

// ── End chime (C5 → E5 → G5 → C6) ────────────────────────
const playEndChime = (ctx: AudioContext) => {
  [
    { freq: 523.25, t: 0 },
    { freq: 659.25, t: 0.2 },
    { freq: 783.99, t: 0.4 },
    { freq: 1046.5, t: 0.6 },
  ].forEach(({ freq, t }) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.connect(g);
    g.connect(ctx.destination);
    osc.type = "sine";
    osc.frequency.value = freq;
    g.gain.setValueAtTime(0, ctx.currentTime + t);
    g.gain.linearRampToValueAtTime(0.08, ctx.currentTime + t + 0.05);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + t + 0.55);
    osc.start(ctx.currentTime + t);
    osc.stop(ctx.currentTime + t + 0.6);
  });
};

// ── Violin strings engine ─────────────────────────────────
// Am → F → C → G slow bowed chord progression
const CHORD_DUR = 9;
const OVERLAP   = 2;
const CHORDS = [
  [110.0, 130.81, 164.81, 220.0],   // Am
  [87.31,  110.0, 130.81, 174.61],  // F
  [130.81, 164.81, 196.0, 261.63],  // C
  [98.0,  123.47, 146.83,  196.0],  // G
];

class StringsPlayer {
  private ctx: AudioContext;
  private master: GainNode;
  private reverbIn: DelayNode;
  private nextTime = 0;
  private chordIdx = 0;
  private timer: ReturnType<typeof setInterval> | null = null;

  constructor(ctx: AudioContext) {
    this.ctx    = ctx;
    this.master = ctx.createGain();
    this.master.gain.value = 0;

    const dry = ctx.createGain();
    dry.gain.value = 0.65;
    this.master.connect(dry);
    dry.connect(ctx.destination);

    this.reverbIn = ctx.createDelay(2);
    this.reverbIn.delayTime.value = 0.52;
    const fb     = ctx.createGain();
    fb.gain.value = 0.34;
    const revLpf = ctx.createBiquadFilter();
    revLpf.type  = "lowpass";
    revLpf.frequency.value = 2400;
    this.reverbIn.connect(revLpf);
    revLpf.connect(fb);
    fb.connect(this.reverbIn);
    const wet = ctx.createGain();
    wet.gain.value = 0.30;
    this.reverbIn.connect(wet);
    wet.connect(ctx.destination);
    this.master.connect(this.reverbIn);
  }

  start() {
    this.ctx.resume();
    this.nextTime = this.ctx.currentTime;
    this._schedule();
    this.timer = setInterval(() => this._schedule(), 250);
    this.master.gain.setValueAtTime(0, this.ctx.currentTime);
    this.master.gain.linearRampToValueAtTime(0.85, this.ctx.currentTime + 6);
  }

  stop() {
    if (this.timer) { clearInterval(this.timer); this.timer = null; }
    const t = this.ctx.currentTime;
    this.master.gain.setValueAtTime(this.master.gain.value, t);
    this.master.gain.linearRampToValueAtTime(0, t + 3.5);
  }

  private _schedule() {
    while (this.nextTime < this.ctx.currentTime + CHORD_DUR + 2) {
      this._playChord(CHORDS[this.chordIdx % CHORDS.length], this.nextTime);
      this.nextTime += CHORD_DUR - OVERLAP;
      this.chordIdx++;
    }
  }

  private _playChord(freqs: number[], t: number) {
    // Sub-bass root
    this._note(freqs[0] / 2, t, CHORD_DUR, 0.035, true);
    // String voices
    freqs.forEach((f, i) => this._note(f, t, CHORD_DUR, 0.036 - i * 0.005, false));
    // Octave shimmer
    this._note(freqs[freqs.length - 1] * 2, t, CHORD_DUR, 0.009, false);
  }

  // Sawtooth + delayed vibrato LFO + LP sweep — bowed string timbre
  private _note(freq: number, t: number, dur: number, peak: number, isBass: boolean) {
    const osc = this.ctx.createOscillator();
    const lpf = this.ctx.createBiquadFilter();
    const gn  = this.ctx.createGain();

    osc.type = isBass ? "triangle" : "sawtooth";
    osc.frequency.value = freq;

    // Vibrato: delayed onset like a real bow stroke
    const lfo     = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.type = "sine";
    lfo.frequency.value = 5.5;
    lfoGain.gain.setValueAtTime(0, t);
    lfoGain.gain.linearRampToValueAtTime(0,             t + 0.8);
    lfoGain.gain.linearRampToValueAtTime(freq * 0.004,  t + 2.5);
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);
    lfo.start(t);
    lfo.stop(t + dur + 0.3);

    // LP filter opens up as bow pressure builds
    lpf.type = "lowpass";
    lpf.frequency.setValueAtTime(isBass ? freq * 3   : freq * 2.5, t);
    lpf.frequency.linearRampToValueAtTime(isBass ? freq * 4.5 : freq * 7, t + 2.5);
    lpf.Q.value = 0.4;

    osc.connect(lpf);
    lpf.connect(gn);
    gn.connect(this.master);

    // Slow bow attack / natural decay
    gn.gain.setValueAtTime(0, t);
    gn.gain.linearRampToValueAtTime(peak,        t + 2.6);
    gn.gain.setValueAtTime(peak * 0.82,          t + dur - 2.2);
    gn.gain.linearRampToValueAtTime(0,           t + dur);

    osc.start(t);
    osc.stop(t + dur + 0.3);
  }
}

// ── Component — renders nothing, just triggers audio ─────
const AutoAudioStart = () => {
  const started = useRef(false);

  useEffect(() => {
    if (started.current || !("speechSynthesis" in window)) return;
    started.current = true;

    const timer = setTimeout(() => {
      // ── Start violin strings ──
      let ctx: AudioContext | null = null;
      let player: StringsPlayer | null = null;
      try {
        type W = typeof window & { webkitAudioContext?: typeof AudioContext };
        const Ctx = window.AudioContext || (window as W).webkitAudioContext;
        if (Ctx) {
          ctx = new Ctx();
          player = new StringsPlayer(ctx);
          player.start();
        }
      } catch { /* silently skip if blocked */ }

      // ── Speak with preferred male voice ──
      window.speechSynthesis.cancel();
      const utt = new SpeechSynthesisUtterance(WELCOME);
      utt.rate   = 0.85;
      utt.pitch  = 0.95;
      utt.volume = 1;

      const pickVoice = () => {
        const voices = window.speechSynthesis.getVoices();
        const preferred = [
          "Google UK English Male",
          "Microsoft Ryan Online (Natural) - English (United Kingdom)",
          "Microsoft Guy Online (Natural) - English (United States)",
          "Microsoft Davis Online (Natural) - English (United States)",
          "Daniel",   // macOS UK male
          "Alex",     // macOS US male
          "Thomas",   // macOS UK male
          "Fred",     // macOS classic male
        ];
        let v: SpeechSynthesisVoice | undefined;
        for (const name of preferred) {
          v = voices.find((x) => x.name === name);
          if (v) break;
        }
        if (!v) v = voices.find((x) => x.lang === "en-GB")
                ?? voices.find((x) => x.lang === "en-US" && !x.localService)
                ?? voices.find((x) => x.lang.startsWith("en"));
        if (v) utt.voice = v;
      };

      if (window.speechSynthesis.getVoices().length > 0) pickVoice();
      else window.speechSynthesis.addEventListener("voiceschanged", pickVoice, { once: true });

      utt.onend = () => {
        // Play end chime; violin keeps playing until page unload
        if (ctx) playEndChime(ctx);
      };

      window.speechSynthesis.speak(utt);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return null;
};

export default AutoAudioStart;
