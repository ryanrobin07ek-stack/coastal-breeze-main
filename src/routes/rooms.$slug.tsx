import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getRoom, rooms, formatPrice, type Room } from "@/lib/rooms";
import { ImageChoreography } from "@/components/ImageChoreography";
import { Botanical } from "@/components/Botanical";

export const Route = createFileRoute("/rooms/$slug")({
  loader: ({ params }) => {
    const room = getRoom(params.slug);
    if (!room) throw notFound();
    return { room };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Room unavailable — Don Lonur" }, { name: "robots", content: "noindex" }],
      };
    }
    const { room } = loaderData;
    return {
      meta: [
        { title: `${room.name} — Don Lonur, Bamburi Mombasa` },
        { name: "description", content: `${room.name}: ${room.tagline}. Sleeps ${room.capacity}, ${room.beds}, ${room.sizeSqm} m² at Don Lonur in Bamburi, Mombasa.` },
        { property: "og:title", content: `${room.name} — Don Lonur` },
        { property: "og:description", content: `${room.tagline}. ${room.beachProximity}.` },
      ],
    };
  },
  notFoundComponent: RoomNotFound,
  component: RoomDetail,
});

function RoomNotFound() {
  return (
    <div className="mx-auto max-w-[78rem] px-4 py-32 sm:px-8">
      <h1 className="font-display text-5xl">That room isn't here</h1>
      <Link
        to="/rooms"
        className="mt-8 inline-flex rounded-full bg-accent px-6 py-3 text-[0.7rem] tracking-[0.2em] text-accent-foreground"
      >
        SEE ALL ROOMS
      </Link>
    </div>
  );
}

function RoomDetail() {
  const { room } = Route.useLoaderData() as { room: Room };
  const others = rooms.filter((r) => r.slug !== room.slug).slice(0, 2);

  return (
    <>
      {/* opening photograph */}
      <figure className="relative">
        <img
          src={room.images[0]!.src}
          alt={room.images[0]!.alt}
          width={room.images[0]!.width}
          height={room.images[0]!.height}
          className="h-[72vh] min-h-[24rem] w-full object-cover"
        />
        <Botanical variant="palm" flip className="bottom-0 right-0 h-56 w-36 opacity-60 sm:h-80 sm:w-52" />
      </figure>

      {/* name */}
      <header className="mx-auto max-w-[78rem] px-4 pb-4 pt-16 sm:px-8 sm:pt-24">
        <p className="eyebrow">{room.beachProximity}</p>
        <h1 className="mt-5 font-display text-[12vw] leading-[0.94] sm:text-[5.5rem]">
          {room.name}
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
          {room.tagline}
        </p>
      </header>

      {/* price + capacity */}
      <section className="mx-auto grid max-w-[78rem] gap-6 px-4 py-12 sm:grid-cols-3 sm:px-8">
        <div>
          <p className="eyebrow">Price</p>
          <p className="mt-2 font-display text-3xl">
            {formatPrice(room.pricePerNight, room.currency)}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">per night · demo rate</p>
        </div>
        <div>
          <p className="eyebrow">Capacity</p>
          <p className="mt-2 font-display text-3xl">{room.capacity} guests</p>
          <p className="mt-1 text-xs text-muted-foreground">{room.beds}</p>
        </div>
        <div>
          <p className="eyebrow">Size</p>
          <p className="mt-2 font-display text-3xl">{room.sizeSqm} m²</p>
          <p className="mt-1 text-xs text-muted-foreground">{room.outdoor}</p>
        </div>
      </section>

      {/* details */}
      <section className="mx-auto max-w-[78rem] px-4 pb-16 sm:px-8">
        <div className="grid gap-10 border-t border-border pt-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <h2 className="font-display text-3xl leading-tight sm:text-4xl">Room details</h2>
            {room.description.map((p) => (
              <p key={p} className="mt-5 text-sm leading-relaxed text-muted-foreground">
                {p}
              </p>
            ))}
          </div>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-5 text-sm">
            {[
              ["Bathroom", room.bathroom],
              ["Outdoor", room.outdoor],
              ["Breakfast", room.breakfast],
              ["Beach", room.beachProximity],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="eyebrow">{k}</dt>
                <dd className="mt-1 leading-snug">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* amenities */}
      <section className="bg-sand py-16 sm:py-24">
        <div className="mx-auto max-w-[78rem] px-4 sm:px-8">
          <h2 className="font-display text-3xl leading-tight sm:text-4xl">Amenities</h2>
          <ul className="mt-8 grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2 lg:grid-cols-3">
            {room.amenities.map((a) => (
              <li key={a} className="border-b border-border pb-3">
                {a}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* choreographed photography */}
      <section className="py-16 sm:py-24">
        <ImageChoreography
          primary={room.images[0]!}
          secondary={room.images[1]!}
          caption={`${room.name} — interior and outdoor space.`}
        />
      </section>

      {/* availability + booking */}
      <section className="mx-auto max-w-[78rem] px-4 pb-24 sm:px-8 sm:pb-32">
        <div className="border border-border bg-card p-6 sm:p-12">
          <p className="eyebrow">Availability</p>
          <h2 className="mt-4 max-w-2xl font-display text-3xl leading-tight sm:text-5xl">
            Check your dates for the {room.name}.
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground">
            Live availability will come from the booking system. For now the reservation
            flow uses clearly-labelled demo data so you can see how it behaves.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/book"
              search={{ room: room.slug }}
              className="rounded-full bg-accent px-7 py-3.5 text-[0.72rem] tracking-[0.2em] text-accent-foreground"
            >
              BOOK THIS ROOM
            </Link>
            <Link
              to="/rooms"
              className="rounded-full border border-foreground/25 px-7 py-3.5 text-[0.72rem] tracking-[0.2em]"
            >
              ALL ROOMS
            </Link>
          </div>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2">
          {others.map((other) => (
            <Link
              key={other.slug}
              to="/rooms/$slug"
              params={{ slug: other.slug }}
              className="group block"
            >
              <img
                src={other.images[0]!.src}
                alt={other.images[0]!.alt}
                loading="lazy"
                width={other.images[0]!.width}
                height={other.images[0]!.height}
                className="h-56 w-full object-cover transition-transform duration-700 group-hover:scale-[1.02] sm:h-72"
              />
              <p className="mt-4 font-display text-2xl">{other.name}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                {other.beds} · sleeps {other.capacity}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
