export type Dish = {
  name: string;
  description: string;
  price: string;
  signature?: boolean;
  tag?: string;
};

export type MenuCategory = {
  id: string;
  label: string;
  tagline: string;
  featured: {
    image: string;
    width: number;
    height: number;
    alt: string;
    dish: string;
    note: string;
  };
  dishes: Dish[];
};

export const menuCategories: MenuCategory[] = [
  {
    id: "starters",
    label: "Starters",
    tagline: "Small plates to open the evening — made to be shared, or kept entirely to yourself.",
    featured: {
      image: "/images/dish-tartare.jpg",
      width: 1600,
      height: 1605,
      alt: "Beef tartare crowned with a smoked egg yolk and delicate herbs on a dark ceramic plate",
      dish: "Beef tartare, smoked egg yolk",
      note: "Hand-cut Dedham Vale beef, cured in smoked oil, finished at the table with a warm rye crisp.",
    },
    dishes: [
      {
        name: "Beef tartare, smoked egg yolk, rye crisp",
        description: "Hand-cut Dedham Vale beef, smoked oil, cornichon, shallot, chives.",
        price: "£17",
        signature: true,
      },
      {
        name: "Hand-dived scallops, brown butter, sea herbs",
        description: "Day-boat scallops seared over embers, samphire, pickled apple, lemon.",
        price: "£21",
      },
      {
        name: "Burrata, blood orange, chilli & basil oil",
        description: "Creamy Puglian burrata, candied chilli, toasted fennel seed, grilled sourdough.",
        price: "£15",
      },
      {
        name: "Roasted celeriac velouté, hazelnut, truffle",
        description: "Slow-roasted celeriac, brown butter, toasted hazelnuts, autumn truffle.",
        price: "£13",
      },
      {
        name: "Heritage tomato & stracciatella, sourdough crumb",
        description: "Sun-warmed tomatoes, torn stracciatella, basil, sherry vinegar, grilled bread.",
        price: "£14",
        tag: "Warm weather",
      },
    ],
  },
  {
    id: "mains",
    label: "Mains",
    tagline: "Everything passes over the oak fire or through the charcoal oven — simple, precise, generous.",
    featured: {
      image: "/images/dish-steak.jpg",
      width: 1600,
      height: 1067,
      alt: "Sliced dry-aged ribeye steak with golden potatoes on a pale plate, photographed on dark wood",
      dish: "35-day dry-aged ribeye",
      note: "Yorkshire-reared, aged in our own salt room and basted in bone marrow butter over the coals.",
    },
    dishes: [
      {
        name: "35-day dry-aged ribeye, bone marrow butter",
        description: "Served with confit garlic, watercress and triple-cooked potatoes.",
        price: "£42",
        signature: true,
        tag: "For two, £78",
      },
      {
        name: "Miso-glazed salmon, charred greens, yuzu beurre blanc",
        description: "Cornish fillet, stem broccoli, sesame, a bright citrus butter sauce.",
        price: "£32",
      },
      {
        name: "Wild mushroom tagliatelle, aged parmesan, truffle",
        description: "Hand-rolled pasta, forest mushrooms, thyme, 24-month Parmigiano.",
        price: "£26",
        tag: "Vegetarian",
      },
      {
        name: "Slow-braised lamb shoulder, smoked aubergine, mint",
        description: "Nine-hour shoulder, burnt aubergine purée, anchovy mint salsa.",
        price: "£34",
      },
      {
        name: "Charcoal chicken, preserved lemon, harissa yoghurt",
        description: "Half a free-range bird, brined overnight, grilled over oak, with sumac onions.",
        price: "£29",
      },
    ],
  },
  {
    id: "desserts",
    label: "Desserts",
    tagline: "The pastry kitchen works to one rule: never let the last bite be the quietest.",
    featured: {
      image: "/images/dish-dessert.jpg",
      width: 1600,
      height: 2000,
      alt: "Warm dark chocolate délice with salted caramel being poured over it",
      dish: "Dark chocolate délice",
      note: "72% Valrhona chocolate, salted caramel, crème fraîche ice cream made to order.",
    },
    dishes: [
      {
        name: "Dark chocolate délice, salted caramel, crème fraîche",
        description: "Silky 72% chocolate mousse, burnt caramel, brandy snap.",
        price: "£12",
        signature: true,
      },
      {
        name: "Burnt Basque cheesecake, roasted berries",
        description: "Cloud-soft centre, deeply caramelised top, blackberry compote.",
        price: "£11",
      },
      {
        name: "Pistachio & rosewater tart, raspberry coulis",
        description: "Sicilian pistachio frangipane, rose petals, tart raspberry.",
        price: "£12",
      },
      {
        name: "Affogato al caffè, amaretti, almond brittle",
        description: "House vanilla gelato drowned in our own espresso, with crunchy amaretti.",
        price: "£9",
      },
      {
        name: "Cheese trolley: three British farmhouse cheeses",
        description: "Quince paste, oat crackers, honeycomb. Ask us for this week's selection.",
        price: "£14",
      },
    ],
  },
  {
    id: "drinks",
    label: "Drinks",
    tagline: "A cellar of small growers, a bar of burnt citrus and smoke, and a very good non-alcoholic list.",
    featured: {
      image: "/images/drink-cocktail.jpg",
      width: 1600,
      height: 1067,
      alt: "An amber Negroni with a burnt orange slice and rosemary in an old-fashioned glass",
      dish: "Solène Negroni",
      note: "Juniper-forward gin, Campari, sweet vermouth, flamed orange. Stirred fifty times, never rushed.",
    },
    dishes: [
      {
        name: "Solène Negroni — gin, Campari, vermouth, charred orange",
        description: "The house aperitivo; bitter, bright and lightly smoked.",
        price: "£13",
        signature: true,
      },
      {
        name: "Smoked Old Fashioned — bourbon, maple, oak smoke",
        description: "Built over a single ice sphere and finished under a glass cloche.",
        price: "£14",
      },
      {
        name: "Cucumber & elderflower spritz",
        description: "Sparkling wine, elderflower, cucumber ribbons, lime.",
        price: "£11",
      },
      {
        name: "Sommelier's wine flight — three 125ml glasses",
        description: "A guided tour of small growers, chosen daily by our head sommelier.",
        price: "£24",
      },
      {
        name: "Balfour Hush Heath 'Nightingale', Kent",
        description: "English sparkling, fine mousse, orchard fruit. Glass.",
        price: "£11",
        tag: "Bottle £48",
      },
      {
        name: "Espresso martini — cold brew, vanilla, vodka",
        description: "Made with our own cold brew and a touch of salted vanilla.",
        price: "£13",
      },
    ],
  },
];
