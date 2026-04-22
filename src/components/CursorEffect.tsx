import { useEffect, useRef, useState } from "react";

const CursorEffect = () => {
  const [isPointer] = useState(() => {
    if (typeof window === "undefined") return false;
    if (navigator.maxTouchPoints > 0) return false; // phones & tablets, even with trackpad attached
    return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  });
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const posRef = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    if (!isPointer) return;

    document.body.classList.add("custom-cursor");

    const onMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };
      if (!isVisible) setIsVisible(true);
    };

    const onOver = (e: MouseEvent) => {
      const target = (e.target as Element).closest(
        'a, button, [role="button"], input, textarea, select, label'
      );
      setIsHovering(!!target);
    };

    const onLeave = () => setIsVisible(false);
    const onEnter = () => setIsVisible(true);

    const tick = () => {
      // Dot follows cursor exactly
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${posRef.current.x}px, ${posRef.current.y}px)`;
      }
      // Ring lags behind
      ringPos.current.x += (posRef.current.x - ringPos.current.x) * 0.13;
      ringPos.current.y += (posRef.current.y - ringPos.current.y) * 0.13;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringPos.current.x}px, ${ringPos.current.y}px)`;
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    document.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove("custom-cursor");
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      cancelAnimationFrame(rafRef.current);
    };
  }, [isPointer]);

  if (!isPointer) return null;

  return (
    <>
      {/* Dot */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 pointer-events-none rounded-full bg-primary transition-[width,height,opacity] duration-150 ${
          isHovering ? "w-4 h-4 opacity-90" : "w-2.5 h-2.5 opacity-100"
        } ${isVisible ? "" : "opacity-0"}`}
        style={{ zIndex: 2147483647, marginLeft: isHovering ? "-8px" : "-5px", marginTop: isHovering ? "-8px" : "-5px", willChange: "transform" }}
      />
      {/* Ring */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 pointer-events-none rounded-full border-2 border-primary/60 transition-[width,height,opacity] duration-200 ${
          isHovering ? "w-14 h-14 opacity-70 border-primary" : "w-9 h-9 opacity-40"
        } ${isVisible ? "" : "opacity-0"}`}
        style={{ zIndex: 2147483646, marginLeft: isHovering ? "-28px" : "-18px", marginTop: isHovering ? "-28px" : "-18px", willChange: "transform" }}
      />
    </>
  );
};

export default CursorEffect;
