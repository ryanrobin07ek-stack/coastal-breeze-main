import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { searchAvailability, nightsBetween, todayISO } from "@/lib/availability";
import { formatPrice } from "@/lib/rooms";
import { Botanical } from "@/components/Botanical";
import { cn } from "@/lib/utils";

const searchSchema = z.object({
  checkIn: z.string().optional(),
  checkOut: z.string().optional(),
  guests: z.coerce.number().min(1).max(6).optional(),
  room: z.string().optional(),
});

export const Route = createFileRoute("/book")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Book a Room — Don Lonur, Bamburi Mombasa" },
      {
        name: "description",
        content:
          "Choose dates and guests, compare rooms and continue to reservation at Don Lonur in Bamburi, Mombasa.",
      },
      { property: "og:title", content: "Book a Room — Don Lonur" },
      {
        property: "og:description",
        content: "Select your dates, compare coastal rooms and reserve your stay.",
      },
    ],
  }),
  component: BookPage,
});

function BookPage() {
  const search = Route.useSearch();
  const [checkIn, setCheckIn] = useState(search.checkIn ?? todayISO(1));
  const [checkOut, setCheckOut] = useState(search.checkOut ?? todayISO(3));
  const [guests, setGuests] = useState(search.guests ?? 2);
  const [selected, setSelected] = useState<string | null>(search.room ?? null);
  const [confirmed, setConfirmed] = useState(false);

  const nights = nightsBetween(checkIn, checkOut);
  const results = useMemo(
    () => searchAvailability({ checkIn, checkOut, guests }),
    [checkIn, checkOut, guests],
  );
  const chosen = results.find((r) => r.room.slug === selected) ?? null;

  const field = "w-full bg-transparent text-sm outline-none";

  return (
    <>
      <header className="relative overflow-hidden px-4 pb-10 pt-20 sm:px-8 sm:pt-28">
        <Botanical variant="bougainvillea" className="right-2 top-6 hidden h-64 w-44 opacity-70 lg:block" />
        <div className="mx-auto max-w-[78rem]">
          <p className="eyebrow">Reserve</p>
          <h1 className="mt-5 font-display text-[12vw] leading-[0.94] sm:text-[5.5rem]">
            BOOK A ROOM
          </h1>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground">
            Availability and pricing below are demonstration data. Nothing is charged, and
            no reservation is confirmed with the property yet.
          </p>
        </div>
      </header>

      {/* step 1 — dates */}
      <section className="mx-auto max-w-[78rem] px-4 sm:px-8">
        <div className="grid overflow-hidden border border-border bg-card sm:grid-cols-3">
          <label className="flex flex-col gap-1 border-b border-border px-5 py-4 sm:border-b-0 sm:border-r">
            <span className="eyebrow">Check-in</span>
            <input
              type="date"
              className={field}
              value={checkIn}
              min={todayISO()}
              onChange={(e) => setCheckIn(e.target.value)}
            />
          </label>
          <label className="flex flex-col gap-1 border-b border-border px-5 py-4 sm:border-b-0 sm:border-r">
            <span className="eyebrow">Check-out</span>
            <input
              type="date"
              className={field}
              value={checkOut}
              min={checkIn}
              onChange={(e) => setCheckOut(e.target.value)}
            />
          </label>
          <label className="flex flex-col gap-1 px-5 py-4">
            <span className="eyebrow">Guests</span>
            <select
              className={field}
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
            >
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? "guest" : "guests"}
                </option>
              ))}
            </select>
          </label>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          {nights > 0
            ? `${nights} ${nights === 1 ? "night" : "nights"} · ${guests} ${guests === 1 ? "guest" : "guests"}`
            : "Choose a check-out date after your arrival."}
        </p>
      </section>

      {/* step 2 — compare rooms */}
      <section className="mx-auto max-w-[78rem] px-4 py-16 sm:px-8 sm:py-20">
        <h2 className="font-display text-3xl leading-tight sm:text-4xl">Available rooms</h2>
        <ul className="mt-10 space-y-4">
          {results.map((result) => {
            const isSelected = selected === result.room.slug;
            const disabled = result.status === "unavailable";
            return (
              <li key={result.room.slug}>
                <div
                  className={cn(
                    "grid gap-6 border p-4 transition-colors sm:grid-cols-[14rem_1fr_auto] sm:p-6",
                    isSelected ? "border-accent bg-card" : "border-border bg-background",
                    disabled && "opacity-55",
                  )}
                >
                  <img
                    src={result.room.images[0]!.src}
                    alt={result.room.images[0]!.alt}
                    loading="lazy"
                    width={result.room.images[0]!.width}
                    height={result.room.images[0]!.height}
                    className="h-40 w-full object-cover sm:h-32"
                  />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline gap-3">
                      <h3 className="font-display text-2xl">{result.room.name}</h3>
                      <span
                        className="rounded-full px-3 py-1 text-[0.65rem] tracking-[0.14em]"
                        style={{
                          background:
                            result.status === "available"
                              ? "color-mix(in oklab, var(--palm) 18%, transparent)"
                              : result.status === "limited"
                                ? "color-mix(in oklab, var(--sunset) 22%, transparent)"
                                : "color-mix(in oklab, var(--deep) 10%, transparent)",
                        }}
                      >
                        {result.status.toUpperCase()}
                      </span>
                    </div>
                    <p className="mt-2 text-xs text-muted-foreground">{result.note}</p>
                    <p className="mt-3 text-sm text-muted-foreground">
                      Sleeps {result.room.capacity} · {result.room.beds} ·{" "}
                      {result.room.sizeSqm} m²
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {result.room.amenities.slice(0, 4).map((a) => (
                        <li
                          key={a}
                          className="rounded-full border border-border px-2.5 py-0.5 text-[0.65rem] text-muted-foreground"
                        >
                          {a}
                        </li>
                      ))}
                    </ul>
                    <Link
                      to="/rooms/$slug"
                      params={{ slug: result.room.slug }}
                      className="mt-4 inline-flex text-[0.68rem] tracking-[0.2em] text-accent underline-offset-8 hover:underline"
                    >
                      VIEW ROOM
                    </Link>
                  </div>
                  <div className="flex flex-col items-start gap-3 sm:items-end">
                    <p className="font-display text-2xl">
                      {formatPrice(result.nightlyRate, result.room.currency)}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      per night · {nights || 1} × = {formatPrice(result.nightlyRate * (nights || 1))}
                    </p>
                    <button
                      type="button"
                      disabled={disabled}
                      onClick={() => {
                        setSelected(result.room.slug);
                        setConfirmed(false);
                      }}
                      className={cn(
                        "rounded-full px-6 py-3 text-[0.7rem] tracking-[0.2em] transition-colors",
                        isSelected
                          ? "bg-accent text-accent-foreground"
                          : "border border-foreground/25 hover:bg-foreground/5",
                        disabled && "cursor-not-allowed",
                      )}
                    >
                      {isSelected ? "SELECTED" : "SELECT ROOM"}
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {/* step 3 — reservation */}
      <section className="bg-sand py-16 sm:py-24">
        <div className="mx-auto max-w-[78rem] px-4 sm:px-8">
          <h2 className="font-display text-3xl leading-tight sm:text-4xl">Your reservation</h2>
          {!chosen ? (
            <p className="mt-6 text-sm text-muted-foreground">
              Select a room above to continue.
            </p>
          ) : (
            <div className="mt-8 grid gap-8 border border-border bg-card p-6 sm:p-10 lg:grid-cols-[1fr_auto]">
              <dl className="grid gap-4 sm:grid-cols-2">
                {[
                  ["Room", chosen.room.name],
                  ["Dates", `${checkIn} → ${checkOut}`],
                  ["Nights", String(nights || 1)],
                  ["Guests", String(guests)],
                  ["Nightly rate", formatPrice(chosen.nightlyRate)],
                  ["Estimated total", formatPrice(chosen.nightlyRate * (nights || 1))],
                ].map(([k, v]) => (
                  <div key={k} className="border-b border-border pb-3">
                    <dt className="eyebrow">{k}</dt>
                    <dd className="mt-1 font-display text-xl">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="flex flex-col justify-end gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setConfirmed(true);
                    toast.success("Reservation request noted (demo)", {
                      description:
                        "This prototype does not send anything yet — the booking backend will handle it.",
                    });
                  }}
                  className="rounded-full bg-accent px-8 py-4 text-[0.72rem] tracking-[0.2em] text-accent-foreground"
                >
                  CONTINUE TO RESERVATION
                </button>
                <Link
                  to="/contact"
                  className="text-center text-[0.7rem] tracking-[0.2em] text-muted-foreground underline-offset-8 hover:underline"
                >
                  OR CONTACT THE HOUSE
                </Link>
              </div>
            </div>
          )}

          {confirmed && chosen && (
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground">
              Noted for the prototype. Once the booking backend is connected, this step
              will create a real reservation and send a confirmation.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
