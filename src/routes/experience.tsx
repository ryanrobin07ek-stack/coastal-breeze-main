import { createFileRoute } from "@tanstack/react-router";
import { ExperienceSelector } from "@/components/ExperienceSelector";
import { FoodRail } from "@/components/FoodRail";
import { Botanical } from "@/components/Botanical";
import coast from "@/assets/coast-1.jpg";

export const Route = createFileRoute("/experience")({
  head: () => ({
    meta: [
      { title: "The Coast — Experiences Around Don Lonur, Mombasa" },
      {
        name: "description",
        content:
          "Beach, ocean, old town streets, coastal cooking, markets and sunsets — what guests can explore around Don Lonur in Bamburi, Mombasa.",
      },
      { property: "og:title", content: "The Coast — Experiences Around Don Lonur" },
      {
        property: "og:description",
        content: "Beach, reef, old town, markets, cooking and sunsets on Kenya's coast.",
      },
    ],
  }),
  component: ExperiencePage,
});

function ExperiencePage() {
  return (
    <>
      <header className="relative overflow-hidden px-4 pb-12 pt-20 sm:px-8 sm:pt-28">
        <Botanical variant="bougainvillea" flip className="right-2 top-4 hidden h-64 w-44 opacity-70 lg:block" />
        <div className="mx-auto max-w-[78rem]">
          <p className="eyebrow">Experience</p>
          <h1 className="mt-5 font-display text-[12vw] leading-[0.94] sm:text-[5.5rem]">
            THE COAST
          </h1>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground">
            Pick a subject to see it. Nothing moves on unless you move it.
          </p>
        </div>
      </header>

      <section className="mx-auto max-w-[78rem] px-4 py-12 sm:px-8 sm:py-16">
        <ExperienceSelector />
      </section>

      <figure>
        <img
          src={coast}
          alt="Palms along bright white sand beside turquoise ocean water"
          loading="lazy"
          width={1800}
          height={1200}
          className="h-[50vh] w-full object-cover sm:h-[66vh]"
        />
        <figcaption className="mx-auto mt-3 max-w-[78rem] px-4 text-xs text-muted-foreground sm:px-8">
          Illustrative tropical coastline photograph.
        </figcaption>
      </figure>

      <section className="bg-deep py-24 text-[oklch(0.97_0.012_88)] sm:py-32">
        <div className="mx-auto max-w-[78rem] px-4 sm:px-8">
          <h2 className="font-display text-4xl leading-none sm:text-[4rem]">TASTE THE COAST</h2>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-[oklch(0.97_0.012_88_/_0.75)]">
            Placeholder imagery of Swahili-coast style cooking. Drag sideways to browse.
          </p>
        </div>
        <div className="mt-12">
          <FoodRail />
        </div>
      </section>
    </>
  );
}
