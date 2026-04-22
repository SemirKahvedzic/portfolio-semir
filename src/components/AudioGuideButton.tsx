import { useAudioGuide } from "@/hooks/useAudioGuide";
import { Volume2, Music2, VolumeX } from "lucide-react";

const AudioGuideButton = () => {
  const { isSpeaking, isMusicPlaying, isSupported, handleClick } = useAudioGuide();
  const isActive = isSpeaking || isMusicPlaying;

  if (!isSupported) return null;

  return (
    <div className="fixed bottom-20 right-4 z-40">
      <button
        onClick={handleClick}
        className={`relative w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 shadow-lg ${
          isSpeaking
            ? "bg-primary border-2 border-primary text-primary-foreground shadow-[0_0_20px_hsl(var(--primary)/0.5)]"
            : isMusicPlaying
            ? "bg-card/80 border-2 border-secondary/70 text-secondary backdrop-blur-sm shadow-[0_0_14px_hsl(var(--secondary)/0.35)]"
            : "bg-card/70 border border-border/60 text-muted-foreground backdrop-blur-sm hover:border-primary/60 hover:text-primary hover:bg-card"
        }`}
        aria-label={isActive ? "Stop audio guide" : "Play audio guide"}
        title={
          isSpeaking
            ? "Click to stop"
            : isMusicPlaying
            ? "Music playing — click to stop"
            : "Play page audio guide"
        }
      >
        {/* Ping ring when active */}
        {isActive && (
          <span
            className="absolute inset-0 rounded-full border-2 border-current animate-ping opacity-30"
            style={{ animationDuration: "1.8s" }}
          />
        )}

        {/* Icon */}
        {isSpeaking ? (
          <div className="flex items-end gap-[2.5px] h-[14px]">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className="w-[2.5px] bg-primary-foreground rounded-full audio-bar"
                style={{ animationDelay: `${i * 0.15}s` }}
              />
            ))}
          </div>
        ) : isMusicPlaying ? (
          <Music2 size={18} className="animate-pulse" />
        ) : (
          <Volume2 size={18} />
        )}
      </button>

      {/* Tooltip label */}
      <div
        className={`absolute bottom-14 right-0 whitespace-nowrap text-xs font-medium px-2 py-1 rounded-md pointer-events-none transition-opacity duration-200 ${
          isActive
            ? "opacity-0"
            : "opacity-0 group-hover:opacity-100"
        }`}
        style={{
          background: "rgba(0,0,0,0.7)",
          color: "#fff",
          backdropFilter: "blur(8px)",
        }}
      >
        Audio Guide
      </div>
    </div>
  );
};

export default AudioGuideButton;
