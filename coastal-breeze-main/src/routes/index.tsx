import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import heroCoast from "@/assets/hero-coast.jpg";
import coast1 from "@/assets/coast-1.jpg";
import coastSunset from "@/assets/coast-sunset.jpg";
import expBeach from "@/assets/exp-beach.jpg";
import garden from "@/assets/stay-garden.jpg";
import botanicalPhoto from "@/assets/botanical.jpg";
import { rooms } from "@/lib/rooms";
import { BookingBar } from "@/components/BookingBar";
import { Botanical } from "@/components/Botanical";
import { ImageChoreography } from "@/components/ImageChoreography";
import { MaskedHeading } from "@/components/MaskedHeading";
import { PinnedCoast } from "@/components/PinnedCoast";
import { StayRail } from "@/components/StayRail";
import { ExperienceSelector } from "@/components/ExperienceSelector";
import { FoodRail } from "@/components/FoodRail";
import { OffersRail, OfferDatePicker } from "@/components/Offers";
import { GlowCard } from "@/components/GlowCard";
import { usePrefersReducedMotion } from "@/lib/motion";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Don Lonur — A Coastal Stay in Bamburi, Mombasa" },
      {
        name: "description",
        content:
          "Don Lonur is a beachfront-close BnB in Bamburi, Mombasa. Browse rooms, coastal offers and reserve your stay by the Indian Ocean.",
      },
      { property: "og:title", content: "Don Lonur — A Coastal Stay in Bamburi, Mombasa" },
      {
        property: "og:description",
        content: "Rooms a short walk from the Indian Ocean. Bamburi, Mombasa — Kenya's coast.",
      },
    ],
  }),
  component: Home,
});

/** Tasteful cursor depth — layers move a few pixels, nothing more. */
function useCursorDepth(ref: React.RefObject<HTMLDivElement | null>) {
  const reduced = usePrefersReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;

    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const tick = () => {
      cx += (tx - cx) * 0.05;
      cy += (ty - cy) * 0.05;
      el.style.setProperty("--mx", cx.toFixed(4));
      el.style.setProperty("--my", cy.toFixed(4));
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [reduced, ref]);
}

function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  useCursorDepth(heroRef);

  const featured = rooms.slice(0, 2);

  return (
    <>
      {/* ---------- HERO ---------- */}
      <section ref={heroRef} className="relative overflow-hidden">
        <div className="relative h-[86vh] min-h-[34rem] w-full">
          <img
            src={heroCoast}
            alt="Whitewashed coastal building with arches beside palms and turquoise water"
            width={1920}
            height={1200}
            className="absolute inset-0 h-[112%] w-[108%] -translate-x-[2%] -translate-y-[4%] object-cover"
            style={{
              transform:
                "translate3d(calc(-2% + var(--mx, 0) * -14px), calc(-4% + var(--my, 0) * -12px), 0)",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[oklch(0.42_0.13_262_/_0.42)] via-[oklch(0.58_0.14_240_/_0.1)] to-[oklch(0.27_0.06_244_/_0.55)]" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60rem_circle_at_20%_75%,oklch(0.72_0.13_210_/_0.28),transparent_65%)]" />

          <Botanical
            variant="frond"
            className="left-[-6%] top-[2%] h-40 w-72 opacity-80 sm:h-60 sm:w-[30rem]"
          />
          <Botanical
            variant="palm"
            flip
            className="bottom-[-4%] right-[-4%] h-64 w-44 opacity-70 sm:h-[28rem] sm:w-72"
          />

          <div
            className="absolute inset-x-0 bottom-[18%] px-4 sm:px-10"
            style={{
              transform: "translate3d(calc(var(--mx, 0) * 10px), calc(var(--my, 0) * 7px), 0)",
            }}
          >
            <p className="eyebrow text-[oklch(0.99_0.01_88_/_0.9)]">Bamburi · Mombasa</p>
            <h1 className="mt-3 max-w-4xl font-display text-[13vw] leading-[0.9] text-[oklch(0.99_0.01_88)] sm:text-[7.5rem]">
              DON LONUR
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-[oklch(0.99_0.01_88_/_0.92)] sm:text-lg">
              A coastal stay worth arriving for.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/book"
                className="btn-reef sheen rounded-full px-7 py-3.5 text-[0.72rem] tracking-[0.2em]"
              >
                BOOK A ROOM
              </Link>
              <Link
                to="/rooms"
                className="rounded-full border border-[oklch(0.99_0.01_88_/_0.6)] px-7 py-3.5 text-[0.72rem] tracking-[0.2em] text-[oklch(0.99_0.01_88)] transition-colors hover:bg-[oklch(0.99_0.01_88_/_0.14)]"
              >
                SEE THE ROOMS
              </Link>
            </div>
          </div>
        </div>

        {/* booking, front and centre */}
        <div className="relative z-10 mx-auto -mt-8 max-w-[78rem] px-4 sm:-mt-12 sm:px-8">
          <BookingBar />
          <p className="mt-5 text-xs text-muted-foreground">
            Availability shown is demonstration data while the booking system is being connected.
          </p>
        </div>
      </section>

      {/* ---------- STILLNESS: statement ---------- */}
      <section className="relative mx-auto max-w-[78rem] px-4 py-24 sm:px-8 sm:py-32">
        <Botanical
          variant="bougainvillea"
          className="right-0 top-6 hidden h-72 w-48 opacity-70 lg:block"
        />
        <p className="eyebrow">The stay</p>
        <MaskedHeading className="mt-6 max-w-3xl font-display text-4xl leading-[1.05] sm:text-6xl">
          Somewhere between the garden and the water, with the door left open.
        </MaskedHeading>
        <p className="mt-6 max-w-xl font-display text-2xl reef-text sm:text-3xl">
          Bamburi blue, all day long.
        </p>
        <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground">
          Don Lonur is a small coastal house in Bamburi, on the northern edge of Mombasa. Rooms are
          cool and plain, the garden does the decorating, and the beach is a short walk through the
          palms.
        </p>
      </section>

      {/* ---------- ROOM CHOREOGRAPHY ---------- */}
      <section className="pb-8">
        <ImageChoreography
          primary={featured[0]!.images[0]!}
          secondary={featured[0]!.images[1]!}
          caption="Coral Suite — bedroom and balcony."
        />
      </section>

      {/* ---------- THE STAY — horizontal, visitor-driven ---------- */}
      <section className="pb-24 sm:pb-32">
        <div className="mx-auto flex max-w-[78rem] flex-wrap items-end justify-between gap-6 px-4 sm:px-8">
          <MaskedHeading
            from="left"
            className="max-w-xl font-display text-3xl leading-tight sm:text-5xl"
          >
            THE STAY — four rooms, one shoreline.
          </MaskedHeading>
          <Link
            to="/rooms"
            className="link-draw text-[0.72rem] tracking-[0.2em] text-reef"
          >
            ALL ROOMS
          </Link>
        </div>
        <p className="mx-auto mt-4 max-w-[78rem] px-4 text-xs tracking-[0.18em] text-muted-foreground sm:px-8">
          DRAG · SWIPE · SCROLL SIDEWAYS
        </p>
        <div className="mt-10">
          <StayRail />
        </div>
      </section>

      {/* ---------- THE COAST — sticky, scroll-driven frames ---------- */}
      <PinnedCoast
        frames={[
          {
            src: coast1,
            alt: "Palm trees leaning over white sand and turquoise ocean water",
            label: "The shoreline",
            note: "A short walk through the palms and the sand takes over. Illustrative coastal photograph.",
          },
          {
            src: expBeach,
            alt: "Wide empty beach with shallow reef-sheltered water",
            label: "Reef-sheltered water",
            note: "The offshore reef keeps the swimming water calm through most of the day.",
          },
          {
            src: coastSunset,
            alt: "Indian Ocean sunset behind silhouetted palms",
            label: "Evening, Bamburi",
            note: "The light goes gold, then coral, then gone — quickly, the way it does on the equator.",
          },
        ]}
      />

      {/* ---------- STILLNESS: coast notes ---------- */}
      <section className="relative py-24 sm:py-32" style={{ background: "var(--gradient-sky)" }}>
        <div className="mx-auto grid max-w-[78rem] gap-8 px-4 sm:grid-cols-3 sm:px-8">
          {[
            {
              h: "Bamburi",
              p: "On Mombasa's north coast, along one of Kenya's longest sandy stretches.",
            },
            {
              h: "Reef-sheltered water",
              p: "The offshore reef keeps the swimming water calm through most of the day.",
            },
            {
              h: "Getting here",
              p: "Moi International Airport is on the other side of the city — roughly 40–60 minutes by road, depending on traffic.",
            },
          ].map((item) => (
            <GlowCard
              key={item.h}
              className="rounded-2xl border border-border/70 bg-card/70 p-6 backdrop-blur-sm"
            >
              <span className="block h-1 w-10 rounded-full" style={{ background: "var(--gradient-reef)" }} />
              <h3 className="mt-5 font-display text-xl">{item.h}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.p}</p>
            </GlowCard>
          ))}
        </div>
      </section>

      {/* ---------- EXPERIENCES ---------- */}
      <section className="mx-auto max-w-[78rem] px-4 py-24 sm:px-8 sm:py-32">
        <p className="eyebrow">Around the stay</p>
        <h2 className="mt-6 max-w-2xl font-display text-3xl leading-tight sm:text-5xl">
          Choose what the coast is for today.
        </h2>
        <div className="mt-14">
          <ExperienceSelector />
        </div>
      </section>

      {/* ---------- FOOD ---------- */}
      <section className="bg-deep py-24 text-[oklch(0.97_0.012_88)] sm:py-32">
        <div className="mx-auto max-w-[78rem] px-4 sm:px-8">
          <h2 className="font-display text-4xl leading-none sm:text-[4rem]">TASTE THE COAST</h2>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-[oklch(0.97_0.012_88_/_0.75)]">
            Coconut, lime, tamarind and whatever came out of the water this morning. The plates
            below are placeholder imagery of Swahili-coast style cooking, ready to be replaced with
            Don Lonur's own kitchen.
          </p>
        </div>
        <div className="mt-12">
          <FoodRail />
        </div>
      </section>

      {/* ---------- OFFERS ---------- */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-[78rem] px-4 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="max-w-xl font-display text-3xl leading-tight sm:text-5xl">
              Offers, for the way you travel.
            </h2>
            <Link
              to="/offers"
              className="link-draw text-[0.72rem] tracking-[0.2em] text-reef"
            >
              ALL OFFERS
            </Link>
          </div>
        </div>
        <div className="mt-12">
          <OffersRail />
        </div>
        <div className="mx-auto mt-12 max-w-[78rem] px-4 sm:px-8">
          <OfferDatePicker />
        </div>
      </section>

      {/* ---------- WHY ---------- */}
      <section className="relative overflow-hidden bg-sand py-24 sm:py-32">
        <Botanical
          variant="bougainvillea"
          className="bottom-0 left-[-2%] h-72 w-48 opacity-70 sm:h-96 sm:w-64"
        />
        <div className="mx-auto grid max-w-[78rem] gap-14 px-4 sm:px-8 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="eyebrow">Why Don Lonur</p>
            <h2 className="mt-6 font-display text-3xl leading-tight sm:text-5xl">
              Small house. Warm welcome. The sea doing the rest.
            </h2>
            <dl className="mt-10 divide-y divide-border border-y border-border">
              {[
                ["Beach access", "A short walk through the palms to the sand."],
                ["Coastal atmosphere", "Shade, breeze, garden, water — in that order."],
                ["Comfort", "Air conditioning, Wi-Fi, and beds made for long sleeping."],
                ["Warm hospitality", "A hosted stay, not a reception desk."],
                ["Relaxed stays", "Late breakfasts are encouraged."],
              ].map(([h, p]) => (
                <div
                  key={h}
                  className="group py-5 transition-colors hover:bg-[oklch(0.72_0.13_210_/_0.1)]"
                >
                  <dt className="font-display text-xl transition-transform duration-500 group-hover:translate-x-2 group-hover:text-reef">
                    {h}
                  </dt>
                  <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{p}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="grid gap-6">
            <img
              src={garden}
              alt="Courtyard garden with palms and a swimming pool beside white arches"
              loading="lazy"
              width={1500}
              height={1000}
              className="h-64 w-full object-cover sm:h-80"
            />
            <img
              src={botanicalPhoto}
              alt="Magenta bougainvillea against a whitewashed wall"
              loading="lazy"
              width={1200}
              height={1100}
              className="h-64 w-full object-cover sm:h-80"
            />
          </div>
        </div>
      </section>

      {/* ---------- CLOSING CTA ---------- */}
      <section className="mx-auto max-w-[78rem] px-4 py-24 text-center sm:px-8 sm:py-32">
        <h2 className="mx-auto max-w-2xl font-display text-4xl leading-[1.05] sm:text-6xl">
          Reserve a room, then start packing lightly.
        </h2>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link
            to="/book"
            className="btn-reef sheen rounded-full px-8 py-4 text-[0.72rem] tracking-[0.2em]"
          >
            RESERVE A ROOM
          </Link>
          <Link
            to="/gallery"
            className="rounded-full border border-foreground/25 px-8 py-4 text-[0.72rem] tracking-[0.2em] transition-colors hover:border-reef hover:text-reef"
          >
            SEE THE GALLERY
          </Link>
        </div>
      </section>
    </>
  );
}
