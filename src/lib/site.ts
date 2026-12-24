export const site = {
  name: "Maison Solène",
  shortName: "Solène",
  tagline: "Seasonal European cooking over open flame.",
  description:
    "Maison Solène is an intimate wood-fired restaurant in Marylebone, London — seasonal European plates, a low-intervention cellar and a candlelit room of forty seats.",
  url: "https://restaurant-site-rouge.vercel.app",
  address: {
    line1: "27 Marylebone Lane",
    line2: "London W1U 2NQ",
    country: "United Kingdom",
    mapQuery: "27 Marylebone Lane, London W1U 2NQ, United Kingdom",
  },
  phone: "+44 20 7946 0821",
  phoneHref: "tel:+442079460821",
  email: "reservations@maisonsolene.co.uk",
  founded: 2014,
  instagram: "https://www.instagram.com/",
  facebook: "https://www.facebook.com/",
  hours: [
    { days: "Monday", time: "Closed" },
    { days: "Tuesday – Thursday", time: "17:30 – 22:30" },
    { days: "Friday – Saturday", time: "12:00 – 15:00 · 17:30 – 23:00" },
    { days: "Sunday", time: "12:00 – 21:00" },
  ],
  nav: [
    { href: "#about", label: "About" },
    { href: "#menu", label: "Menu" },
    { href: "#gallery", label: "Gallery" },
    { href: "#contact", label: "Find us" },
  ],
} as const;
