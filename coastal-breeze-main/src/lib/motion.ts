import { useEffect, useRef, useState } from "react";

/** True when the visitor asked the OS to reduce motion. */
export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

/**
 * Smoothed absolute scroll velocity in px/frame-ish units, exposed through a ref
 * so consumers can read it inside their own rAF loop without re-rendering.
 * Never moves the page — read only.
 */
export function useScrollVelocity() {
  const velocity = useRef(0);

  useEffect(() => {
    let last = window.scrollY;
    let raf = 0;

    const tick = () => {
      const y = window.scrollY;
      const delta = Math.abs(y - last);
      last = y;
      // ease toward the new delta, then decay when the page is still
      velocity.current = velocity.current * 0.88 + delta * 0.12;
      if (velocity.current < 0.01) velocity.current = 0;
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return velocity;
}

/** Hydration-safe flag for browser-only rendering. */
export function useHydrated() {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return hydrated;
}
