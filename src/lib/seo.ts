import { absoluteUrl, business } from "./business";
import { brand } from "./images";
import { services } from "./services";

interface PageHeadInput {
  title: string;
  description: string;
  /** Site path, e.g. "/about". Used for canonical + og:url once siteUrl is set. */
  path: string;
  /** Site path of a share image. Defaults to the generated brand image. */
  image?: string;
}

/** Shared per-page head: title, description, Open Graph, Twitter, canonical. */
export function pageHead({
  title,
  description,
  path,
  image = brand.ogImage,
}: PageHeadInput) {
  const url = absoluteUrl(path);
  const img = absoluteUrl(image);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      ...(url ? [{ property: "og:url", content: url }] : []),
      ...(img
        ? [
            { property: "og:image", content: img },
            { property: "og:image:alt", content: `${business.name} logo` },
            { name: "twitter:image", content: img },
          ]
        : []),
    ],
    links: url ? [{ rel: "canonical", href: url }] : [],
  };
}

/** LocalBusiness structured data. Only verified facts — no ratings, address, hours, or sameAs. */
export function localBusinessJsonLd() {
  const url = absoluteUrl("/");
  const logo = absoluteUrl(brand.logo.src);
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: business.name,
    telephone: business.phoneE164,
    description:
      "Junk removal, local and regional freight, and cargo and commercial deliveries in the San Gabriel Valley, California.",
    areaServed: { "@type": "AdministrativeArea", name: business.serviceArea },
    ...(url ? { url, "@id": `${url}#business` } : {}),
    ...(logo ? { logo, image: logo } : {}),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title },
      })),
    },
  };
}

export function jsonLdScript(data: unknown) {
  return { type: "application/ld+json", children: JSON.stringify(data) };
}
