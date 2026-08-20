import food1 from "@/assets/food-1.jpg";
import food2 from "@/assets/food-2.jpg";
import food3 from "@/assets/food-3.jpg";
import food4 from "@/assets/food-4.jpg";
import food5 from "@/assets/food-5.jpg";
import food6 from "@/assets/food-6.jpg";
import { DragRail } from "./DragRail";

/** Placeholder food imagery — not a published Don Lonur menu. */
const plates = [
  { src: food1, alt: "Grilled whole fish with lime and rice on a rustic plate", note: "Grilled fish · placeholder" },
  { src: food2, alt: "Platter of tropical fruit including mango, papaya and pineapple", note: "Tropical fruit · placeholder" },
  { src: food3, alt: "Coconut seafood curry in a clay bowl with flatbread", note: "Coconut curry · placeholder" },
  { src: food4, alt: "Three glasses of fresh tropical juice in palm shade", note: "Fresh juices · placeholder" },
  { src: food5, alt: "Breakfast on a terrace with fruit, eggs and coffee", note: "Breakfast · placeholder" },
  { src: food6, alt: "Cup of spiced coffee beside coconut sweets on a woven mat", note: "Spiced coffee · placeholder" },
];

export function FoodRail() {
  return (
    <DragRail label="Coastal food gallery — drag or use arrow keys" className="px-4 pb-2 sm:px-8">
      {plates.map((plate, i) => (
        <figure
          key={plate.src}
          className="shrink-0"
          style={{ width: i % 3 === 0 ? "clamp(16rem, 62vw, 30rem)" : "clamp(13rem, 48vw, 22rem)" }}
        >
          <img
            src={plate.src}
            alt={plate.alt}
            loading="lazy"
            width={1100}
            height={1100}
            className="h-[42vh] w-full object-cover sm:h-[26rem]"
            draggable={false}
          />
          <figcaption className="mt-3 text-[0.7rem] tracking-[0.14em] text-muted-foreground">
            {plate.note.toUpperCase()}
          </figcaption>
        </figure>
      ))}
    </DragRail>
  );
}
