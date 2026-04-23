import { useEffect, useRef, useCallback, useState } from "react";
import { useLocation } from "react-router-dom";

// ── Per-page guide scripts ────────────────────────────────────
const MESSAGES: Record<string, string> = {
  "/":
    "Hey! This is Semir's QA engineering portfolio. Scroll down and you'll find featured projects, hands-on work experience, certifications, and contact details. Take your time exploring!",

  "/blog":
    "Good call checking out the blog. You'll find practical articles on Playwright automation, OWASP ZAP security testing, k6 load testing, mobile app testing, AI in QA, and a lot more. Pick any topic that interests you.",

  "/qa-testing-sarajevo":
    "This is the QA services page. If you're looking for manual testing, Playwright automation, API testing with Postman, security testing, or a full QA process setup - it's all covered here. Let's make your software bulletproof.",

  "/qa-engineer-sarajevo":
    "Here you'll get the full picture on Semir: background, hands-on experience with automation and security testing, certifications including Google Cybersecurity and TryHackMe paths, and what drives his passion for software quality. Feel free to reach out.",

  "/blog/how-i-test-web-apps-qa-engineer-sarajevo":
    "This one walks through a complete QA workflow for web apps - test planning, writing test cases, exploratory testing, and cross-browser compatibility checks. A solid start-to-finish look at how real QA work actually gets done.",

  "/blog/playwright-automation-testing-example":
    "Practical Playwright automation here, built with Python and Pytest. The article covers project structure, page object models, selector strategies, and how to hook the suite into a CI pipeline. Grab the patterns and apply them to your own project.",

  "/blog/manual-testing-checklist-web-apps":
    "A detailed manual testing checklist for web apps - everything from functional checks and form validation to responsive layout, accessibility basics, and security awareness. Bookmark this one, it's a solid reference to keep handy.",

  "/blog/zap-pentesting-guide-qa-engineers":
    "Penetration testing with OWASP ZAP, step by step. You'll learn to intercept and modify requests, run active and passive scans, and make sense of what the discovered vulnerabilities actually mean. Great for any QA engineer adding security skills.",

  "/blog/sonarqube-code-quality-testing-guide":
    "SonarQube and continuous code quality, covered in depth. Shows how to connect it to a CI pipeline, read quality gate results, and catch bugs, code smells, and security issues before they ever reach production.",

  "/blog/why-seo-matters-for-your-website":
    "Why SEO matters even if you're a developer or QA engineer. Covers Core Web Vitals, technical SEO checks, structured data, and page speed optimisation. Useful perspective for anyone building or testing any kind of web product.",

  "/blog/performance-testing-guide-tools-workflow":
    "A thorough performance testing overview covering load, stress, spike, and endurance testing. Tools like k6, JMeter, and Lighthouse get compared, with a practical workflow for finding and fixing bottlenecks.",

  "/blog/consent-mode-v2-gtm-analytics-guide":
    "A complete guide to Google Consent Mode version two - how consent signals work, correct Tag Manager configuration, how to test the consent flow, and staying compliant with GDPR and other privacy regulations.",

  "/blog/ai-testing-qa-engineer-guide-2026":
    "How AI is reshaping QA in 2026 - self-healing locators, intelligent bug detection, AI-powered test generation. The article also covers what skills QA engineers need to stay relevant as these tools become the new standard.",

  "/blog/mobile-app-testing-guide":
    "Mobile testing from planning to execution. Device coverage strategy, functional and regression testing on Android and iOS, real devices versus emulators, and automation approaches including Appium and BrowserStack.",

  "/blog/k6-load-testing-guide":
    "Getting started with k6 for load and performance testing. Shows how to write k6 scripts, configure thresholds and checks, analyse the results, and plug k6 into a CI/CD pipeline for continuous performance validation.",

  "/blog/building-code-eleven-studio":
    "This one's a bit personal - the story behind building Code Eleven Studio, a creative software company focused on premium digital products. Covers the thinking, the stack choices, and what it actually takes to go from idea to a real software studio.",

  "/blog/qa-engineer-career-path-salary-guide-2026":
    "Thinking about where your QA career is heading? This guide breaks down every level from junior to QA lead - what skills you need at each stage, realistic salary ranges for 2026, and the certifications worth pursuing. A solid roadmap whether you're just starting or looking to level up.",

  "/blog/qa-game-testing-guide":
    "QA for games and 3D experiences is a different beast. This article draws from real experience testing 3D showrooms and automotive platforms at Roarington - covering platform differences, performance profiling, cross-device testing, and the unique bugs that only show up in interactive 3D environments.",

  "/blog/qa-positions-explained-complete-guide":
    "Confused about all the different QA job titles out there? This guide breaks down every major QA role - manual tester, automation engineer, performance tester, security tester, QA lead, and more. Clear descriptions, required skills, and seniority levels so you know exactly what each position actually involves.",

  "/blog/human-skills-are-the-new-tech-skills":
    "Here's a take worth sitting with: in 2026, critical thinking, clear communication, and genuine empathy are becoming more valuable than raw coding ability. With AI handling more of the implementation work, the engineers who stand out are the ones who can think deeply, collaborate well, and ask the right questions.",
};

const getMsg = (path: string) => {
  if (MESSAGES[path]) return MESSAGES[path];
  // Blog posts without a specific message get a generic blog intro
  if (path.startsWith("/blog/")) return "You're reading one of Semir's blog articles. Scroll through at your own pace - and check the blog index for more articles on QA, automation, security testing, and software quality.";
  return "You're exploring Semir's QA portfolio. Feel free to browse around and reach out if you'd like to collaborate.";
};

// ── Session-storage helpers (first visit per session only) ─────
const ssKey      = (p: string) => `ag_v_${p}`;
const hasVisited  = (p: string) => { try { return !!sessionStorage.getItem(ssKey(p)); } catch { return false; } };
const markVisited = (p: string) => { try { sessionStorage.setItem(ssKey(p), "1");     } catch { /**/ } };

// ── Short end-chime after speech finishes ─────────────────────
const playChime = () => {
  try {
    type W = typeof window & { webkitAudioContext?: typeof AudioContext };
    const Ctx = window.AudioContext || (window as W).webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    [{ f: 523.25, t: 0 }, { f: 659.25, t: 0.2 }, { f: 783.99, t: 0.4 }, { f: 1046.5, t: 0.6 }]
      .forEach(({ f, t }) => {
        const osc = ctx.createOscillator(), g = ctx.createGain();
        osc.connect(g); g.connect(ctx.destination);
        osc.type = "sine"; osc.frequency.value = f;
        g.gain.setValueAtTime(0, ctx.currentTime + t);
        g.gain.linearRampToValueAtTime(0.07, ctx.currentTime + t + 0.05);
        g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + t + 0.55);
        osc.start(ctx.currentTime + t);
        osc.stop(ctx.currentTime + t + 0.6);
      });
    setTimeout(() => { try { ctx.close(); } catch { /**/ } }, 2500);
  } catch { /**/ }
};

// ── Component ────────────────────────────────────────────────
const AudioGuide = () => {
  const { pathname } = useLocation();

  const [isSpeaking, setIsSpeaking] = useState(false);

  const supportedRef   = useRef(false);
  const prevPathRef    = useRef<string | null>(null);
  const pendingTimer   = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stoppedByUser  = useRef(false);

  const cancelSpeech = useCallback(() => {
    if (pendingTimer.current !== null) {
      clearTimeout(pendingTimer.current);
      pendingTimer.current = null;
    }
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    setIsSpeaking(false);
  }, []);

  const doSpeak = useCallback((msg: string) => {
    if (!("speechSynthesis" in window)) return;
    stoppedByUser.current = false;
    window.speechSynthesis.cancel();

    const utt = new SpeechSynthesisUtterance(msg);
    utt.rate   = 0.88;
    utt.pitch  = 0.95;
    utt.volume = 1;

    const pickVoice = () => {
      const voices = window.speechSynthesis.getVoices();
      const preferred = [
        "Google UK English Male",
        "Microsoft Ryan Online (Natural) - English (United Kingdom)",
        "Microsoft Guy Online (Natural) - English (United States)",
        "Microsoft Davis Online (Natural) - English (United States)",
        "Daniel", "Alex", "Thomas", "Fred",
      ];
      let v: SpeechSynthesisVoice | undefined;
      for (const n of preferred) { v = voices.find((x) => x.name === n); if (v) break; }
      if (!v)
        v = voices.find((x) => x.lang === "en-GB")
         ?? voices.find((x) => x.lang === "en-US" && !x.localService)
         ?? voices.find((x) => x.lang.startsWith("en"));
      if (v) utt.voice = v;
    };

    if (window.speechSynthesis.getVoices().length > 0) pickVoice();
    else window.speechSynthesis.addEventListener("voiceschanged", pickVoice, { once: true });

    utt.onstart = () => setIsSpeaking(true);
    utt.onend   = () => { setIsSpeaking(false); if (!stoppedByUser.current) playChime(); };
    utt.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utt);
  }, []);

  // Support check
  useEffect(() => {
    if ("speechSynthesis" in window) supportedRef.current = true;
  }, []);

  // Auto-start on each new page navigation
  useEffect(() => {
    if (!supportedRef.current) return;
    if (prevPathRef.current === pathname) return;

    cancelSpeech();
    prevPathRef.current = pathname;

    if (hasVisited(pathname)) return;
    markVisited(pathname);

    stoppedByUser.current = false;
    const t = setTimeout(() => doSpeak(getMsg(pathname)), 1400);
    pendingTimer.current = t;

    return () => {
      clearTimeout(t);
      if (pendingTimer.current === t) pendingTimer.current = null;
    };
  }, [pathname, cancelSpeech, doSpeak]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (pendingTimer.current !== null) clearTimeout(pendingTimer.current);
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    };
  }, []);

  return (
    <div
      className="fixed z-50 flex flex-col items-center gap-1 pointer-events-none select-none bottom-[72px] right-3 sm:bottom-[80px] sm:right-4 lg:bottom-[88px] lg:right-5"
      style={{
        transform: isSpeaking ? "translateY(0) scale(1)" : "translateY(130px) scale(0.8)",
        opacity: isSpeaking ? 1 : 0,
        transition: "transform 0.55s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.25s ease",
      }}
      aria-hidden="true"
    >
      {/* Avatar bubble */}
      <div
        className={`relative w-[54px] h-[54px] sm:w-[60px] sm:h-[60px] rounded-full flex items-center justify-center${isSpeaking ? " avatar-bobbing" : ""}`}
        style={{
          background: "rgba(10, 15, 35, 0.88)",
          backdropFilter: "blur(14px)",
          border: "2px solid hsl(var(--primary) / 0.55)",
          boxShadow: "0 0 32px hsl(var(--primary) / 0.45), 0 6px 24px rgba(0,0,0,0.6)",
        }}
      >
        {/* Pulsing ring */}
        <span
          className="absolute inset-0 rounded-full border-2 border-primary/30 animate-ping"
          style={{ animationDuration: "2.4s" }}
        />

        {/* Face SVG */}
        <svg className="w-9 h-9 sm:w-[40px] sm:h-[40px]" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Face background */}
          <circle cx="24" cy="24" r="21" className="fill-primary/10" />

          {/* Headphone band arc */}
          <path
            d="M9 24 Q9 9 24 9 Q39 9 39 24"
            className="stroke-primary/85"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          />
          {/* Headphone cups */}
          <rect x="6.5" y="22" width="5.5" height="9" rx="2.75" className="fill-primary/85" />
          <rect x="36" y="22" width="5.5" height="9" rx="2.75" className="fill-primary/85" />

          {/* Eyes */}
          <circle cx="18" cy="22" r="2.6" className="fill-primary" />
          <circle cx="30" cy="22" r="2.6" className="fill-primary" />
          {/* Eye shine */}
          <circle cx="19.1" cy="20.9" r="0.9" fill="white" opacity="0.85" />
          <circle cx="31.1" cy="20.9" r="0.9" fill="white" opacity="0.85" />

          {/* Mouth — animated while speaking */}
          <ellipse
            cx="24"
            cy="30.5"
            rx="5"
            ry="3"
            className={`fill-primary${isSpeaking ? " mouth-talking" : ""}`}
          />
        </svg>
      </div>

      {/* Audio bars */}
      <div className="flex items-end gap-[2.5px] h-[11px] sm:h-[14px]">
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className="w-[2px] sm:w-[2.5px] rounded-full audio-bar"
            style={{
              background: "hsl(var(--primary) / 0.75)",
              animationDelay: `${i * 0.18}s`,
              animationPlayState: isSpeaking ? "running" : "paused",
            }}
          />
        ))}
      </div>

      {/* Label */}
      <span className="text-[9px] sm:text-[10px] font-medium text-muted-foreground/75 tracking-wide">
        Audio Guide
      </span>
    </div>
  );
};

export default AudioGuide;
