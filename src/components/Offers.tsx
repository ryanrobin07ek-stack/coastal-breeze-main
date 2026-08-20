import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { offers, quoteOffer, type Offer } from "@/lib/offers";
import { formatPrice } from "@/lib/rooms";
import { todayISO } from "@/lib/availability";
import { DragRail } from "./DragRail";

const accentVar: Record<Offer["accent"], string> = {
  ocean: "var(--ocean)",
  coral: "var(--coral)",
  palm: "var(--palm)",
  sunset: "var(--sunset)",
  turquoise: "var(--turquoise)",
};

export function OffersRail() {
  return (
    <DragRail label="Offers — drag or use arrow keys" className="px-4 pb-4 sm:px-8">
      {offers.map((offer) => (
        <article
          key={offer.slug}
          className="relative w-[76vw] shrink-0 overflow-hidden border border-border bg-card p-6 sm:w-[24rem] sm:p-8"
        >
          <span
            className="absolute inset-x-0 top-0 h-1"
            style={{ background: accentVar[offer.accent] }}
            aria-hidden="true"
          />
          <p className="eyebrow">Demo offer</p>
          <h3 className="mt-3 font-display text-3xl leading-none">{offer.name}</h3>
          <p
            className="mt-4 font-display text-5xl leading-none"
            style={{ color: accentVar[offer.accent] }}
          >
            −{offer.discountPct}%
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{offer.blurb}</p>
          <p className="mt-4 text-xs text-muted-foreground">{offer.conditions}</p>
          <Link
            to="/book"
            className="mt-6 inline-flex text-[0.7rem] tracking-[0.2em] text-foreground underline-offset-8 hover:underline"
          >
            CHECK DATES
          </Link>
        </article>
      ))}
    </DragRail>
  );
}

/** Small date-driven rate comparison. Mock numbers, clearly labelled. */
export function OfferDatePicker() {
  const [checkIn, setCheckIn] = useState(todayISO(14));
  const [slug, setSlug] = useState(offers[0]!.slug);
  const offer = offers.find((o) => o.slug === slug)!;
  const quote = quoteOffer(offer, checkIn);

  return (
    <div className="grid gap-8 border border-border bg-card p-6 sm:p-10 lg:grid-cols-[0.9fr_1.1fr]">
      <div>
        <p className="eyebrow">Demo rate check</p>
        <h3 className="mt-3 font-display text-3xl leading-tight sm:text-4xl">
          Pick a date, see the difference.
        </h3>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-1 border-b border-border pb-2">
            <span className="eyebrow">Arrival</span>
            <input
              type="date"
              className="bg-transparent text-sm outline-none"
              value={checkIn}
              min={todayISO()}
              onChange={(e) => setCheckIn(e.target.value)}
            />
          </label>
          <label className="flex flex-col gap-1 border-b border-border pb-2">
            <span className="eyebrow">Offer</span>
            <select
              className="bg-transparent text-sm outline-none"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
            >
              {offers.map((o) => (
                <option key={o.slug} value={o.slug}>
                  {o.name}
                </option>
              ))}
            </select>
          </label>
        </div>
        <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
          Figures below are placeholder values used to demonstrate the interface. Real
          date-based pricing will come from the booking system.
        </p>
      </div>

      <dl className="grid content-center gap-4">
        <div className="flex items-baseline justify-between border-b border-border pb-3">
          <dt className="eyebrow">Normal rate</dt>
          <dd className="font-display text-2xl">{formatPrice(quote.normalRate)}</dd>
        </div>
        <div className="flex items-baseline justify-between border-b border-border pb-3">
          <dt className="eyebrow">Offer rate</dt>
          <dd className="font-display text-3xl text-accent">
            {formatPrice(quote.offerRate)}
          </dd>
        </div>
        <div className="flex items-baseline justify-between">
          <dt className="eyebrow">Saving</dt>
          <dd className="font-display text-2xl" style={{ color: "var(--palm)" }}>
            {quote.applies ? formatPrice(quote.saving) : "—"}
          </dd>
        </div>
        <p className="text-xs text-muted-foreground">
          {quote.applies
            ? `${offer.name} applies to this demo date.`
            : `${offer.name} does not apply to this demo date.`}
        </p>
      </dl>
    </div>
  );
}
