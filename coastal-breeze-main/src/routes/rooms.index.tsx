import { createFileRoute, Link } from "@tanstack/react-router";
import { rooms, formatPrice } from "@/lib/rooms";
import { Botanical } from "@/components/Botanical";

export const Route = createFileRoute("/rooms/")({
  head: () => ({
    meta: [
      { title: "Rooms — Don Lonur, Bamburi Mombasa" },
      {
        name: "description",
        content:
          "Four coastal rooms at Don Lonur in Bamburi, Mombasa: capacity, beds, size, amenities and demo nightly rates.",
      },
      { property: "og:title", content: "Rooms — Don Lonur, Bamburi Mombasa" },
      {
        property: "og:description",
        content: "Coastal rooms a short walk from the Indian Ocean in Bamburi, Mombasa.",
      },
    ],
  }),
  component: RoomsIndex,
});

function RoomsIndex() {
  return (
    <>
      <header className="relative overflow-hidden px-4 pb-16 pt-20 sm:px-8 sm:pb-24 sm:pt-28">
        <Botanical variant="frond" className="right-[-8%] top-2 h-40 w-72 opacity-70 sm:h-56 sm:w-[26rem]" />
        <div className="mx-auto max-w-[78rem]">
          <p className="eyebrow">Stay</p>
          <h1 className="mt-6 max-w-3xl font-display text-[13vw] leading-[0.92] sm:text-[6rem]">
            THE ROOMS
          </h1>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground">
            Four rooms, each with its own light. Rates below are demonstration values
            while the booking system is connected.
          </p>
        </div>
      </header>

      {rooms.map((room, i) => (
        <section
          key={room.slug}
          className={i % 2 ? "bg-sand" : "bg-background"}
          aria-labelledby={`room-${room.slug}`}
        >
          <div className="mx-auto grid max-w-[100rem] gap-8 px-4 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
            <figure className={i % 2 ? "lg:order-2" : ""}>
              <img
                src={room.images[0]!.src}
                alt={room.images[0]!.alt}
                loading="lazy"
                width={room.images[0]!.width}
                height={room.images[0]!.height}
                className="h-[54vh] w-full object-cover sm:h-[38rem]"
              />
              <img
                src={room.images[1]!.src}
                alt={room.images[1]!.alt}
                loading="lazy"
                width={room.images[1]!.width}
                height={room.images[1]!.height}
                className={`mt-4 h-40 w-2/3 object-cover sm:h-56 ${i % 2 ? "ml-auto" : ""}`}
              />
            </figure>

            <div>
              <p className="eyebrow">{room.beachProximity}</p>
              <h2
                id={`room-${room.slug}`}
                className="mt-4 font-display text-4xl leading-[1.02] sm:text-6xl"
              >
                {room.name}
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
                {room.tagline}
              </p>

              <p className="mt-8 font-display text-3xl">
                {formatPrice(room.pricePerNight, room.currency)}
                <span className="ml-2 text-xs tracking-[0.15em] text-muted-foreground">
                  / NIGHT · DEMO RATE
                </span>
              </p>

              <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-border pt-6 text-sm">
                {[
                  ["Sleeps", `${room.capacity} guests`],
                  ["Beds", room.beds],
                  ["Size", `${room.sizeSqm} m²`],
                  ["Bathroom", room.bathroom],
                  ["Outdoor", room.outdoor],
                  ["Breakfast", room.breakfast],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="eyebrow">{k}</dt>
                    <dd className="mt-1 leading-snug">{v}</dd>
                  </div>
                ))}
              </dl>

              <ul className="mt-6 flex flex-wrap gap-2">
                {room.amenities.map((a) => (
                  <li
                    key={a}
                    className="rounded-full border border-border px-3 py-1 text-[0.7rem] text-muted-foreground"
                  >
                    {a}
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-xs text-muted-foreground">
                Availability: shown at checkout using demo data.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/rooms/$slug"
                  params={{ slug: room.slug }}
                  className="rounded-full border border-foreground/25 px-6 py-3 text-[0.7rem] tracking-[0.2em] transition-colors hover:bg-foreground/5"
                >
                  VIEW ROOM
                </Link>
                <Link
                  to="/book"
                  search={{ room: room.slug }}
                  className="rounded-full bg-accent px-6 py-3 text-[0.7rem] tracking-[0.2em] text-accent-foreground"
                >
                  BOOK THIS ROOM
                </Link>
              </div>
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
