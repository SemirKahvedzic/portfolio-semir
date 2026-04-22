import { useState, useRef, useCallback, useEffect } from "react";
import { Music2, VolumeX } from "lucide-react";

type W = typeof window & { webkitAudioContext?: typeof AudioContext };
const getAudioCtx = () => {
  const Ctx = window.AudioContext || (window as W).webkitAudioContext;
  return Ctx ? new Ctx() : null;
};

const MusicPlayer = () => {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ctxRef   = useRef<AudioContext | null>(null);
  const gainRef  = useRef<GainNode | null>(null);

  const startMusic = useCallback(async () => {
    if (ctxRef.current) return; // already running
    try {
      const ctx = getAudioCtx();
      if (!ctx) return;

      await ctx.resume();

      let audio = audioRef.current;
      if (!audio) {
        audio = new Audio("/music/bg.mp3");
        audio.loop = true;
        audioRef.current = audio;
      }

      const source = ctx.createMediaElementSource(audio);
      const gain   = ctx.createGain();
      source.connect(gain);
      gain.connect(ctx.destination);

      ctxRef.current  = ctx;
      gainRef.current = gain;

      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.3, ctx.currentTime + 1.5);

      await audio.play();
      setPlaying(true);
    } catch (e) {
      // Clean up partial state so a retry is possible
      ctxRef.current  = null;
      gainRef.current = null;
      throw e;
    }
  }, []);

  const stopMusic = useCallback(() => {
    const ctx   = ctxRef.current;
    const gain  = gainRef.current;
    const audio = audioRef.current;
    if (ctx && gain && audio) {
      const now = ctx.currentTime;
      gain.gain.cancelScheduledValues(now);
      gain.gain.setValueAtTime(gain.gain.value, now);
      gain.gain.linearRampToValueAtTime(0, now + 2.0);
      setTimeout(() => {
        audio.pause();
        audio.currentTime = 0;
        try { ctx.close(); } catch { /**/ }
        ctxRef.current  = null;
        gainRef.current = null;
        audioRef.current = null;
      }, 2200);
    }
    setPlaying(false);
  }, []);

  // Auto-start: try immediately, fall back to first user interaction
  useEffect(() => {
    let cancelled = false;
    const events = ['click', 'keydown', 'touchstart', 'scroll'] as const;

    const removeListeners = () =>
      events.forEach(e => window.removeEventListener(e, onInteract));

    const onInteract = () => {
      removeListeners();
      if (!cancelled && !ctxRef.current) void startMusic();
    };

    startMusic().catch(() => {
      if (cancelled) return;
      // Autoplay blocked — start on first user interaction instead
      events.forEach(e => window.addEventListener(e, onInteract, { once: true, passive: true }));
    });

    return () => {
      cancelled = true;
      removeListeners();
    };
  }, [startMusic]);

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
      try { ctxRef.current?.close(); } catch { /**/ }
    };
  }, []);

  const toggle = () => {
    if (playing) stopMusic();
    else void startMusic();
  };

  const supported = typeof window !== "undefined" && !!(
    window.AudioContext || (window as W).webkitAudioContext
  );
  if (!supported) return null;

  return (
    <div className="fixed bottom-6 right-4 z-50">
      <button
        onClick={toggle}
        aria-label={playing ? "Stop music" : "Play ambient music"}
        title={playing ? "Stop music" : "Play ambient music"}
        className={`group relative w-11 h-11 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 shadow-lg ${
          playing
            ? "bg-primary border-2 border-primary/80 text-primary-foreground shadow-[0_0_18px_hsl(var(--primary)/0.45)]"
            : "bg-card/70 border border-border/50 text-muted-foreground backdrop-blur-sm hover:border-primary/50 hover:text-primary"
        }`}
      >
        {playing && (
          <span
            className="absolute inset-0 rounded-full border-2 border-current animate-ping opacity-25"
            style={{ animationDuration: "2.2s" }}
          />
        )}
        <span className="relative w-full h-full flex items-center justify-center">
          {playing ? (
            <>
              <span className="group-hover:opacity-0 transition-opacity duration-150 flex items-end gap-[2.5px] h-[14px]">
                {[0, 1, 2, 3].map((i) => (
                  <span
                    key={i}
                    className="w-[2.5px] bg-current rounded-full audio-bar"
                    style={{ animationDelay: `${i * 0.18}s` }}
                  />
                ))}
              </span>
              <VolumeX size={16} className="absolute opacity-0 group-hover:opacity-100 transition-opacity duration-150" />
            </>
          ) : (
            <Music2 size={16} />
          )}
        </span>
      </button>
    </div>
  );
};

export default MusicPlayer;
