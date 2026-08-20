import { createFileRoute, Link } from "@tanstack/react-router";
import { OffersRail, OfferDatePicker } from "@/components/Offers";
import { offers } from "@/lib/offers";
import { Botanical } from "@/components/Botanical";
import sunset from "@/assets/coast-sunset.jpg";

export const Route = createFileRoute("/offers")({
  head: () => ({
    meta: [
      { title: "Offers — Don Lonur, Bamburi Mombasa" },
      {
        name: "description",
        content:
          "Weekday escapes, long stays, early booking and family rates at Don Lonur — demonstration offers ahead of live pricing.",
      },
      { property: "og:title", content: "Offers — Don Lonur" },
      {
        property: "og:description",
        content: "Placeholder coastal offers and a demo date-based rate comparison.",
      },
    ],
  }),
  component: OffersPage,
});

function OffersPage() {
  return (
    <>
      <header className="relative overflow-hidden px-4 pb-12 pt-20 sm:px-8 sm:pt-28">
        <Botanical variant="frond" flip className="left-[-6%] top-4 h-40 w-72 opacity-70 sm:h-56 sm:w-[26rem]" />
        <div className="mx-auto max-w-[78rem]">
          <p className="eyebrow">Offers</p>
          <h1 className="mt-5 font-display text-[12vw] leading-[0.94] sm:text-[5.5rem]">
            STAY FOR LESS
          </h1>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground">
            The offers below are placeholders that demonstrate how date-based pricing will
            work. They are not published Don Lonur discounts.
          </p>
        </div>
      </header>

      <section className="py-8">
        <OffersRail />
      </section>

      <section className="mx-auto max-w-[78rem] px-4 py-12 sm:px-8">
        <OfferDatePicker />
      </section>

      <figure className="mt-8">
        <img
          src={sunset}
          alt="Sunset over the Indian Ocean with a dhow silhouette"
          loading="lazy"
          width={1600}
          height={1000}
          className="h-[46vh] w-full object-cover sm:h-[60vh]"
        />
        <figcaption className="mx-auto mt-3 max-w-[78rem] px-4 text-xs text-muted-foreground sm:px-8">
          Illustrative Indian Ocean sunset photograph.
        </figcaption>
      </figure>

      <section className="mx-auto max-w-[78rem] px-4 py-24 sm:px-8 sm:py-32">
        <h2 className="font-display text-3xl leading-tight sm:text-5xl">Offer terms</h2>
        <ul className="mt-10 divide-y divide-border border-y border-border">
          {offers.map((offer) => (
            <li key={offer.slug} className="grid gap-2 py-5 sm:grid-cols-[1fr_auto]">
              <div>
                <p className="font-display text-xl">{offer.name}</p>
                <p className="mt-1 text-sm text-muted-foreground">{offer.conditions}</p>
              </div>
              <p className="font-display text-xl text-accent">−{offer.discountPct}%</p>
            </li>
          ))}
        </ul>
        <Link
          to="/book"
          className="mt-10 inline-flex rounded-full bg-accent px-8 py-4 text-[0.72rem] tracking-[0.2em] text-accent-foreground"
        >
          BOOK A ROOM
        </Link>
      </section>
    </>
  );
}
