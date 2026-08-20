import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import behind from "@/assets/arrival-behind.jpg";
import glimpse from "@/assets/hero-coast.jpg";
import { usePrefersReducedMotion } from "@/lib/motion";
import { Botanical } from "./Botanical";

const KEY = "dl-arrival-seen";

/**
 * ARRIVAL — two panels part from the centre (left panel travels left, right
 * panel travels right) to uncover the Don Lonur coast, with the wordmark
 * revealed behind them. Roughly 1.6s, ENTER opens it immediately, SKIP jumps
 * straight through, shown once per browser session, and bypassed entirely for
 * reduced-motion visitors. Page scroll is only locked while it is on screen —
 * the sequence never scrolls anywhere.
 */
export function ArrivalDoors() {
  const reduced = usePrefersReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [done, setDone] = useState(false);
  const scope = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const seen = typeof sessionStorage !== "undefined" && sessionStorage.getItem(KEY);
    if (seen) return;
    setMounted(true);
    sessionStorage.setItem(KEY, "1");
  }, []);

  const finish = useCallback(() => setDone(true), []);

  // the parting sequence
  useEffect(() => {
    if (!mounted) return;
    if (reduced) {
      setDone(true);
      return;
    }
    const el = scope.current;
    if (!el) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const ctx = gsap.context(() => {
      const t = gsap.timeline({ onComplete: finish });

      // the wordmark waits behind the panels, then settles as they clear
      t.set("[data-arrival-word]", { autoAlpha: 0, scale: 1.06, y: 10 })
        .to("[data-arrival-glimpse]", { scale: 1, duration: 1.9, ease: "power2.out" }, 0)
        .to(
          "[data-arrival-panel='left']",
          { xPercent: -100, duration: 1.35, ease: "power3.inOut" },
          0.35,
        )
        .to(
          "[data-arrival-panel='right']",
          { xPercent: 100, duration: 1.35, ease: "power3.inOut" },
          0.35,
        )
        .to("[data-arrival-seam]", { autoAlpha: 0, duration: 0.4 }, 0.35)
        .to(
          "[data-arrival-word]",
          { autoAlpha: 1, scale: 1, y: 0, duration: 0.9, ease: "power2.out" },
          0.6,
        )
        .to(el, { autoAlpha: 0, duration: 0.45, ease: "power1.out" }, 1.35);

      tl.current = t;
    }, el);

    return () => {
      ctx.revert();
      tl.current = null;
      document.body.style.overflow = prevOverflow;
    };
  }, [mounted, reduced, finish]);

  useEffect(() => {
    if (done) document.body.style.overflow = "";
  }, [done]);

  // ENTER opens the doors now; ESC skips the whole thing
  const enter = useCallback(() => {
    const t = tl.current;
    if (!t) {
      finish();
      return;
    }
    if (t.time() < 0.35) t.seek(0.35);
    t.timeScale(2.2);
  }, [finish]);

  useEffect(() => {
    if (!mounted || done) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter") enter();
      if (e.key === "Escape") finish();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mounted, done, enter, finish]);

  if (!mounted || done) return null;

  return (
    <div
      ref={scope}
      className="fixed inset-0 z-[100] overflow-hidden bg-deep"
      role="dialog"
      aria-label="Arriving at Don Lonur"
    >
      {/* the coast waiting behind the doors */}
      <div className="absolute inset-0">
        <img
          data-arrival-glimpse
          src={glimpse}
          alt="Sunlit coastal architecture, palms and turquoise water at Don Lonur"
          className="h-full w-full scale-[1.1] object-cover will-change-transform"
          width={1920}
          height={1200}
        />
        <div className="absolute inset-0 bg-[oklch(0.24_0.055_244_/_0.34)]" />
        <Botanical
          variant="frond"
          className="left-[-4%] top-[4%] h-40 w-72 opacity-75 sm:h-56 sm:w-[26rem]"
        />
        <Botanical
          variant="palm"
          className="bottom-0 right-[2%] h-64 w-40 opacity-60 sm:h-96 sm:w-64"
        />

        {/* wordmark, revealed as the panels clear */}
        <div
          data-arrival-word
          className="pointer-events-none absolute inset-x-0 top-[40%] px-6 text-center will-change-transform"
        >
          <h1 className="font-display text-5xl leading-none text-[oklch(0.985_0.014_88)] sm:text-7xl lg:text-8xl">
            DON LONUR
          </h1>
          <p className="mt-5 text-[0.7rem] tracking-[0.4em] text-[oklch(0.96_0.02_84_/_0.85)]">
            BAMBURI · MOMBASA
          </p>
        </div>
      </div>

      {/* the two panels */}
      {(["left", "right"] as const).map((side) => (
        <div
          key={side}
          data-arrival-panel={side}
          className="absolute inset-y-0 w-1/2 overflow-hidden will-change-transform"
          style={{
            left: side === "left" ? 0 : "50%",
            background:
              "linear-gradient(" +
              (side === "left" ? "100deg" : "260deg") +
              ", oklch(0.24 0.05 244), oklch(0.31 0.055 240) 55%, oklch(0.2 0.04 244))",
          }}
        >
          <img
            src={behind}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover opacity-25"
            width={1600}
            height={1000}
          />
          <div className="absolute inset-6 border border-[oklch(0.93_0.035_80_/_0.22)] sm:inset-10" />
          <div className="absolute inset-12 border border-[oklch(0.93_0.035_80_/_0.12)] sm:inset-20" />
          <div
            className="absolute top-1/2 h-10 w-1.5 -translate-y-1/2 rounded-full bg-[oklch(0.85_0.045_76_/_0.7)]"
            style={{ [side === "left" ? "right" : "left"]: "1.1rem" }}
          />
        </div>
      ))}

      {/* the seam label sits on the closed doors */}
      <div
        data-arrival-seam
        className="pointer-events-none absolute inset-x-0 top-[40%] z-10 px-6 text-center"
      >
        <p className="eyebrow text-[oklch(0.93_0.035_80_/_0.7)]">Arriving at</p>
      </div>

      <div className="absolute bottom-6 right-6 z-20 flex gap-2">
        <button
          type="button"
          onClick={enter}
          className="rounded-full bg-[oklch(0.93_0.035_80_/_0.16)] px-5 py-2 text-[0.7rem] tracking-[0.2em] text-[oklch(0.96_0.02_84)] transition-colors hover:bg-[oklch(0.93_0.035_80_/_0.28)]"
        >
          ENTER
        </button>
        <button
          type="button"
          onClick={finish}
          className="rounded-full border border-[oklch(0.93_0.035_80_/_0.4)] px-4 py-2 text-[0.7rem] tracking-[0.2em] text-[oklch(0.93_0.035_80)] transition-colors hover:bg-[oklch(0.93_0.035_80_/_0.14)]"
        >
          SKIP
        </button>
      </div>
    </div>
  );
}
