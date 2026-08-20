import { createFileRoute, Link } from "@tanstack/react-router";
import { Botanical } from "@/components/Botanical";
import { ImageChoreography } from "@/components/ImageChoreography";
import garden from "@/assets/stay-garden.jpg";
import hero from "@/assets/hero-coast.jpg";
import botanical from "@/assets/botanical.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Don Lonur — A Coastal House in Bamburi" },
      {
        name: "description",
        content:
          "About Don Lonur, a small coastal stay in Bamburi, Mombasa. Placeholder story content pending details from the property.",
      },
      { property: "og:title", content: "About Don Lonur" },
      {
        property: "og:description",
        content: "A small coastal house in Bamburi, Mombasa — the idea behind the stay.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <header className="relative overflow-hidden px-4 pb-12 pt-20 sm:px-8 sm:pt-28">
        <Botanical variant="bougainvillea" className="right-4 top-2 hidden h-72 w-48 opacity-70 lg:block" />
        <div className="mx-auto max-w-[78rem]">
          <p className="eyebrow">About</p>
          <h1 className="mt-5 font-display text-[12vw] leading-[0.94] sm:text-[5.5rem]">
            DON LONUR
          </h1>
          <p className="mt-8 max-w-2xl font-display text-2xl leading-snug sm:text-3xl">
            A small house on Kenya's coast, arranged around shade, breeze and the walk to
            the water.
          </p>
        </div>
      </header>

      <section className="mx-auto max-w-[78rem] px-4 pb-16 sm:px-8">
        <div className="grid gap-10 border-t border-border pt-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              <strong className="font-normal text-foreground">Placeholder story.</strong>{" "}
              The text in this section is written to hold the layout until Don Lonur
              supplies its own story. Nothing here should be read as fact about the
              property, its owners or its history.
            </p>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              What we can say honestly: this is a coastal BnB in Bamburi, on the north side
              of Mombasa, with a handful of rooms, a garden, and the Indian Ocean a short
              walk away.
            </p>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              No awards, certifications, guest counts or founding dates are shown anywhere
              on this site, because none have been provided.
            </p>
          </div>
          <ul className="divide-y divide-border border-y border-border">
            {[
              ["What this is", "A small hosted coastal stay, not a resort."],
              ["Where", "Bamburi, Mombasa, Kenya."],
              ["What's needed", "Property story, verified distances, real rates and room inventory."],
            ].map(([h, p]) => (
              <li key={h} className="py-5">
                <p className="font-display text-xl">{h}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-8">
        <ImageChoreography
          primary={{ src: garden, alt: "Courtyard garden with palms and a pool beside white arches", width: 1500, height: 1000 }}
          secondary={{ src: hero, alt: "Coastal building with arches beside palms and turquoise water", width: 1920, height: 1200 }}
          caption="Illustrative coastal architecture and garden photography."
        />
      </section>

      <section className="relative overflow-hidden bg-sand py-24 sm:py-32">
        <Botanical variant="frond" flip className="left-[-6%] top-[-4%] h-40 w-72 opacity-60 sm:h-56 sm:w-[26rem]" />
        <div className="mx-auto grid max-w-[78rem] gap-12 px-4 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="font-display text-3xl leading-tight sm:text-5xl">
              The idea is simple: arrive, slow down, go to the water.
            </h2>
            <Link
              to="/book"
              className="mt-10 inline-flex rounded-full bg-accent px-8 py-4 text-[0.72rem] tracking-[0.2em] text-accent-foreground"
            >
              BOOK A ROOM
            </Link>
          </div>
          <img
            src={botanical}
            alt="Magenta bougainvillea against a whitewashed coastal wall"
            loading="lazy"
            width={1200}
            height={1100}
            className="h-64 w-full object-cover sm:h-80"
          />
        </div>
      </section>
    </>
  );
}
