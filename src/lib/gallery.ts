export type GalleryItem = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  /** Tailwind classes controlling the tile's footprint in the grid */
  span: string;
};

export const galleryItems: GalleryItem[] = [
  {
    src: "/images/dish-tartare.jpg",
    width: 1600,
    height: 1605,
    alt: "Beef tartare with smoked egg yolk and herbs on a dark plate, plated with fine precision",
    caption: "Beef tartare, smoked egg yolk",
    span: "col-span-2 row-span-2",
  },
  {
    src: "/images/interior-bright.jpg",
    width: 1600,
    height: 1068,
    alt: "The bright dining room at Maison Solène — linen-laid tables, tall windows and sheer curtains",
    caption: "The dining room before service",
    span: "col-span-2 row-span-1",
  },
  {
    src: "/images/drink-cocktail.jpg",
    width: 1600,
    height: 1067,
    alt: "An amber Solène Negroni with a charred orange slice and sprig of rosemary",
    caption: "The Solène Negroni",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/plate-flatlay.jpg",
    width: 1600,
    height: 1067,
    alt: "An overhead flat-lay of shared plates — sliced steak, croquettes, salads and sauces",
    caption: "A table for four, Friday service",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/about-craft.jpg",
    width: 1600,
    height: 2400,
    alt: "A chef's hands finely chopping herbs with a knife on a pale board with mushrooms and chilli",
    caption: "Precision at the pass",
    span: "col-span-1 row-span-2",
  },
  {
    src: "/images/dish-salmon.jpg",
    width: 1600,
    height: 2400,
    alt: "Miso-glazed salmon topped with a fresh herb and salsa garnish on a white plate",
    caption: "Miso-glazed salmon",
    span: "col-span-1 row-span-2",
  },
  {
    src: "/images/drink-wine.jpg",
    width: 1600,
    height: 1067,
    alt: "Friends raising glasses of red wine over a long table in the evening",
    caption: "A toast to the cellar",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/interior-terrace.jpg",
    width: 1600,
    height: 1200,
    alt: "The outdoor terrace at sunset with white-clothed tables and views over the water",
    caption: "The terrace, open summer evenings",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/dish-cheesecake.jpg",
    width: 1600,
    height: 1067,
    alt: "A slice of burnt Basque cheesecake topped with dark roasted berries",
    caption: "Burnt Basque cheesecake",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/interior-room.jpg",
    width: 1600,
    height: 1200,
    alt: "The main dining room at Maison Solène with timber beams, warm lamps and laid tables",
    caption: "The room, five o'clock light",
    span: "col-span-1 row-span-1",
  },
];
