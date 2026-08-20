import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion } from "@/lib/motion";

type Img = { src: string; alt: string; width: number; height: number };

/**
 * Scroll-driven image choreography: the first image expands from a narrow crop
 * toward full width while the second slides in and clips over it. Scrub only —
 * the page is never scrolled or pinned by this component.
 */
export function ImageChoreography({
  primary,
  secondary,
  caption,
}: {
  primary: Img;
  secondary: Img;
  caption?: string;
}) {
  const scope = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const el = scope.current;
    if (!el) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top 78%",
          end: "bottom 30%",
          scrub: 0.8,
        },
      });

      tl.fromTo(
        "[data-choreo='primary']",
        { width: "46%", xPercent: 0 },
        { width: "100%", ease: "none" },
        0,
      )
        .fromTo(
          "[data-choreo='primary'] img",
          { scale: 1.18 },
          { scale: 1, ease: "none" },
          0,
        )
        .fromTo(
          "[data-choreo='secondary']",
          { clipPath: "inset(0 0 0 100%)", xPercent: 12 },
          { clipPath: "inset(0 0 0 0%)", xPercent: 0, ease: "none" },
          0.35,
        );
    }, el);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <div ref={scope} className="relative overflow-hidden">
      <div className="relative h-[62vh] min-h-[22rem] w-full sm:h-[78vh]">
        <div
          data-choreo="primary"
          className="absolute inset-y-0 left-0 w-full overflow-hidden sm:w-[46%]"
        >
          <img
            src={primary.src}
            alt={primary.alt}
            className="h-full w-full object-cover"
            loading="lazy"
            width={primary.width}
            height={primary.height}
          />
        </div>
        <div
          data-choreo="secondary"
          className="absolute inset-y-0 right-0 w-[72%] overflow-hidden sm:w-[58%]"
        >
          <img
            src={secondary.src}
            alt={secondary.alt}
            className="h-full w-full object-cover"
            loading="lazy"
            width={secondary.width}
            height={secondary.height}
          />
        </div>
      </div>
      {caption && (
        <p className="px-4 pt-4 text-xs text-muted-foreground sm:px-8">{caption}</p>
      )}
    </div>
  );
}
