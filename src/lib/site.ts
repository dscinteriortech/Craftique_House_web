/**
 * Single place for business details. Change these and they update everywhere —
 * header, footer, WhatsApp links, schema.org markup and sitemap.
 */
export const SITE = {
  name: "The Craftique House",
  shortName: "Craftique",
  tagline: "Furniture made in our own workshop",
  description:
    "A portfolio of modular sofas, upholstered beds, accent chairs and tables — designed and manufactured in our own workshop. Custom sizes and 40+ upholstery options.",
  url: "https://craftiquehouse.com",
  /** Digits only, with country code. Used to build wa.me links. */
  whatsapp: "919876543210",
  whatsappDisplay: "+91 98765 43210",
  phone: "+91 98765 43210",
  email: "hello@craftiquehouse.com",
  address: {
    street: "Craftique Works, Plot 14, Industrial Estate",
    city: "Jaipur",
    region: "Rajasthan",
    postal: "302013",
    country: "IN",
  },
  hours: "Mon–Sat, 10am–7pm IST",
  social: {
    instagram: "https://instagram.com/thecraftiquehouse",
    pinterest: "https://pinterest.com/thecraftiquehouse",
    youtube: "https://youtube.com/@thecraftiquehouse",
  },
} as const;

/** Build a wa.me deep link with a pre-filled message. */
export function waLink(message: string): string {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}

/** Build a mailto: link with a pre-filled subject and body. */
export function mailLink(subject: string, body: string): string {
  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
