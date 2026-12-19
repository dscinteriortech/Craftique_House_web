/**
 * Craftique domain model.
 *
 * Designed so the future room-configurator is an additive change:
 * a product already carries modules, option groups and a dimension
 * footprint, so a room-planner can consume the same records.
 */

export type CategorySlug = "sofas" | "beds" | "chairs" | "tables";

export interface Fabric {
  id: string;
  name: string;
  /** Flat colour used for swatches and the tinted preview. */
  hex: string;
  /** Material family — drives filtering. */
  material: "Performance Weave" | "Boucle" | "Italian Leather" | "Belgian Linen" | "Velvet";
  /** Short description shown under the fabric picker. */
  note: string;
}

export interface ConfigOption {
  id: string;
  label: string;
  /** Longer explanation shown under the option. */
  detail?: string;
  /** Multiplies the footprint width — lets the planner stay accurate. */
  widthFactor?: number;
}

export interface OptionGroup {
  id: string;
  label: string;
  /** "single" = radio, "multi" = checkbox list. */
  type: "single" | "multi";
  options: ConfigOption[];
  /** Only show this group for these categories. */
  categories: CategorySlug[];
}

export interface Product {
  code: string;
  slug: string;
  name: string;
  category: CategorySlug;
  collection: string;
  /** e.g. "3 seater + chaise" */
  config: string;
  seats: number | null;
  /** Centimetres. Null for grid-page items with no printed size. */
  width: number | null;
  depth: number | null;
  height: number | null;
  /** Raw printed dimension string for beds/chairs/tables. */
  dims?: string | null;
  images: string[];
  /** Short description, generated per silhouette. */
  blurb: string;
  features: string[];
  /** Sort key for "new arrivals" style rails. */
  rank: number;
  bestseller: boolean;
  /** Set true to keep a piece out of the site (e.g. until real photos exist). */
  hidden?: boolean;
}
