import { useState, useEffect, useRef } from "react";

export const useTypewriter = (texts: string[], speed = 80, pauseMs = 2200) => {
  const [displayText, setDisplayText] = useState("");
  const [textIndex, setTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const pauseRef = useRef(false);

  useEffect(() => {
    if (pauseRef.current) return;
    const current = texts[textIndex % texts.length];

    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          const next = current.slice(0, displayText.length + 1);
          setDisplayText(next);
          if (next === current) {
            pauseRef.current = true;
            setTimeout(() => {
              pauseRef.current = false;
              setIsDeleting(true);
            }, pauseMs);
          }
        } else {
          const next = current.slice(0, displayText.length - 1);
          setDisplayText(next);
          if (next === "") {
            setIsDeleting(false);
            setTextIndex((i) => i + 1);
          }
        }
      },
      isDeleting ? speed * 0.45 : speed
    );

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, textIndex, texts, speed, pauseMs]);

  return displayText;
};
