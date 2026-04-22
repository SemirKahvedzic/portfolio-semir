import { useState, useEffect, useRef, useCallback } from "react";
import { useLocation } from "react-router-dom";

// ── Per-page guide messages ────────────────────────────────
const HOME_MSG =
  "Hi there! I'm Semir, a QA Engineer based in Sarajevo. On this page you'll find my projects, work experience, certifications, and contact details. Feel free to explore and reach out if you'd like to work together!";

const BLOG_INDEX_MSG =
  "Welcome to my blog! Here I share articles about QA testing, automation with Playwright, security testing, and software quality practices. Pick an article and dive in!";

const BLOG_POST_MSG =
  "Thanks for reading! This article shares QA and testing insights from real projects. I hope it's helpful. Browse more articles on the blog, or reach out if you have questions.";

const SERVICES_MSG =
  "You're on my QA Testing Services page. Here you'll find the services I offer — manual testing, Playwright automation, API testing, and security assessments. Let's make your software bulletproof!";

const ABOUT_MSG =
  "Welcome to my professional profile. Here you can read about my background, technical skills, certifications, and my passion for software quality assurance. Feel free to get in touch!";

const DEFAULT_MSG = HOME_MSG;

export const getPageMessage = (pathname: string): string => {
  if (pathname === "/") return HOME_MSG;
  if (pathname === "/blog") return BLOG_INDEX_MSG;
  if (pathname.startsWith("/blog/")) return BLOG_POST_MSG;
  if (pathname === "/qa-testing-sarajevo") return SERVICES_MSG;
  if (pathname === "/qa-engineer-sarajevo") return ABOUT_MSG;
  return DEFAULT_MSG;
};

// ── End chime (C5 → E5 → G5 → C6 arpeggio) ───────────────
const playEndChime = (ctx: AudioContext) => {
  const notes = [
    { freq: 523.25, t: 0 },
    { freq: 659.25, t: 0.2 },
    { freq: 783.99, t: 0.4 },
    { freq: 1046.5, t: 0.6 },
  ];
  notes.forEach(({ freq, t }) => {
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

// ── Violin / String ensemble engine ───────────────────────
// Am → F → C → G chord progression, slow bowed pads
const CHORD_DUR = 9;  // seconds per chord
const OVERLAP = 2;    // crossfade overlap

const CHORDS: number[][] = [
  [110.0, 130.81, 164.81, 220.0],   // Am  (A2 C3 E3 A3)
  [87.31, 110.0,  130.81, 174.61],  // F   (F2 A2 C3 F3)
  [130.81, 164.81, 196.0, 261.63],  // C   (C3 E3 G3 C4)
  [98.0,  123.47, 146.83, 196.0],   // G   (G2 B2 D3 G3)
];

class StringsPlayer {
  private ctx: AudioContext;
  private master: GainNode;
  private reverbIn: DelayNode;
  private nextTime = 0;
  private chordIdx = 0;
  private timer: ReturnType<typeof setInterval> | null = null;

  constructor(ctx: AudioContext) {
    this.ctx = ctx;
    this.master = ctx.createGain();
    this.master.gain.value = 0;

    // Dry signal path
    const dry = ctx.createGain();
    dry.gain.value = 0.65;
    this.master.connect(dry);
    dry.connect(ctx.destination);

    // Feedback delay reverb
    this.reverbIn = ctx.createDelay(2);
    this.reverbIn.delayTime.value = 0.52;
    const fb = ctx.createGain();
    fb.gain.value = 0.34;
    const revLpf = ctx.createBiquadFilter();
    revLpf.type = "lowpass";
    revLpf.frequency.value = 2400;
    this.reverbIn.connect(revLpf);
    revLpf.connect(fb);
    fb.connect(this.reverbIn);
    const wet = ctx.createGain();
    wet.gain.value = 0.3;
    this.reverbIn.connect(wet);
    wet.connect(ctx.destination);
    this.master.connect(this.reverbIn);
  }

  start() {
    this.ctx.resume();
    this.nextTime = this.ctx.currentTime;
    this._schedule();
    this.timer = setInterval(() => this._schedule(), 250);
    // Fade in slowly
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
    const lookahead = CHORD_DUR + 2;
    while (this.nextTime < this.ctx.currentTime + lookahead) {
      this._playChord(CHORDS[this.chordIdx % CHORDS.length], this.nextTime);
      this.nextTime += CHORD_DUR - OVERLAP;
      this.chordIdx++;
    }
  }

  private _playChord(freqs: number[], t: number) {
    const d = CHORD_DUR;
    // Sub-bass root (triangle = warm, no harsh harmonics)
    this._stringNote(freqs[0] / 2, t, d, 0.035, true);
    // String voices for each chord tone (sawtooth = bowed strings)
    freqs.forEach((f, i) => {
      const vol = 0.036 - i * 0.005;
      this._stringNote(f, t, d, vol, false);
    });
    // Shimmer on octave-up top note
    this._stringNote(freqs[freqs.length - 1] * 2, t, d, 0.009, false);
  }

  // Bowed string note: sawtooth + delayed vibrato LFO + LP filter sweep
  private _stringNote(
    freq: number,
    t: number,
    dur: number,
    peak: number,
    isBass: boolean
  ) {
    const osc = this.ctx.createOscillator();
    const lpf = this.ctx.createBiquadFilter();
    const gn  = this.ctx.createGain();

    osc.type = isBass ? "triangle" : "sawtooth";
    osc.frequency.value = freq;

    // Vibrato: LFO with delayed onset (authentic bowing technique)
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.type = "sine";
    lfo.frequency.value = 5.5; // ~5.5 Hz vibrato rate
    lfoGain.gain.setValueAtTime(0, t);
    lfoGain.gain.linearRampToValueAtTime(0, t + 0.8);              // no vibrato on attack
    lfoGain.gain.linearRampToValueAtTime(freq * 0.004, t + 2.5);   // ramp to full vibrato
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);
    lfo.start(t);
    lfo.stop(t + dur + 0.3);

    // LP filter: opens up as bow pressure builds (simulates tone brightening)
    lpf.type = "lowpass";
    lpf.frequency.setValueAtTime(isBass ? freq * 3 : freq * 2.5, t);
    lpf.frequency.linearRampToValueAtTime(isBass ? freq * 4.5 : freq * 7, t + 2.5);
    lpf.Q.value = 0.4;

    osc.connect(lpf);
    lpf.connect(gn);
    gn.connect(this.master);

    // Slow bow attack / natural decay
    const atk = 2.6;
    const rel = 2.2;
    gn.gain.setValueAtTime(0, t);
    gn.gain.linearRampToValueAtTime(peak, t + atk);
    gn.gain.setValueAtTime(peak * 0.82, t + dur - rel);
    gn.gain.linearRampToValueAtTime(0, t + dur);

    osc.start(t);
    osc.stop(t + dur + 0.3);
  }
}

// ── Hook ──────────────────────────────────────────────────
export const useAudioGuide = () => {
  const { pathname } = useLocation();
  const message = getPageMessage(pathname);

  const [isSpeaking, setIsSpeaking]         = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isSupported, setIsSupported]       = useState(false);

  const ctxRef        = useRef<AudioContext | null>(null);
  const playerRef     = useRef<StringsPlayer | null>(null);
  const prevPathRef   = useRef<string | null>(null);

  // ── Start strings ────────────────────────────────────────
  const startMusic = useCallback(() => {
    if (playerRef.current) return;
    try {
      type AnyWindow = typeof window & { webkitAudioContext?: typeof AudioContext };
      const Ctx = window.AudioContext || (window as AnyWindow).webkitAudioContext;
      if (!Ctx) return;
      const ctx = new Ctx();
      ctxRef.current = ctx;
      const player = new StringsPlayer(ctx);
      player.start();
      playerRef.current = player;
      setIsMusicPlaying(true);
    } catch { /* silently ignore */ }
  }, []);

  // ── Stop strings ─────────────────────────────────────────
  const stopMusic = useCallback(() => {
    if (!playerRef.current) return;
    const ctxToClose = ctxRef.current;
    playerRef.current.stop();
    playerRef.current = null;
    setIsMusicPlaying(false);
    setTimeout(() => {
      try { ctxToClose?.close(); } catch { /**/ }
      if (ctxRef.current === ctxToClose) ctxRef.current = null;
    }, 4000);
  }, []);

  // ── Speak + play music ────────────────────────────────────
  const doSpeak = useCallback(
    (msg: string) => {
      if (!("speechSynthesis" in window)) return;
      window.speechSynthesis.cancel();
      startMusic();

      const utt = new SpeechSynthesisUtterance(msg);
      utt.rate   = 0.85;
      utt.pitch  = 1.0;
      utt.volume = 1;

      const assignVoice = () => {
        const voices = window.speechSynthesis.getVoices();
        // Priority list — prefer natural/online voices
        const preferred = [
          "Google UK English Female",
          "Microsoft Libby Online (Natural) - English (United Kingdom)",
          "Microsoft Aria Online (Natural) - English (United States)",
          "Microsoft Jenny Online (Natural) - English (United States)",
          "Karen",      // macOS Australian
          "Samantha",   // macOS US
          "Moira",      // macOS Irish
        ];
        let chosen: SpeechSynthesisVoice | undefined;
        for (const name of preferred) {
          chosen = voices.find((v) => v.name === name);
          if (chosen) break;
        }
        if (!chosen)
          chosen =
            voices.find((v) => v.lang === "en-GB") ||
            voices.find((v) => v.lang === "en-US" && !v.localService) ||
            voices.find((v) => v.lang.startsWith("en"));
        if (chosen) utt.voice = chosen;
      };

      if (window.speechSynthesis.getVoices().length > 0) assignVoice();
      else window.speechSynthesis.addEventListener("voiceschanged", assignVoice, { once: true });

      utt.onstart = () => setIsSpeaking(true);
      utt.onend   = () => {
        setIsSpeaking(false);
        // Play end chime, then music continues playing
        if (ctxRef.current) playEndChime(ctxRef.current);
      };
      utt.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utt);
    },
    [startMusic]
  );

  // ── Button click handler ──────────────────────────────────
  const handleClick = useCallback(() => {
    if (isSpeaking || isMusicPlaying) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      stopMusic();
    } else {
      doSpeak(message);
    }
  }, [isSpeaking, isMusicPlaying, doSpeak, stopMusic, message]);

  // ── Support check ─────────────────────────────────────────
  useEffect(() => {
    if ("speechSynthesis" in window) setIsSupported(true);
  }, []);

  // ── Auto-start music on first user interaction ────────────
  useEffect(() => {
    const musicStarted = { value: false };
    const onFirstInteraction = () => {
      if (musicStarted.value) return;
      musicStarted.value = true;
      startMusic();
      ["pointerdown", "keydown", "scroll"].forEach((e) =>
        window.removeEventListener(e, onFirstInteraction)
      );
    };
    ["pointerdown", "keydown", "scroll"].forEach((e) =>
      window.addEventListener(e, onFirstInteraction, { once: false, passive: true })
    );
    return () => {
      ["pointerdown", "keydown", "scroll"].forEach((e) =>
        window.removeEventListener(e, onFirstInteraction)
      );
    };
  }, [startMusic]);

  // ── Auto-start on page load / page change ─────────────────
  useEffect(() => {
    if (!isSupported) return;
    if (prevPathRef.current === pathname) return; // same page, skip

    // Stop whatever is currently playing
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    setIsSpeaking(false);
    stopMusic();

    prevPathRef.current = pathname;
    const t = setTimeout(() => doSpeak(message), 1400);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSupported, pathname]);

  // ── Cleanup on unmount ────────────────────────────────────
  useEffect(() => {
    return () => {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      playerRef.current?.stop();
    };
  }, []);

  return { isSpeaking, isMusicPlaying, isSupported, handleClick };
};
