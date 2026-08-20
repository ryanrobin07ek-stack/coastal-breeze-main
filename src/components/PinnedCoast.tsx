import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Botanical } from "@/components/Botanical";
import { usePrefersReducedMotion } from "@/lib/motion";

type Frame = {
  src: string;
  alt: string;
  label: string;
  note: string;
};

/**
 * THE COAST — a sticky visual moment. The section stays in view while the
 * visitor's own scrolling drives the progression between three coastal frames:
 * each one uncovers the next through a clip mask while the previous settles
 * back in scale. No pinning plugin, no snapping, no auto-scroll — the sticky
 * container simply holds still while scroll position scrubs the composition.
 */
export function PinnedCoast({ frames }: { frames: Frame[] }) {
  const scope = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const el = scope.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const layers = gsap.utils.toArray<HTMLElement>("[data-coast-frame]");
      const caps = gsap.utils.toArray<HTMLElement>("[data-coast-cap]");

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.9,
        },
      });

      layers.forEach((layer, i) => {
        if (i === 0) return;
        // the incoming frame uncovers upward, the outgoing one eases back
        tl.fromTo(
          layer,
          { clipPath: "inset(100% 0 0 0)", scale: 1.12 },
          { clipPath: "inset(0% 0 0 0)", scale: 1 },
          i - 1,
        ).fromTo(layers[i - 1]!, { scale: 1 }, { scale: 0.94 }, i - 1);
      });

      caps.forEach((cap, i) => {
        if (i === 0) return;
        tl.fromTo(cap, { autoAlpha: 0, yPercent: 40 }, { autoAlpha: 1, yPercent: 0 }, i - 1 + 0.25);
        tl.to(caps[i - 1]!, { autoAlpha: 0, yPercent: -30 }, i - 1 + 0.15);
      });

      // the headline starts tucked behind the imagery, then clears it
      tl.fromTo(
        "[data-coast-title]",
        { yPercent: 24, clipPath: "inset(0 0 100% 0)" },
        { yPercent: 0, clipPath: "inset(0 0 0% 0)" },
        0,
      );
    }, el);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      ref={scope}
      aria-label="The coast"
      className="relative bg-deep text-[oklch(0.97_0.012_88)]"
      style={{ height: `${frames.length * 100}vh` }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {frames.map((f, i) => (
          <div
            key={f.src}
            data-coast-frame
            className="absolute inset-0 will-change-transform"
            style={{ zIndex: i + 1 }}
          >
            <img
              src={f.src}
              alt={f.alt}
              loading={i === 0 ? "eager" : "lazy"}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.22_0.05_244_/_0.68)] via-[oklch(0.22_0.05_244_/_0.15)] to-[oklch(0.22_0.05_244_/_0.35)]" />
          </div>
        ))}

        <Botanical
          variant="frond"
          className="left-[-8%] top-[-2%] z-20 h-40 w-72 opacity-70 sm:h-56 sm:w-[28rem]"
        />
        <Botanical
          variant="palm"
          flip
          className="bottom-[-6%] right-[-6%] z-20 h-56 w-40 opacity-60 sm:h-[26rem] sm:w-72"
        />

        <div className="pointer-events-none absolute inset-0 z-30 flex flex-col justify-between px-4 py-16 sm:px-10 sm:py-20">
          <h2
            data-coast-title
            className="max-w-4xl font-display text-[13vw] leading-[0.88] sm:text-[7rem]"
          >
            THE COAST
          </h2>

          <div className="relative h-28 sm:h-24">
            {frames.map((f, i) => (
              <div
                key={f.label}
                data-coast-cap
                className="absolute inset-x-0 bottom-0"
                style={{ opacity: i === 0 ? 1 : 0 }}
              >
                <p className="eyebrow text-[oklch(0.97_0.012_88_/_0.85)]">
                  {String(i + 1).padStart(2, "0")} · {f.label}
                </p>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-[oklch(0.97_0.012_88_/_0.8)]">
                  {f.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
