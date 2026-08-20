import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { DragRail } from "@/components/DragRail";
import { Lightbox, type LightboxImage } from "@/components/Lightbox";
import { Botanical } from "@/components/Botanical";
import hero from "@/assets/hero-coast.jpg";
import coast from "@/assets/coast-1.jpg";
import sunset from "@/assets/coast-sunset.jpg";
import garden from "@/assets/stay-garden.jpg";
import botanical from "@/assets/botanical.jpg";
import room1a from "@/assets/room-1a.jpg";
import room1b from "@/assets/room-1b.jpg";
import room2a from "@/assets/room-2a.jpg";
import room2b from "@/assets/room-2b.jpg";
import room3b from "@/assets/room-3b.jpg";
import room4a from "@/assets/room-4a.jpg";
import room4b from "@/assets/room-4b.jpg";
import food1 from "@/assets/food-1.jpg";
import food2 from "@/assets/food-2.jpg";
import market from "@/assets/exp-market.jpg";
import oldTown from "@/assets/exp-oldtown.jpg";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Don Lonur, Bamburi Mombasa" },
      {
        name: "description",
        content:
          "Rooms, garden, coastline and coastal food at Don Lonur in Bamburi, Mombasa — drag or tap to explore the gallery.",
      },
      { property: "og:title", content: "Gallery — Don Lonur" },
      {
        property: "og:description",
        content: "A draggable coastal gallery of rooms, garden, shoreline and food.",
      },
    ],
  }),
  component: GalleryPage,
});

const images: (LightboxImage & { scale: "sm" | "md" | "lg"; offset?: boolean })[] = [
  { src: hero, alt: "Whitewashed coastal building with arches beside palms and turquoise water", scale: "lg" },
  { src: room1a, alt: "Bedroom with white linen and a carved wooden headboard", scale: "md" },
  { src: coast, alt: "Palms leaning over white sand and turquoise ocean", scale: "lg", offset: true },
  { src: room1b, alt: "Balcony with rattan chairs facing palms and the sea", scale: "sm" },
  { src: garden, alt: "Courtyard garden with palms and swimming pool", scale: "md" },
  { src: room2a, alt: "Suite with canopy bed and high pitched ceiling", scale: "md", offset: true },
  { src: botanical, alt: "Magenta bougainvillea against a whitewashed wall", scale: "sm" },
  { src: room4b, alt: "Rooftop terrace with daybed above the sea", scale: "lg" },
  { src: food1, alt: "Grilled whole fish with lime and rice", scale: "sm", offset: true },
  { src: room2b, alt: "Bright bathroom with freestanding tub and garden window", scale: "md" },
  { src: sunset, alt: "Sunset over the Indian Ocean with a dhow silhouette", scale: "lg" },
  { src: room3b, alt: "Open doors onto a courtyard garden with bougainvillea", scale: "sm" },
  { src: market, alt: "Coastal market stall with tropical fruit and baskets", scale: "md", offset: true },
  { src: room4a, alt: "Studio room with tall windows facing the ocean", scale: "md" },
  { src: oldTown, alt: "Narrow coastal old-town street with carved wooden doors", scale: "sm" },
  { src: food2, alt: "Platter of tropical fruit", scale: "md", offset: true },
];

const widths = { sm: "clamp(11rem, 40vw, 18rem)", md: "clamp(15rem, 58vw, 26rem)", lg: "clamp(19rem, 78vw, 38rem)" };
const heights = { sm: "h-[30vh] sm:h-[20rem]", md: "h-[44vh] sm:h-[28rem]", lg: "h-[58vh] sm:h-[36rem]" };

function GalleryPage() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <header className="relative overflow-hidden px-4 pb-10 pt-20 sm:px-8 sm:pt-28">
        <Botanical variant="frond" className="right-[-8%] top-2 h-40 w-72 opacity-70 sm:h-56 sm:w-[26rem]" />
        <div className="mx-auto max-w-[78rem]">
          <p className="eyebrow">Gallery</p>
          <h1 className="mt-5 font-display text-[12vw] leading-[0.94] sm:text-[5.5rem]">
            LOOK AROUND
          </h1>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground">
            Drag sideways, swipe, or use the arrow keys. Select an image to open it full
            screen.
          </p>
        </div>
      </header>

      <section className="py-10">
        <DragRail
          label="Gallery — drag or use arrow keys"
          className="items-center px-4 pb-6 sm:px-8"
        >
          {images.map((img, i) => (
            <button
              key={img.src + i}
              type="button"
              onClick={() => setOpen(i)}
              className="group relative shrink-0 overflow-hidden focus-visible:outline-2"
              style={{
                width: widths[img.scale],
                marginTop: img.offset ? "clamp(1rem, 6vw, 5rem)" : undefined,
              }}
              aria-label={`Open image: ${img.alt}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                draggable={false}
                className={`w-full object-cover transition-transform duration-[900ms] group-hover:scale-[1.04] ${heights[img.scale]}`}
              />
            </button>
          ))}
        </DragRail>
        <p className="mx-auto max-w-[78rem] px-4 text-xs text-muted-foreground sm:px-8">
          Illustrative coastal photography and interiors.
        </p>
      </section>

      <section className="mx-auto max-w-[78rem] px-4 pb-24 sm:px-8 sm:pb-32">
        <h2 className="font-display text-3xl leading-tight sm:text-4xl">Everything, in a grid</h2>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {images.map((img, i) => (
            <button
              key={`grid-${img.src}-${i}`}
              type="button"
              onClick={() => setOpen(i)}
              className="overflow-hidden"
              aria-label={`Open image: ${img.alt}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="h-32 w-full object-cover transition-transform duration-700 hover:scale-105 sm:h-44"
              />
            </button>
          ))}
        </div>
      </section>

      <Lightbox
        images={images}
        index={open}
        onClose={() => setOpen(null)}
        onIndexChange={setOpen}
      />
    </>
  );
}
