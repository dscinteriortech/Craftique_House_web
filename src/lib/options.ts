import type { Fabric, OptionGroup } from "./types";

/**
 * The five upholstery colours printed in the Craftique catalogue,
 * expanded into a material library shown on each product page.
 */
export const FABRICS: Fabric[] = [
  {
    id: "beige-sand",
    name: "Beige Sand",
    hex: "#D9CDB4",
    material: "Performance Weave",
    note: "Tight-woven performance weave. Stain-resistant, our most forgiving family finish.",
  },
  {
    id: "taupe-grey",
    name: "Taupe Grey",
    hex: "#A79683",
    material: "Performance Weave",
    note: "Warm neutral that sits between grey and sand. Hides everyday wear well.",
  },
  {
    id: "olive-green",
    name: "Olive Green",
    hex: "#5C6551",
    material: "Belgian Linen",
    note: "Washed Belgian linen with a soft, matte hand and a gentle natural slub.",
  },
  {
    id: "charcoal",
    name: "Charcoal",
    hex: "#3A3E42",
    material: "Performance Weave",
    note: "Deep graphite. The most popular choice for large modular layouts.",
  },
  {
    id: "ocean-blue",
    name: "Ocean Blue",
    hex: "#6E8A9C",
    material: "Belgian Linen",
    note: "Muted slate-blue linen. Reads as a soft neutral in north-facing rooms.",
  },
  {
    id: "ivory-boucle",
    name: "Ivory Bouclé",
    hex: "#E8E0D2",
    material: "Boucle",
    note: "Looped bouclé with real texture and depth. Best in low-traffic rooms.",
  },
  {
    id: "cognac-leather",
    name: "Cognac",
    hex: "#8A5A3B",
    material: "Italian Leather",
    note: "Full-grain Italian hide, aniline finished. Develops a patina over years.",
  },
  {
    id: "espresso-leather",
    name: "Espresso",
    hex: "#4A3529",
    material: "Italian Leather",
    note: "Full-grain hide in deep brown. Corrected top-coat for family durability.",
  },
  {
    id: "emerald-velvet",
    name: "Emerald Velvet",
    hex: "#1F5145",
    material: "Velvet",
    note: "Dense cotton-blend velvet in the Craftique house green. Rich, directional pile.",
  },
];

export const MATERIALS = [
  "Performance Weave",
  "Belgian Linen",
  "Boucle",
  "Velvet",
  "Italian Leather",
] as const;

/**
 * Configurator groups. Each is scoped to the categories it applies to,
 * so the product page renders only what is relevant.
 */
export const OPTION_GROUPS: OptionGroup[] = [
  {
    id: "layout",
    label: "Configuration",
    type: "single",
    categories: ["sofas"],
    options: [
      { id: "as-shown", label: "As shown", detail: "The layout photographed in our catalogue." },
      { id: "mirrored", label: "Mirrored chaise", detail: "Same layout, chaise on the opposite side." },
      { id: "add-seat", label: "Add one seat", detail: "Extends the run by roughly 60 cm.", widthFactor: 1.2 },
      { id: "add-ottoman", label: "Add ottoman", detail: "Matching loose ottoman in the same fabric." },
    ],
  },
  {
    id: "size",
    label: "Size",
    type: "single",
    categories: ["sofas", "beds", "tables"],
    options: [
      { id: "standard", label: "Standard", detail: "Catalogue dimensions." },
      { id: "compact", label: "Compact", detail: "Around 10% shorter overall.", widthFactor: 0.9 },
      { id: "custom", label: "Made to your room", detail: "Built to your exact width. Our team confirms before production." },
    ],
  },
  {
    id: "seat-comfort",
    label: "Seat comfort",
    type: "single",
    categories: ["sofas", "chairs"],
    options: [
      { id: "medium", label: "Medium", detail: "High-density foam core. Our standard, suits most rooms." },
      { id: "firm", label: "Firm", detail: "Denser core for upright seating and easier standing." },
      { id: "feather", label: "Feather-wrapped", detail: "Down-blend wrap over foam. Softest, needs regular plumping." },
    ],
  },
  {
    id: "legs",
    label: "Leg finish",
    type: "single",
    categories: ["sofas", "chairs", "beds", "tables"],
    options: [
      { id: "matte-black", label: "Matte black" },
      { id: "brushed-brass", label: "Brushed brass" },
      { id: "natural-oak", label: "Natural oak" },
      { id: "walnut", label: "Dark walnut" },
    ],
  },
  {
    id: "features",
    label: "Add features",
    type: "multi",
    categories: ["sofas", "beds"],
    options: [
      { id: "storage", label: "Hydraulic storage", detail: "Lift-up base with a full-length storage well." },
      { id: "recliner", label: "Motorised recline", detail: "Powered backrest and footrest on the primary seats." },
      { id: "usb", label: "USB-C charging", detail: "Twin USB-C ports discreetly set into the side panel." },
      { id: "sofa-bed", label: "Pull-out bed", detail: "Folding mechanism with a 12 cm mattress." },
      { id: "headrest", label: "Adjustable headrests", detail: "Ratcheted headrests on each back cushion." },
    ],
  },
  {
    id: "care",
    label: "Protection",
    type: "multi",
    categories: ["sofas", "chairs", "beds"],
    options: [
      { id: "stain-guard", label: "Stain-guard treatment", detail: "Factory-applied barrier against spills and oils." },
      { id: "extended-warranty", label: "Extend frame warranty to 10 years" },
    ],
  },
];

export const FEATURE_BADGES = [
  { title: "Modular Configuration", body: "Seats, chaises and ottomans that rearrange as your room changes." },
  { title: "Premium Upholstery", body: "Weaves, linens, bouclé and full-grain Italian hide, cut in our own workshop." },
  { title: "High-Density Comfort Foam", body: "Moulded high-resilience cores that hold their shape for years, not months." },
  { title: "Solid Hardwood Frame", body: "Kiln-dried hardwood, corner-blocked, glued and screwed. Never particle board." },
  { title: "Custom Sizes Available", body: "Any width, any depth. Give us the wall and we build to it." },
];
