import { useEffect, useRef } from "react";
import { usePrefersReducedMotion, useScrollVelocity } from "@/lib/motion";

/**
 * The persistent Don Lonur seal. Rotates continuously; rotation speed is driven
 * by scroll velocity and eases back down when the page is still.
 */
export function Seal() {
  const ref = useRef<SVGSVGElement>(null);
  const velocity = useScrollVelocity();
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;

    let angle = 0;
    let speed = 6; // deg per second at rest
    let last = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const target = 6 + Math.min(velocity.current * 14, 190);
      speed += (target - speed) * 0.06;
      angle = (angle + speed * dt) % 360;
      el.style.transform = `rotate(${angle.toFixed(2)}deg)`;
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced, velocity]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-3 top-20 z-30 h-20 w-20 sm:left-6 sm:top-28 sm:h-28 sm:w-28 lg:h-32 lg:w-32"
    >
      <svg
        ref={ref}
        viewBox="0 0 200 200"
        className="h-full w-full drop-shadow-[0_6px_18px_rgba(20,50,80,0.18)]"
        style={{ willChange: "transform" }}
      >
        <defs>
          <path
            id="seal-outer"
            d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0"
            fill="none"
          />
          <path
            id="seal-inner"
            d="M100,100 m-52,0 a52,52 0 1,0 104,0 a52,52 0 1,0 -104,0"
            fill="none"
          />
        </defs>
        <circle cx="100" cy="100" r="88" fill="oklch(1 0 0 / 0.14)" />
        <circle cx="100" cy="100" r="88" fill="none" stroke="var(--deep)" strokeWidth="1" opacity="0.35" />
        <circle cx="100" cy="100" r="62" fill="none" stroke="var(--coral)" strokeWidth="1" opacity="0.6" />
        <text
          fill="var(--deep)"
          fontSize="15"
          letterSpacing="5.4"
          fontFamily="var(--font-sans)"
          opacity="0.85"
        >
          <textPath href="#seal-outer" startOffset="0%">
            DON LONUR · MOMBASA · COASTAL STAY ·
          </textPath>
        </text>
        <text
          fill="var(--ocean)"
          fontSize="11"
          letterSpacing="4"
          fontFamily="var(--font-sans)"
          opacity="0.7"
        >
          <textPath href="#seal-inner" startOffset="0%">
            BAMBURI · KENYA · INDIAN OCEAN ·
          </textPath>
        </text>
        <g stroke="var(--ocean)" strokeWidth="2" strokeLinecap="round" opacity="0.6" fill="none">
          <path d="M78 104 q11 -9 22 0 t22 0" />
          <path d="M82 114 q9 -7 18 0 t18 0" />
        </g>
        <circle cx="100" cy="88" r="5" fill="var(--sunset)" opacity="0.8" />
      </svg>
    </div>
  );
}
