import { useEffect, useRef, useState } from "react";

/**
 * useScrollDirection
 * returns "up" | "down"
 * lightweight, uses requestAnimationFrame and a pixel threshold
 */
export default function useScrollDirection({
  initialDirection = "up",
  threshold = 10,
} = {}) {
  const [direction, setDirection] = useState(initialDirection);
  const lastY = useRef(typeof window !== "undefined" ? window.scrollY : 0);
  const ticking = useRef(false);

  useEffect(() => {
    const update = () => {
      const scrollY = window.scrollY || 0;
      const delta = scrollY - lastY.current;

      if (Math.abs(delta) > threshold) {
        setDirection(delta > 0 ? "down" : "up");
        lastY.current = scrollY;
      }
      ticking.current = false;
    };

    const onScroll = () => {
      if (!ticking.current) {
        window.requestAnimationFrame(update);
        ticking.current = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return direction;
}