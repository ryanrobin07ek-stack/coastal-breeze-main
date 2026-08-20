import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DragRail } from "@/components/DragRail";
import { rooms, formatPrice } from "@/lib/rooms";
import { usePrefersReducedMotion } from "@/lib/motion";

/**
 * THE STAY — rooms arranged as one horizontal editorial run. The visitor drags,
 * swipes or scrolls it themselves (DragRail carries the momentum); nothing
 * advances on its own. Cards stagger in once on approach, then stay still.
 */
export function StayRail() {
  const scope = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const el = scope.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-stay-card]",
        { yPercent: 8, clipPath: "inset(0 0 24% 0)", autoAlpha: 0.35 },
        {
          yPercent: 0,
          clipPath: "inset(0 0 0% 0)",
          autoAlpha: 1,
          ease: "power3.out",
          duration: 1,
          stagger: 0.12,
          scrollTrigger: { trigger: el, start: "top 82%", once: true },
        },
      );
    }, el);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <div ref={scope}>
      <DragRail
        label="Don Lonur rooms — drifting chain, drag or swipe to explore"
        className="px-4 sm:px-8"
        autoScroll
        speed={0.55}
      >
        {[...rooms, ...rooms].map((room, index) => {
          const i = index % rooms.length;
          const clone = index >= rooms.length;
          return (
          <article
            key={`${room.slug}-${index}`}
            data-stay-card
            aria-hidden={clone || undefined}
            className={`w-[80vw] shrink-0 sm:w-[34rem] ${i % 2 ? "sm:mt-16" : ""}`}
          >
            <figure className="group relative overflow-hidden">
              <img
                src={room.images[0]!.src}
                alt={room.images[0]!.alt}
                loading="lazy"
                width={room.images[0]!.width}
                height={room.images[0]!.height}
                draggable={false}
                className="h-[46vh] w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05] sm:h-[30rem]"
              />
              <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100 bg-[linear-gradient(160deg,oklch(0.42_0.13_262_/_0.45),transparent_60%)]" />
              <figcaption className="pointer-events-none absolute left-0 top-0 p-4 font-display text-5xl text-[oklch(0.99_0.01_88_/_0.85)] sm:p-6 sm:text-7xl">
                {String(i + 1).padStart(2, "0")}
              </figcaption>
            </figure>

            <div className="mt-5">
              <p className="eyebrow">
                {room.beds} · Sleeps {room.capacity} · {room.sizeSqm} m²
              </p>
              <h3 className="mt-3 font-display text-2xl leading-tight sm:text-3xl">{room.name}</h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
                {room.tagline}.
              </p>
              <p className="mt-4 font-display text-xl">
                {formatPrice(room.pricePerNight, room.currency)}
                <span className="ml-2 text-[0.65rem] tracking-[0.15em] text-muted-foreground">
                  / NIGHT · DEMO RATE
                </span>
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  to="/rooms/$slug"
                  params={{ slug: room.slug }}
                  className="rounded-full border border-foreground/25 px-5 py-2.5 text-[0.68rem] tracking-[0.2em] transition-colors hover:border-reef hover:bg-[oklch(0.72_0.13_210_/_0.12)] hover:text-reef"
                >
                  VIEW ROOM
                </Link>
                <Link
                  to="/book"
                  search={{ room: room.slug }}
                  className="btn-reef sheen rounded-full px-5 py-2.5 text-[0.68rem] tracking-[0.2em]"
                >
                  BOOK THIS ROOM
                </Link>
              </div>
            </div>
          </article>
          );
        })}
      </DragRail>
    </div>
  );
}
