import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion, useScrollVelocity } from "@/lib/motion";

/**
 * Layered SVG botanicals. Stems, leaves and flower heads animate independently
 * (own durations + phases) so nothing moves in sync, and the shared --wind
 * variable is nudged up by scroll velocity for a stronger breeze.
 */
function useWind(target: React.RefObject<HTMLDivElement | null>) {
  const velocity = useScrollVelocity();
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const el = target.current;
    if (!el) return;
    let raf = 0;
    let current = 1;

    const tick = () => {
      const wanted = 1 + Math.min(velocity.current / 22, 0.85);
      current += (wanted - current) * 0.07;
      el.style.setProperty("--wind", current.toFixed(3));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced, target, velocity]);
}

type Props = {
  variant?: "palm" | "bougainvillea" | "frond";
  className?: string;
  flip?: boolean;
};

export function Botanical({ variant = "palm", className, flip }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  useWind(ref);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute select-none",
        flip && "scale-x-[-1]",
        className,
      )}
    >
      {variant === "palm" && <PalmSvg />}
      {variant === "bougainvillea" && <BougainvilleaSvg />}
      {variant === "frond" && <FrondSvg />}
    </div>
  );
}

function PalmSvg() {
  const fronds = [
    { d: "M100 220 C70 190 40 176 8 172 C40 186 66 202 100 220 Z", dur: "6.2s", delay: "0s", origin: "100% 100%" },
    { d: "M100 220 C74 176 52 150 26 128 C50 162 72 192 100 220 Z", dur: "7.4s", delay: "-1.1s", origin: "100% 100%" },
    { d: "M100 220 C96 172 92 132 88 92 C100 134 104 178 100 220 Z", dur: "5.6s", delay: "-2.3s", origin: "50% 100%" },
    { d: "M100 220 C126 178 150 150 178 128 C152 162 128 192 100 220 Z", dur: "6.8s", delay: "-0.6s", origin: "0% 100%" },
    { d: "M100 220 C132 190 162 176 194 172 C160 186 134 202 100 220 Z", dur: "8.1s", delay: "-3.4s", origin: "0% 100%" },
  ];

  return (
    <svg viewBox="0 0 200 320" className="h-full w-full" fill="none">
      <g
        className="sway-stem"
        style={{ ["--dur" as string]: "9.5s", ["--delay" as string]: "-1.4s" }}
      >
        <path
          d="M100 320 C98 290 100 258 100 224"
          stroke="var(--palm)"
          strokeWidth="5"
          strokeLinecap="round"
          opacity="0.75"
        />
        {fronds.map((f) => (
          <path
            key={f.d}
            d={f.d}
            className="sway-leaf"
            style={{
              ["--dur" as string]: f.dur,
              ["--delay" as string]: f.delay,
              ["--origin" as string]: f.origin,
            }}
            fill="var(--palm)"
            opacity="0.55"
          />
        ))}
      </g>
    </svg>
  );
}

function BougainvilleaSvg() {
  const heads = [
    { cx: 62, cy: 96, r: 11, dur: "5.2s", delay: "0s" },
    { cx: 84, cy: 74, r: 9, dur: "6.6s", delay: "-1.8s" },
    { cx: 46, cy: 68, r: 8, dur: "7.3s", delay: "-0.9s" },
    { cx: 100, cy: 108, r: 12, dur: "6.1s", delay: "-2.6s" },
    { cx: 70, cy: 132, r: 8, dur: "8.2s", delay: "-3.7s" },
  ];
  const leaves = [
    { d: "M74 158 C58 150 50 134 54 118 C70 126 78 142 74 158 Z", dur: "5.8s", delay: "-0.4s" },
    { d: "M90 176 C106 168 116 152 112 136 C96 144 86 160 90 176 Z", dur: "7.1s", delay: "-2.2s" },
    { d: "M62 196 C46 190 36 176 38 160 C54 166 64 180 62 196 Z", dur: "6.4s", delay: "-3.1s" },
  ];

  return (
    <svg viewBox="0 0 160 260" className="h-full w-full" fill="none">
      <g className="sway-stem" style={{ ["--dur" as string]: "10.5s" }}>
        <path
          d="M78 260 C74 224 80 190 76 156 C74 134 70 118 64 100"
          stroke="var(--palm)"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.7"
        />
        <path
          d="M78 214 C90 196 100 178 104 152"
          stroke="var(--palm)"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.5"
        />
        {leaves.map((l) => (
          <path
            key={l.d}
            d={l.d}
            className="sway-leaf"
            style={{ ["--dur" as string]: l.dur, ["--delay" as string]: l.delay }}
            fill="var(--palm)"
            opacity="0.5"
          />
        ))}
        {heads.map((h) => (
          <g
            key={`${h.cx}-${h.cy}`}
            className="sway-head"
            style={{ ["--dur" as string]: h.dur, ["--delay" as string]: h.delay }}
          >
            <circle cx={h.cx} cy={h.cy} r={h.r} fill="var(--coral)" opacity="0.55" />
            <circle cx={h.cx + h.r * 0.4} cy={h.cy - h.r * 0.4} r={h.r * 0.55} fill="var(--sunset)" opacity="0.5" />
          </g>
        ))}
      </g>
    </svg>
  );
}

function FrondSvg() {
  const blades = Array.from({ length: 9 }, (_, i) => i);
  return (
    <svg viewBox="0 0 260 160" className="h-full w-full" fill="none">
      <g className="sway-stem" style={{ ["--dur" as string]: "11s", ["--delay" as string]: "-2s" }}>
        <path d="M0 24 C80 34 170 66 254 118" stroke="var(--palm)" strokeWidth="4" strokeLinecap="round" opacity="0.6" />
        {blades.map((i) => {
          const t = i / (blades.length - 1);
          const x = 12 + t * 232;
          const y = 26 + t * t * 88;
          return (
            <path
              key={i}
              d={`M${x} ${y} C${x + 6} ${y + 34} ${x + 26} ${y + 52} ${x + 44} ${y + 56} C${x + 24} ${y + 40} ${x + 12} ${y + 22} ${x} ${y} Z`}
              className="sway-leaf"
              style={{
                ["--dur" as string]: `${4.6 + i * 0.42}s`,
                ["--delay" as string]: `-${i * 0.53}s`,
                ["--origin" as string]: "0% 0%",
              }}
              fill="var(--palm)"
              opacity={0.42 + (i % 3) * 0.08}
            />
          );
        })}
      </g>
    </svg>
  );
}
