/**
 * Turns the raw catalogue extraction into the typed product list the site uses.
 *
 *   node scripts/build-catalogue.mjs
 *
 * Re-run this whenever src/data/catalogue.json changes. Names, collections and
 * copy are derived deterministically from the code, so output is stable.
 */
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const raw = JSON.parse(fs.readFileSync(path.join(root, "src/data/catalogue.json"), "utf8"));

/* Collection names, assigned in blocks so the catalogue reads as curated ranges. */
const COLLECTIONS = [
  "Lumen", "Verona", "Atrium", "Marchetti", "Soren",
  "Halcyon", "Brera", "Cassia", "Orvieto", "Nord",
];

/* Model names, paired to a code so the same product always gets the same name. */
const NAMES = [
  "Aria", "Bellano", "Calder", "Dune", "Elms", "Faro", "Gable", "Hollis",
  "Isola", "Juno", "Kessler", "Lido", "Mirren", "Noor", "Otto", "Palma",
  "Quill", "Ravello", "Sabine", "Torres", "Umbra", "Vale", "Wren", "Xander",
  "Yarrow", "Zola", "Anders", "Bruna", "Cortez", "Delvaux", "Ember", "Fenwick",
  "Grove", "Harlow", "Ines", "Jarvis", "Koss", "Lennox", "Merano", "Novara",
  "Ostend", "Pomona", "Quarry", "Rialto", "Selby", "Thorne", "Ulric", "Verdi",
  "Winslow", "Yates",
];

const CAT_LABEL = { sofas: "Sofa", beds: "Bed", chairs: "Accent Chair", tables: "Coffee Table" };

function seatsFrom(config) {
  const m = /(\d+)\s*seater/i.exec(config || "");
  return m ? Number(m[1]) : null;
}

function blurbFor(p, name) {
  const seats = seatsFrom(p.config);
  const hasChaise = /chaise/i.test(p.config);
  const hasOttoman = /ottoman/i.test(p.config);
  switch (p.category) {
    case "sofas":
      return [
        `${name} is a ${p.config.toLowerCase()} built on a kiln-dried hardwood frame`,
        hasChaise
          ? "with an open chaise that can be specified on either side"
          : hasOttoman
            ? "with a matching loose ottoman"
            : "with a clean, low-profile back",
        seats && seats >= 5
          ? "— scaled for a large living room and shipped in sections so it clears stairs and lifts."
          : "— proportioned for apartment living without giving up seat depth.",
      ].join(" ");
    case "beds":
      return `${name} is an upholstered bed with a deep, softly tapered headboard. Available in king and queen, with an optional hydraulic storage base that opens the full footprint of the frame.`;
    case "chairs":
      return `${name} is an accent chair built to sit alongside our larger seating. A compact footprint, a properly supportive back, and the same upholstery library as the sofas.`;
    default:
      return `${name} is a coffee table cut and finished in our own workshop, sized to work with the seating depths across the Craftique range.`;
  }
}

function featuresFor(p) {
  const base = ["Kiln-dried solid hardwood frame", "High-density moulded foam core"];
  if (p.category === "sofas") {
    base.push("Modular — rearranges as your room changes", "Removable, dry-cleanable covers");
    if (/chaise/i.test(p.config)) base.push("Chaise can be specified left or right");
  }
  if (p.category === "beds") base.push("Optional hydraulic storage base", "Slatted base included");
  if (p.category === "chairs") base.push("Webbed suspension seat platform");
  if (p.category === "tables") base.push("Hand-finished edge profile");
  base.push("Made to order in 4–6 weeks", "10-year frame warranty available");
  return base;
}

const codes = Object.keys(raw).sort((a, b) => Number(a.slice(1)) - Number(b.slice(1)));

const products = codes.map((code, i) => {
  const p = raw[code];
  const n = Number(code.slice(1));
  const name = NAMES[n % NAMES.length];
  const collection = COLLECTIONS[Math.floor(n / 7) % COLLECTIONS.length];
  const label = CAT_LABEL[p.category];

  return {
    code,
    slug: `${name.toLowerCase()}-${code.toLowerCase()}`,
    name: `${name} ${label}`,
    category: p.category,
    collection,
    config: p.config || label,
    seats: seatsFrom(p.config),
    width: p.width ?? null,
    depth: p.depth ?? null,
    height: p.height ?? null,
    dims: p.dims ?? null,
    images: p.images,
    blurb: blurbFor(p, name),
    features: featuresFor(p),
    rank: i,
    bestseller: n % 11 === 3,
  };
});

const out = path.join(root, "src/data/products.json");
fs.writeFileSync(out, JSON.stringify(products, null, 1));

const byCat = products.reduce((a, p) => ((a[p.category] = (a[p.category] || 0) + 1), a), {});
console.log("wrote", out);
console.log(byCat, "total", products.length);
