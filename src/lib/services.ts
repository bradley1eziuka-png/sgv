// Service catalog — single source of truth used by the homepage services
// grid, the header dropdown, the footer, the service pages, the quote form
// options, and structured data.
//
// OWNER CONFIRMATION: Junk removal, local & regional freight, and cargo &
// commercial deliveries come from the owner's promotional flyer. Furniture
// removal, property cleanouts, office cleanouts, hot tub removal, and shed &
// debris removal are inferred from the supplied project photos and should be
// confirmed (or removed here) before launch.
import type { ServiceSlug } from "./service-slugs";

export interface Service {
  slug: ServiceSlug;
  title: string;
  short: string;
  description: string;
  items: string[];
  benefits: string[];
  faqs: { q: string; a: string }[];
}

export const services: Service[] = [
  {
    slug: "junk-removal",
    title: "Junk Removal",
    short:
      "Clear out unwanted household items, clutter, and bulky junk without the hassle.",
    description:
      "Our core service is straightforward junk removal for homes and businesses. Tell us what needs to go and we handle the loading and haul-away, leaving you with a cleaner, more usable space.",
    items: [
      "Household junk",
      "Clutter & misc. items",
      "Bulky pickups",
      "Full haul-away",
    ],
    benefits: [
      "Heavy lifting handled",
      "Residential & commercial",
      "Single items to full loads",
    ],
    faqs: [
      {
        q: "What types of junk can you remove?",
        a: "We remove furniture, household clutter, and similar bulky items. If you have something unusual or potentially hazardous, call ahead and we'll tell you whether we can take it.",
      },
      {
        q: "Do I need to move the items outside?",
        a: "Usually not. Tell us where the items are when you request a quote and we'll confirm access and what's needed.",
      },
    ],
  },
  {
    slug: "furniture-removal",
    title: "Furniture Removal",
    short:
      "Get unwanted couches, mattresses, tables, and bulky furniture out of your way.",
    description:
      "Old furniture takes up space and is hard to move. We haul away couches, mattresses, tables, dressers, and other bulky pieces so you don't have to lift a thing.",
    items: [
      "Couches & sofas",
      "Mattresses & beds",
      "Tables & dressers",
      "Bulky pieces",
    ],
    benefits: [
      "No lifting or carrying",
      "Frees up valuable space",
      "Single item or full set",
    ],
    faqs: [
      {
        q: "Can you remove a single piece of furniture?",
        a: "Yes. Whether it's one couch or a houseful of furniture, tell us what you have and we'll quote the job accordingly.",
      },
      {
        q: "Will you carry the furniture out for me?",
        a: "Yes. Our crew handles the lifting and loading so you don't have to.",
      },
    ],
  },
  {
    slug: "property-cleanouts",
    title: "Property Cleanouts",
    short:
      "Clear furniture, belongings, and leftover items from homes, rentals, and vacant properties.",
    description:
      "Clearing a home, rental, or vacant property can be overwhelming. We remove furniture, household belongings, and leftover items from single rooms to entire properties, so the space is ready for what comes next.",
    items: [
      "Whole-home cleanouts",
      "Single rooms",
      "Rental turnovers",
      "Vacant properties",
    ],
    benefits: [
      "Handles the heavy lifting",
      "Full or partial cleanouts",
      "Fast, reliable service",
    ],
    faqs: [
      {
        q: "Can you clear out an entire property?",
        a: "Yes. We can clear a whole property or focus on specific rooms and items, depending on what you need.",
      },
      {
        q: "Do I need to sort everything first?",
        a: "No. Point out what stays and what goes and we'll take care of the rest.",
      },
    ],
  },
  {
    slug: "office-cleanouts",
    title: "Office & Commercial Cleanouts",
    short:
      "Remove old desks, chairs, and leftover furniture from offices and commercial spaces.",
    description:
      "Moving out or refreshing a workspace? We clear desks, chairs, tables, and other leftover furnishings from offices and commercial spaces so the space is ready for its next use.",
    items: [
      "Desks & tables",
      "Office chairs",
      "Cubicle furniture",
      "Full space cleanout",
    ],
    benefits: [
      "Commercial-ready service",
      "Minimal disruption",
      "Full or partial cleanouts",
    ],
    faqs: [
      {
        q: "Do you handle commercial cleanouts?",
        a: "Yes. We clear offices and other commercial spaces. Call us with the size of the space and what needs to go.",
      },
      {
        q: "Can you work around a business schedule?",
        a: "Share your timing needs when you request a quote and we'll let you know what we can do.",
      },
    ],
  },
  {
    slug: "hot-tub-removal",
    title: "Hot Tub Removal",
    short: "Haul away old or unused hot tubs from backyards and patios.",
    description:
      "A hot tub you no longer use takes up valuable yard space. We remove hot tubs from backyards and patios so you can reclaim the area for something else.",
    items: [
      "Backyard hot tubs",
      "Patio & deck units",
      "Old or unused tubs",
      "Haul-away",
    ],
    benefits: [
      "No heavy lifting",
      "Reclaim your yard",
      "Quick, professional removal",
    ],
    faqs: [
      {
        q: "Do I need to drain the hot tub first?",
        a: "Call us before the job. We'll let you know how to prepare and what to expect.",
      },
      {
        q: "Can you remove a hot tub from a backyard with limited access?",
        a: "Describe the access (gates, side yards, steps) when you request a quote so we can plan the removal.",
      },
    ],
  },
  {
    slug: "shed-debris-removal",
    title: "Shed & Debris Removal",
    short: "Haul away old sheds, broken structures, and piles of yard debris.",
    description:
      "Old sheds and storm-damaged structures leave behind lumber, panels, and debris. We haul away the pieces and the piles so your yard is clear and usable again.",
    items: [
      "Old sheds",
      "Broken lumber & panels",
      "Yard debris piles",
      "Site haul-away",
    ],
    benefits: ["Cleaner, safer yard", "No dump runs", "Heavy lifting handled"],
    faqs: [
      {
        q: "Can you remove a shed that has collapsed or been torn down?",
        a: "Yes. We can haul away the debris. Tell us the size and condition when you request a quote.",
      },
      {
        q: "Do you take yard debris too?",
        a: "We can haul away piles of debris from the work area. Let us know what you have so we can confirm.",
      },
    ],
  },
  {
    slug: "local-regional-freight",
    title: "Local & Regional Freight",
    short:
      "Dependable local and regional freight hauling for businesses and individuals.",
    description:
      "In addition to junk removal, SGV Junk Removal offers local and regional freight hauling. Call us with the size of your load and where it needs to go and we'll talk through the details.",
    items: [
      "Local hauling",
      "Regional hauling",
      "Palletized freight",
      "One-time or repeat loads",
    ],
    benefits: [
      "Fast, reliable service",
      "Professional handling",
      "Call to discuss your load",
    ],
    faqs: [
      {
        q: "What areas do you cover for freight?",
        a: "We serve the San Gabriel Valley and nearby regional routes. Call us with your pickup and drop-off locations.",
      },
      {
        q: "How do I get a freight quote?",
        a: "Call or send a quote request with the size, weight, and route of your load.",
      },
    ],
  },
  {
    slug: "cargo-commercial-deliveries",
    title: "Cargo & Commercial Deliveries",
    short: "Cargo and commercial delivery service for local businesses.",
    description:
      "We also handle cargo and commercial deliveries for businesses that need reliable transportation. Contact us with the details of your delivery and we'll let you know how we can help.",
    items: [
      "Commercial deliveries",
      "Cargo transport",
      "Business-to-business runs",
      "Scheduled deliveries",
    ],
    benefits: [
      "Reliable pickup & drop-off",
      "Professional service",
      "Call to discuss your needs",
    ],
    faqs: [
      {
        q: "What kinds of deliveries do you handle?",
        a: "We handle cargo and commercial deliveries. Call us with what you need moved and where it's going.",
      },
      {
        q: "Can you handle recurring deliveries?",
        a: "Contact us to discuss your schedule and volume.",
      },
    ],
  },
];
