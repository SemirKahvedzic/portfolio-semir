import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const WelcomeOverlay = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [phase, setPhase] = useState<"walking-in" | "waving" | "walking-out">("walking-in");

  useEffect(() => {
    // Check if already shown this session
    const hasShown = sessionStorage.getItem("welcomeShown");
    if (hasShown) {
      setIsVisible(false);
      return;
    }

    // Animation timeline
    const walkInTimer = setTimeout(() => setPhase("waving"), 1500);
    const waveTimer = setTimeout(() => setPhase("walking-out"), 4000);
    const exitTimer = setTimeout(() => {
      setIsVisible(false);
      sessionStorage.setItem("welcomeShown", "true");
    }, 5500);

    return () => {
      clearTimeout(walkInTimer);
      clearTimeout(waveTimer);
      clearTimeout(exitTimer);
    };
  }, []);

  const handleSkip = () => {
    setIsVisible(false);
    sessionStorage.setItem("welcomeShown", "true");
  };

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm"
          onClick={handleSkip}
        >
          {/* Skip button */}
          <button
            onClick={handleSkip}
            className="absolute top-6 right-6 text-muted-foreground hover:text-foreground transition-colors text-sm font-medium"
          >
            Skip →
          </button>

          {/* Avatar container */}
          <div className="relative w-full h-full overflow-hidden">
            <motion.div
              className="absolute bottom-1/4"
              initial={{ x: "-150px" }}
              animate={{
                x: phase === "walking-in" 
                  ? "calc(50vw - 60px)" 
                  : phase === "waving" 
                  ? "calc(50vw - 60px)" 
                  : "calc(100vw + 150px)"
              }}
              transition={{ 
                duration: phase === "walking-in" ? 1.5 : phase === "walking-out" ? 1.5 : 0,
                ease: "easeInOut"
              }}
            >
              {/* Character */}
              <div className="relative">
                {/* Body/Head */}
                <motion.div
                  className="relative"
                  animate={phase === "walking-in" || phase === "walking-out" ? {
                    y: [0, -8, 0],
                  } : {}}
                  transition={{
                    duration: 0.4,
                    repeat: phase === "walking-in" || phase === "walking-out" ? Infinity : 0,
                    ease: "easeInOut"
                  }}
                >
                  {/* Head */}
                  <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-card border-4 border-foreground/20 overflow-hidden shadow-cartoon mx-auto relative z-10">
                    <img 
                      src="/profile-hero-optimized.webp" 
                      alt="Semir" 
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Body */}
                  <div className="w-16 h-20 sm:w-20 sm:h-24 bg-primary rounded-t-3xl -mt-4 mx-auto relative">
                    {/* Left arm */}
                    <motion.div
                      className="absolute -left-4 top-2 w-4 h-12 sm:w-5 sm:h-14 bg-primary rounded-full origin-top"
                      animate={phase === "waving" ? {
                        rotate: [-20, -60, -20],
                      } : phase === "walking-in" || phase === "walking-out" ? {
                        rotate: [-15, 15, -15],
                      } : { rotate: 0 }}
                      transition={{
                        duration: phase === "waving" ? 0.4 : 0.4,
                        repeat: phase === "waving" || phase === "walking-in" || phase === "walking-out" ? Infinity : 0,
                        ease: "easeInOut"
                      }}
                    />

                    {/* Right arm - waving arm */}
                    <motion.div
                      className="absolute -right-4 top-2 w-4 h-12 sm:w-5 sm:h-14 bg-primary rounded-full origin-top"
                      animate={phase === "waving" ? {
                        rotate: [-120, -160, -120],
                      } : phase === "walking-in" || phase === "walking-out" ? {
                        rotate: [15, -15, 15],
                      } : { rotate: 0 }}
                      transition={{
                        duration: phase === "waving" ? 0.3 : 0.4,
                        repeat: phase === "waving" || phase === "walking-in" || phase === "walking-out" ? Infinity : 0,
                        ease: "easeInOut"
                      }}
                    >
                      {/* Hand */}
                      {phase === "waving" && (
                        <motion.div
                          className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-6 h-6 sm:w-7 sm:h-7 bg-amber-200 dark:bg-amber-300 rounded-full"
                          animate={{ rotate: [-20, 20, -20] }}
                          transition={{ duration: 0.2, repeat: Infinity }}
                        />
                      )}
                    </motion.div>
                  </div>

                  {/* Legs container */}
                  <div className="flex justify-center gap-1 -mt-1">
                    {/* Left leg */}
                    <motion.div
                      className="w-5 h-14 sm:w-6 sm:h-16 bg-foreground/80 rounded-b-lg origin-top"
                      animate={phase === "walking-in" || phase === "walking-out" ? {
                        rotate: [-20, 20, -20],
                      } : { rotate: 0 }}
                      transition={{
                        duration: 0.4,
                        repeat: phase === "walking-in" || phase === "walking-out" ? Infinity : 0,
                        ease: "easeInOut"
                      }}
                    />
                    {/* Right leg */}
                    <motion.div
                      className="w-5 h-14 sm:w-6 sm:h-16 bg-foreground/80 rounded-b-lg origin-top"
                      animate={phase === "walking-in" || phase === "walking-out" ? {
                        rotate: [20, -20, 20],
                      } : { rotate: 0 }}
                      transition={{
                        duration: 0.4,
                        repeat: phase === "walking-in" || phase === "walking-out" ? Infinity : 0,
                        ease: "easeInOut"
                      }}
                    />
                  </div>
                </motion.div>

                {/* Speech bubble when waving */}
                <AnimatePresence>
                  {phase === "waving" && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.5, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.5 }}
                      className="absolute -top-8 left-1/2 -translate-x-1/2 bg-card border-2 border-foreground/20 rounded-2xl px-4 py-2 shadow-cartoon whitespace-nowrap"
                    >
                      <span className="text-foreground font-heading font-bold text-sm sm:text-base">
                        👋 Hey there!
                      </span>
                      {/* Speech bubble tail */}
                      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-card border-r-2 border-b-2 border-foreground/20 rotate-45" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>

          {/* Click to skip hint */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground text-sm animate-pulse">
            Click anywhere to skip
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default WelcomeOverlay;
