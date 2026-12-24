// Downloads license-safe Unsplash photos into public/images (run once, not at runtime).
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const OUT = path.resolve("public/images");
const THUMBS = path.resolve(".tmp/thumbs");
await mkdir(OUT, { recursive: true });
await mkdir(THUMBS, { recursive: true });

const candidates = {
  "hero-interior": "photo-1414235077428-338989a2e8c0",
  "alt-hero-dining": "photo-1559339352-11d035aa65de",
  "alt-hero-room": "photo-1517248135467-4c7edcad34c4",
  "about-chef": "photo-1577219491135-ce391730fb2c",
  "about-interior": "photo-1552566626-52f8b828add9",
  "about-kitchen": "photo-1556910103-1c02745aae4d",
  "dish-steak": "photo-1600891964092-4316c288032e",
  "dish-ribs": "photo-1544025162-d76694265947",
  "dish-salmon": "photo-1467003909585-2f8a72700288",
  "dish-pasta": "photo-1621996346565-e3dbc646d9a9",
  "dish-salad": "photo-1540189549336-e6e99c3679fe",
  "dish-bowl": "photo-1546069901-ba9599a7e63c",
  "dish-dessert": "photo-1551024506-0bccd828d307",
  "dish-pancakes": "photo-1567620905732-2d1ec7ab7445",
  "dish-pizza": "photo-1565299624946-b28f40a0ae38",
  "dish-plate": "photo-1504674900247-0877df9cc836",
  "dish-fine": "photo-1551218808-94e220e084d2",
  "dish-seafood": "photo-1476224203421-9ac39bcb3327",
  "drink-cocktail": "photo-1514362545857-3bc16c4c7d1b",
  "drink-wine": "photo-1510812431401-41d2bd2722f3",
  "drink-bar": "photo-1514933651103-005eec06c04b",
  "gallery-table": "photo-1424847651672-bf20a4b0982b",
  "gallery-room": "photo-1555396273-367ea4eb4db5",
  "gallery-chef": "photo-1550966871-3ed3cdb5ed0c",
  "extra-oysters": "photo-1570623688185-6c0a4b3d3e39",
  "extra-scallops": "photo-1599021456807-25db0f974333",
  "extra-tartare": "photo-1543826173-70651703c5a4",
  "extra-cake": "photo-1533134242443-d4fd215305ad",
  "extra-coffee": "photo-1495474472287-4d71bcdd2085",
  "extra-risotto": "photo-1673458008482-3a1b3e5c1f3d",
};

const url = (id, w) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const results = [];
for (const [name, id] of Object.entries(candidates)) {
  try {
    const full = await fetch(url(id, 1600));
    if (!full.ok) {
      results.push({ name, status: full.status });
      console.log(`✗ ${name} -> ${full.status}`);
      continue;
    }
    const buf = Buffer.from(await full.arrayBuffer());
    await writeFile(path.join(OUT, `${name}.jpg`), buf);

    const thumb = await fetch(url(id, 420));
    await writeFile(path.join(THUMBS, `${name}.jpg`), Buffer.from(await thumb.arrayBuffer()));
    results.push({ name, status: 200, bytes: buf.length });
    console.log(`✓ ${name} -> ${buf.length} bytes`);
  } catch (err) {
    console.log(`✗ ${name} -> ${err.message}`);
  }
}
await writeFile(".tmp/results.json", JSON.stringify(results, null, 2));
