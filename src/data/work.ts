/**
 * Everything the site shows about real work — projects, factory, machines,
 * client brands and the product range. Plain data: edit the text here and the
 * pages update. Photos live in assets/work-src/ (run
 * `node scripts/optimize-images.mjs` after adding new ones) and are referred to
 * as "/work/NAME.jpg".
 */
import dims from "./work-dims.json";

const D = dims as unknown as Record<string, [number, number]>;

export interface Photo {
  src: string;
  w: number;
  h: number;
}

/** "sn_2" -> { src: "/work/sn_2.jpg", w, h } */
export function photo(name: string): Photo {
  const [w, h] = D[name] ?? [1280, 960];
  return { src: `/work/${name}.jpg`, w, h };
}
const photos = (prefix: string, n: number) => Array.from({ length: n }, (_, i) => photo(`${prefix}_${i + 1}`));

/* ───────────────────────── projects ───────────────────────── */

export interface Project {
  slug: string;
  name: string;
  /** Brand it was made for, where it is shown by name. */
  brand?: string;
  category: string;
  scope: string;
  finish: string;
  detail?: string;
  intro: string;
  cover: Photo;
  images: Photo[];
}

export const PROJECTS: Project[] = [
  {
    slug: "sensory-studio",
    name: "Sensory Studio",
    brand: "The Sleep Company",
    category: "Home & sleep retail",
    scope: "Bespoke display systems",
    finish: "Brass, veneer and LED accents",
    intro:
      "A flagship store for a sleep brand, where the fixtures do the storytelling — curved plinths, a brass lattice screen, backlit shelving and a reception counter, all made to one drawing.",
    cover: photo("sn_2"),
    images: [...photos("sn", 9), ...photos("snw", 4)],
  },
  {
    slug: "luxury-lifestyle-flagship",
    name: "Luxury Lifestyle Flagship",
    category: "Luxury lifestyle retail",
    scope: "Wall units, vitrines and plinths",
    finish: "Veneer, brass and stone",
    detail: "Integrated LED display lighting",
    intro:
      "Tall veneer wall units, glass-fronted vitrines and stone-topped plinths with lighting built in — fixtures that hold the product like a gallery holds art.",
    cover: photo("lx_2"),
    images: photos("lx", 8),
  },
  {
    slug: "park-avenue",
    name: "Park Avenue",
    brand: "Park Avenue",
    category: "Apparel retail",
    scope: "Wall systems, tables and rails",
    finish: "Grey steel and timber slats",
    intro:
      "A clean, repeatable store system: grey steel wall bays, slatted timber panels and solid timber display tables, built so every store can be fitted out the same way.",
    cover: photo("pa_1"),
    images: [...photos("pa", 6), ...photos("pv", 3)],
  },
  {
    slug: "ethnix",
    name: "Ethnix",
    brand: "Ethnix",
    category: "Ethnic wear retail",
    scope: "Gondolas, rails and tables",
    finish: "Brass-tone metal and stone",
    intro:
      "Brass-tone rails, round display tables and floor fixtures for an ethnic-wear store — warm finishes made to carry colour and fabric.",
    cover: photo("en_3"),
    images: photos("en", 6),
  },
  {
    slug: "colorplus",
    name: "ColorPlus",
    brand: "ColorPlus",
    category: "Apparel retail",
    scope: "Wall units, tables and shelving",
    finish: "Timber laminate and white steel",
    intro:
      "Light timber and white steel fixtures with a colour wall as the centrepiece — flexible shelving for a brand that is all about colour.",
    cover: photo("cp_4"),
    images: photos("cp", 8),
  },
  {
    slug: "dark-steel-timber",
    name: "Dark Steel & Timber Series",
    category: "Premium retail",
    scope: "Shelving, counters and rails",
    finish: "Black steel and dark timber",
    detail: "Chevron-pattern counters",
    intro:
      "A heavier, darker range: black steel frames with dark timber panels, and counters finished in a chevron pattern that became the series' signature.",
    cover: photo("ds_1"),
    images: photos("ds", 7),
  },
  {
    slug: "oak-steel-boutique",
    name: "Oak & Steel Boutique",
    category: "Boutique retail",
    scope: "Wall frames, vitrines and pods",
    finish: "Oak laminate and black steel",
    detail: "Mirror trial pod",
    intro:
      "Slim black steel frames with oak display pods and a mirrored trial pod — a light, open fit-out for a boutique.",
    cover: photo("bt_3"),
    images: photos("bt", 8),
  },
];

export const projectBySlug = (slug: string) => PROJECTS.find((p) => p.slug === slug);

/* ───────────────────────── the range ───────────────────────── */

export interface RangeItem {
  slug: string;
  title: string;
  blurb: string;
  items: string[];
  image: string;
  /** "own" = photographed work of ours; "example" = illustrative stock photo. */
  imageKind: "own" | "example";
  href?: string;
}

export const RANGE: RangeItem[] = [
  {
    slug: "store-fixtures",
    title: "Store fixtures",
    blurb: "Everything a shop floor needs, to your brand's drawings, finishes and layout.",
    items: [
      "Wall units and shelving",
      "Gondolas and floor fixtures",
      "Garment rails",
      "Display tables and plinths",
      "Counters and cash-wraps",
      "Vitrines and display counters",
      "Trial pods and mirrors",
      "Feature walls and brand panels",
    ],
    image: "/work/rg_3.jpg",
    imageKind: "own",
    href: "/projects",
  },
  {
    slug: "home-furniture",
    title: "Home furniture",
    blurb: "Modular sofas, upholstered beds and accent chairs, in your choice of size and fabric.",
    items: ["Modular sofas", "Upholstered beds", "Accent chairs", "Made-to-measure sizes", "Fabrics, leathers and finishes"],
    image: "/products/S112-1.jpg",
    imageKind: "own",
    href: "/portfolio",
  },
  {
    slug: "office-furniture",
    title: "Office furniture",
    blurb: "Workstations and meeting rooms, made to fit the floor plan and the way your team works.",
    items: [
      "Workstations and desks",
      "Executive tables",
      "Conference and meeting tables",
      "Reception counters",
      "Storage and cabinets",
    ],
    image: "/work/stock-meeting-3.jpg",
    imageKind: "example",
  },
  {
    slug: "school-furniture",
    title: "School & institutional",
    blurb: "Hard-wearing furniture for classrooms, labs, libraries and institutions, built in numbers.",
    items: [
      "Classroom desks and benches",
      "Teacher tables",
      "Lab tables",
      "Library shelving",
      "Lockers and storage",
    ],
    image: "/work/stock-school-3.jpg",
    imageKind: "example",
  },
  {
    slug: "metal-fabrication",
    title: "Metalwork",
    blurb: "Steel frames, rails and structures, cut, bent and finished on our own metal line.",
    items: ["Laser-cut parts", "Press-brake and tube bending", "Frames and gondolas", "Powder and brush finishes"],
    image: "/work/ds_1.jpg",
    imageKind: "own",
    href: "/factory",
  },
  {
    slug: "custom",
    title: "Made to your drawing",
    blurb: "Bring a sketch, a CAD file or a photo. If it can be drawn, we can build it.",
    items: ["Bespoke pieces", "Repeat orders across many sites", "Prototypes and samples", "Delivery and installation"],
    image: "/work/lx_4.jpg",
    imageKind: "own",
    href: "/enquire",
  },
];

/* ───────────────────── more home furniture (example photos) ───────────────────── */

/** Home furniture we build beyond the catalogue. Photos are illustrative stock images. */
export const MORE_FURNITURE = [
  { title: "Dining tables & chairs", note: "Solid wood, veneer or metal frames", image: "stock-dining" },
  { title: "Wardrobes & walk-ins", note: "Built to the wall, with fitted interiors", image: "stock-wardrobe" },
  { title: "Solid-wood beds", note: "Timber frames, headboards, storage", image: "stock-bed" },
  { title: "Bedroom sets", note: "Bed, dresser and side tables to match", image: "stock-bedroom" },
  { title: "TV units & wall panels", note: "Shelving, lighting and cable-ready", image: "stock-tv" },
  { title: "Coffee & side tables", note: "Wood, metal and mixed-material tops", image: "stock-coffee" },
  { title: "Study desks", note: "Compact, shelved or wall-fitted", image: "stock-desk" },
  { title: "Armchairs & lounge chairs", note: "Any fabric, leather or boucle", image: "stock-armchair" },
].map((m) => ({ ...m, photo: photo(m.image) }));

/* ───────────────────────── factory ───────────────────────── */

export const FACTORY = {
  totalSqFt: 75000,
  sites: [
    { place: "Wood line", sqft: "CNC routing · edge banding · panel sawing · pressing", role: "10 machines" },
    { place: "Metal line", sqft: "Laser cutting · press braking · tube bending · finishing", role: "8 machines" },
  ],
  photos: ["fac-1", "fac-4", "fac-5", "fac-3", "fac-6"].map(photo),
};

export interface Machine {
  name: string;
  model: string;
  image: string;
}

export const WOOD_MACHINES: Machine[] = [
  { name: "Auto edge bander", model: "Opti Edge 4.5", image: "w5_opti" },
  { name: "Manual edge bander", model: "KDT-305", image: "w4_kdt" },
  { name: "Cold press", model: "J-50T", image: "w1_cold" },
  { name: "CNC router", model: "J-1325", image: "w7_cnc" },
  { name: "Multi boring", model: "J-2102 double head", image: "w6_multi" },
  { name: "Panel saw", model: "J-3200.IN Pro", image: "w2_psaw" },
  { name: "Routing machine", model: "PR/75", image: "w3_rout" },
  { name: "Spindle moulder", model: "S-n-T J-3400", image: "w8_spin" },
  { name: "Hinge hole machine", model: "T/73031P", image: "w9_hinge" },
  { name: "Wood cutting saw", model: "Milson Machine Tools", image: "w10_saw" },
];

export const METAL_MACHINES: Machine[] = [
  { name: "Laser metal cutting", model: "1.5 kW · Gloria HX 1530", image: "m1_laser" },
  { name: "Servo press brake", model: "Jay Shree JPBF-1030", image: "m2_pbrake" },
  { name: "Lathe machine", model: "3 ft · Vimal", image: "m5_lathe" },
  { name: "Tube bending", model: "Solver", image: "m3_tube" },
  { name: "Buffing grinder", model: "Electra", image: "m7_buff" },
  { name: "Power press", model: "AMT · 20 ton", image: "m4_press" },
  { name: "Pedestal drill", model: "KMP", image: "m6_drill" },
  { name: "Brush finishing", model: "Dong Teng Motor Co.", image: "m8_brush" },
];

export const PROCESS = [
  ["01", "Brief & drawings", "Your layout or sketch becomes fixture drawings and shop-floor detail sheets."],
  ["02", "Material & sampling", "Veneers, laminates, metal finishes and stone are approved on physical samples first."],
  ["03", "Fabrication", "Woodwork and metal frames are cut, bent, joined and finished in our own factories."],
  ["04", "Finishing & assembly", "Surface finish, hardware and lighting go in before anything leaves the building."],
  ["05", "Quality check", "Every unit is inspected and pre-assembled against the drawing."],
  ["06", "Dispatch & install", "Packed, labelled and sent to site, with fitting support where it's needed."],
] as const;

/* ───────────────────────── client brands ───────────────────────── */

/** Logo files are assets/work-src/logo-NN.png. Delete a line to remove a brand. */
export const CLIENT_LOGOS: { n: number; name: string }[] = [
  [0, "Raymond"], [1, "Simon Carter"], [2, "Sephora"], [3, "Shoppers Stop"], [4, "Jockey"], [5, "Allen Solly"],
  [6, "Forever New"], [7, "Celio"], [8, "Plum"], [9, "TBZ"], [10, "Triumph"], [11, "Titan Eye+"],
  [13, "The Collective"], [14, "Amit Aggarwal"], [15, "ColorPlus"], [16, "Reebok"], [17, "Pepe Jeans"],
  [18, "U.S. Polo Assn."], [20, "Peter England"], [22, "American Eagle"], [23, "Lakmé"], [24, "The Sleep Company"],
  [25, "Levi's"], [26, "Flying Machine"], [27, "Park Avenue"], [28, "Parx"], [29, "Pantaloons"],
  [30, "Louis Philippe"], [31, "Mega Mart"], [32, "Van Heusen"], [35, "S&N"], [36, "Arvind"], [37, "Arrow"],
  [38, "Aditya Birla"], [39, "Westside"], [40, "Nykaa"], [41, "Nike"], [42, "Calvin Klein"],
  [43, "Ritu Kumar"], [44, "Xiaomi"], [45, "Wonderchef"], [47, "Jack & Jones"],
].map(([n, name]) => ({ n: n as number, name: name as string }));
