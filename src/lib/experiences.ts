import beach from "@/assets/exp-beach.jpg";
import marine from "@/assets/exp-marine.jpg";
import oldTown from "@/assets/exp-oldtown.jpg";
import market from "@/assets/exp-market.jpg";
import sunset from "@/assets/coast-sunset.jpg";
import food from "@/assets/food-3.jpg";

export type Experience = {
  id: string;
  label: string;
  title: string;
  text: string;
  image: string;
  /** Honest description of the photograph itself. */
  imageNote: string;
};

export const experiences: Experience[] = [
  {
    id: "beach",
    label: "Beach",
    title: "The shoreline",
    text: "Long stretches of sand, warm shallow water and the kind of afternoon that disappears without asking permission.",
    image: beach,
    imageNote: "Illustrative tropical beach photograph",
  },
  {
    id: "ocean",
    label: "Ocean",
    title: "The Indian Ocean",
    text: "Reef-sheltered water, calm for most of the day. Swim, float, or watch the tide redraw the beach.",
    image: marine,
    imageNote: "Illustrative reef and snorkelling photograph",
  },
  {
    id: "old-town",
    label: "Old Town",
    title: "Coastal streets",
    text: "Carved doors, coral-stone walls and narrow lanes — Mombasa's older quarters reward slow walking.",
    image: oldTown,
    imageNote: "Illustrative coastal old-town photograph",
  },
  {
    id: "cuisine",
    label: "Local cuisine",
    title: "Coastal cooking",
    text: "Coconut, tamarind, lime and fresh fish. The Swahili coast has one of the most generous kitchens in the region.",
    image: food,
    imageNote: "Illustrative coastal seafood photograph",
  },
  {
    id: "culture",
    label: "Coastal culture",
    title: "Markets and makers",
    text: "Spice stalls, woven baskets, fruit piled in the shade. The best souvenirs are the ones you eat on the way home.",
    image: market,
    imageNote: "Illustrative coastal market photograph",
  },
  {
    id: "sunsets",
    label: "Sunsets",
    title: "Evenings on the water",
    text: "Dhow sails against an orange sky. Sunset here is a daily event, not a special occasion.",
    image: sunset,
    imageNote: "Illustrative Indian Ocean sunset photograph",
  },
];
