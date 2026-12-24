import { useEffect, useState } from "react";

export function useTypewriter(text, animate = true) {
  const [displayedText, setDisplayedText] = useState(animate ? "" : text);
  const [isDone, setIsDone] = useState(!animate);

  useEffect(() => {
    if (!animate) {
      setDisplayedText(text);
      setIsDone(true);
      return;
    }

    if (!text) {
      setDisplayedText("");
      setIsDone(true);
      return;
    }

    setDisplayedText("");
    setIsDone(false);

    // Scale chunk size smoothly with response length so long answers stay snappy (~1.5-2.5s max)
    const step = text.length > 600 ? 6 : text.length > 250 ? 3 : 2;
    const intervalMs = 12;
    let cursor = 0;

    const timer = setInterval(() => {
      cursor = Math.min(cursor + step, text.length);
      setDisplayedText(text.slice(0, cursor));

      if (cursor >= text.length) {
        setIsDone(true);
        clearInterval(timer);
      }
    }, intervalMs);

    return () => clearInterval(timer);
  }, [text, animate]);

  return { displayedText, isDone };
}
