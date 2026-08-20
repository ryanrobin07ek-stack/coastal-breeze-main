import { createFileRoute, Link } from "@tanstack/react-router";
import { Botanical } from "@/components/Botanical";
import coast from "@/assets/coast-1.jpg";
import oldTown from "@/assets/exp-oldtown.jpg";

export const Route = createFileRoute("/location")({
  head: () => ({
    meta: [
      { title: "Location — Bamburi, Mombasa, Kenya | Don Lonur" },
      {
        name: "description",
        content:
          "Don Lonur is in Bamburi on Mombasa's north coast, Kenya. Beach proximity, nearby attractions, transport and airport information.",
      },
      { property: "og:title", content: "Location — Bamburi, Mombasa, Kenya" },
      {
        property: "og:description",
        content: "Where Don Lonur sits on Mombasa's north coast, and how to reach it.",
      },
    ],
  }),
  component: LocationPage,
});

function LocationPage() {
  return (
    <>
      <header className="relative overflow-hidden px-4 pb-12 pt-20 sm:px-8 sm:pt-28">
        <Botanical variant="palm" className="right-[2%] top-0 hidden h-72 w-48 opacity-60 lg:block" />
        <div className="mx-auto max-w-[78rem]">
          <p className="eyebrow">Location</p>
          <h1 className="mt-5 font-display text-[12vw] leading-[0.94] sm:text-[5.5rem]">
            BAMBURI
          </h1>
          <p className="mt-4 text-sm tracking-[0.28em] text-muted-foreground">
            MOMBASA · KENYA
          </p>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground">
            Bamburi sits on Mombasa's north coast, along one of Kenya's long sandy
            shorelines on the Indian Ocean. The exact street address and verified walking
            times will be added once confirmed by the property.
          </p>
        </div>
      </header>

      <section className="mx-auto max-w-[78rem] px-4 pb-16 sm:px-8">
        <div className="overflow-hidden border border-border">
          <iframe
            title="Map showing Bamburi, Mombasa, Kenya"
            src="https://www.openstreetmap.org/export/embed.html?bbox=39.68%2C-4.05%2C39.76%2C-3.98&layer=mapnik"
            className="h-[52vh] w-full border-0 sm:h-[30rem]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Map data © OpenStreetMap contributors. The map shows the Bamburi area, not a
          pinned property address.
        </p>
      </section>

      <section className="bg-sand py-20 sm:py-28">
        <div className="mx-auto grid max-w-[78rem] gap-10 px-4 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
          {[
            {
              h: "Beach proximity",
              p: "A short walk to the shoreline through the palms. Exact distance to be confirmed by the property.",
            },
            {
              h: "Nearby",
              p: "Bamburi's beach strip, Mombasa's Old Town and Fort Jesus, Haller Park, and the north-coast markets.",
            },
            {
              h: "Transport",
              p: "Taxis and ride-hailing operate across Mombasa. Matatus run along the Malindi road. Car hire is available in the city.",
            },
            {
              h: "Airport",
              p: "Moi International Airport (MBA) serves Mombasa and is on the far side of the city from Bamburi — typically 40–60 minutes by road depending on traffic.",
            },
          ].map((item) => (
            <div key={item.h}>
              <h2 className="font-display text-2xl">{item.h}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.p}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-0 sm:grid-cols-2">
        <figure>
          <img
            src={coast}
            alt="Palms along a bright white sand beach beside turquoise water"
            loading="lazy"
            width={1800}
            height={1200}
            className="h-[42vh] w-full object-cover sm:h-[34rem]"
          />
          <figcaption className="px-4 py-3 text-xs text-muted-foreground sm:px-8">
            Illustrative tropical coastline photograph.
          </figcaption>
        </figure>
        <figure>
          <img
            src={oldTown}
            alt="Narrow coastal old-town street with carved wooden doors"
            loading="lazy"
            width={1200}
            height={1100}
            className="h-[42vh] w-full object-cover sm:h-[34rem]"
          />
          <figcaption className="px-4 py-3 text-xs text-muted-foreground sm:px-8">
            Illustrative coastal old-town photograph.
          </figcaption>
        </figure>
      </section>

      <section className="mx-auto max-w-[78rem] px-4 py-24 sm:px-8 sm:py-32">
        <h2 className="max-w-2xl font-display text-3xl leading-tight sm:text-5xl">
          Getting here is the last difficult thing you'll do.
        </h2>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            to="/book"
            className="rounded-full bg-accent px-8 py-4 text-[0.72rem] tracking-[0.2em] text-accent-foreground"
          >
            BOOK A ROOM
          </Link>
          <Link
            to="/contact"
            className="rounded-full border border-foreground/25 px-8 py-4 text-[0.72rem] tracking-[0.2em]"
          >
            ASK FOR DIRECTIONS
          </Link>
        </div>
      </section>
    </>
  );
}
