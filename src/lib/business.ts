// Centralized business configuration.
// Change the business name or phone number here once and the entire
// website (header, footer, hero, services, contact, SEO metadata, CTAs)
// updates automatically.

export const business = {
  name: "SGV Junk Removal",
  phone: "(626) 646-3319",
  phoneHref: "tel:+16266463319",
  phoneE164: "+16266463319",
  tagline: "Fast. Reliable. Professional.",
  // PROVISIONAL — inferred from the business name; confirm with the owner.
  serviceArea: "San Gabriel Valley, California",
  // Primary call to action. Switch to "Get a Free Quote" only after the owner
  // confirms that quotes/estimates are free.
  quoteLabel: "Request a Quote",
  // PENDING — production domain not yet provided. Set VITE_SITE_URL (for
  // example https://www.example.com, no trailing slash) in the Vercel project
  // settings before launch. While empty, canonical links, og:url, absolute
  // og:image and JSON-LD url/logo are omitted rather than guessed.
  siteUrl: String(import.meta.env["VITE_SITE_URL"] ?? "").replace(/\/+$/, ""),
  // PENDING — quote-form submission endpoint (e.g. a new Formspree form for
  // this business). Set VITE_FORM_ENDPOINT. While empty, the form does NOT
  // pretend to submit; it tells visitors to call instead.
  formEndpoint: String(import.meta.env["VITE_FORM_ENDPOINT"] ?? ""),
};

/** Absolute URL for a site path, or undefined until the production domain is configured. */
export function absoluteUrl(path: string): string | undefined {
  return business.siteUrl ? `${business.siteUrl}${path}` : undefined;
}

// Helper: human phone for display (same as business.phone)
export function phoneDisplay() {
  return business.phone;
}
