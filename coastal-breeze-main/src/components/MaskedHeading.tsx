import { useEffect, useRef, type ElementType, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/lib/motion";

/**
 * Large editorial typography that reveals through a clip mask as the visitor
 * scrolls. Scrub-driven, transform/clip-path only, never scrolls the page.
 * Deliberately reserved for statement headings — body copy stays calm.
 */
export function MaskedHeading({
  as: Tag = "h2",
  children,
  className,
  from = "bottom",
}: {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  from?: "bottom" | "left";
}) {
  const ref = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        {
          clipPath: from === "bottom" ? "inset(0 0 100% 0)" : "inset(0 100% 0 0)",
          yPercent: from === "bottom" ? 12 : 0,
          xPercent: from === "left" ? -4 : 0,
        },
        {
          clipPath: "inset(0 0 0% 0)",
          yPercent: 0,
          xPercent: 0,
          ease: "power2.out",
          duration: 1.1,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        },
      );
    }, el);

    return () => ctx.revert();
  }, [reduced, from]);

  return (
    <Tag ref={ref} className={cn("will-change-transform", className)}>
      {children}
    </Tag>
  );
}
