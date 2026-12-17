// Centralized image map. All photography is authentic SGV Junk Removal
// project photography supplied by the owner (originals preserved in
// /sgv-images). Files are low resolution (~141px wide), so they must only be
// shown at small display sizes — never as full-bleed backgrounds.

export interface Photo {
  src: string;
  width: number;
  height: number;
  alt: string;
}

const P = "/images/projects";

export const photos = {
  vanLoaded: {
    src: `${P}/junk-hauling-van-loaded-with-debris.webp`,
    width: 141,
    height: 235,
    alt: "SGV Junk Removal cargo van with its rear doors open, loaded with debris and household junk",
  },
  furniturePile: {
    src: `${P}/furniture-and-debris-pile-driveway.webp`,
    width: 141,
    height: 176,
    alt: "Pile of furniture and debris on a tarp in a residential driveway, ready for hauling",
  },
  hotTubBefore: {
    src: `${P}/hot-tub-removal-before-backyard-patio.webp`,
    width: 141,
    height: 235,
    alt: "Hot tub sitting on a circular brick-ringed patio in a backyard, before removal",
  },
  hotTubAfter: {
    src: `${P}/hot-tub-removal-after-cleared-patio.webp`,
    width: 141,
    height: 141,
    alt: "Circular brick-ringed backyard patio cleared after hot tub removal",
  },
  hotTubPergola: {
    src: `${P}/hot-tub-removal-backyard-pergola.webp`,
    width: 141,
    height: 176,
    alt: "Hot tub under a backyard pergola awaiting removal",
  },
  shedCollapsed: {
    src: `${P}/shed-removal-collapsed-shed-debris.webp`,
    width: 141,
    height: 118,
    alt: "Collapsed backyard shed with broken lumber and debris to be hauled away",
  },
  shedExterior: {
    src: `${P}/shed-removal-backyard-shed-exterior.webp`,
    width: 141,
    height: 101,
    alt: "Weathered backyard shed and debris on a residential lot",
  },
  officeFurnished: {
    src: `${P}/office-cleanout-furnished-open-office.webp`,
    width: 141,
    height: 176,
    alt: "Open commercial office with desks and chairs before a cleanout",
  },
  officeCleared: {
    src: `${P}/office-cleanout-cleared-open-office.webp`,
    width: 141,
    height: 141,
    alt: "Empty open commercial office space with carpet and ceiling lights after a cleanout",
  },
  livingRoomClutter: {
    src: `${P}/property-cleanout-living-room-clutter.webp`,
    width: 141,
    height: 235,
    alt: "Cluttered living room filled with belongings before a property cleanout",
  },
  roomClutter: {
    src: `${P}/property-cleanout-room-with-clutter.webp`,
    width: 141,
    height: 141,
    alt: "Room packed with furniture, clothing, and household items before a cleanout",
  },
  roomCleared: {
    src: `${P}/property-cleanout-room-cleared.webp`,
    width: 141,
    height: 141,
    alt: "Empty room with wood-paneled walls and a cleared floor after a cleanout",
  },
  kitchenHallway: {
    src: `${P}/property-cleanout-kitchen-hallway.webp`,
    width: 141,
    height: 141,
    alt: "Narrow kitchen and hallway filled with belongings at a residential cleanout",
  },
  emptyRoom: {
    src: `${P}/property-cleanout-empty-room.webp`,
    width: 141,
    height: 176,
    alt: "Empty interior room with a cleared floor at a residential property",
  },
  yardRvSide: {
    src: `${P}/cleared-side-yard-beside-rv.webp`,
    width: 141,
    height: 235,
    alt: "Cleared side yard and walkway beside a parked travel trailer",
  },
  yardRvCleared: {
    src: `${P}/cleared-driveway-yard-beside-rv.webp`,
    width: 141,
    height: 176,
    alt: "Cleared dirt and driveway area beside a parked travel trailer",
  },
  yardBlockWall: {
    src: `${P}/cleared-side-yard-near-block-wall.webp`,
    width: 141,
    height: 176,
    alt: "Cleared side yard next to a block wall and travel trailer",
  },
} satisfies Record<string, Photo>;

// HERO PHOTO — PENDING. The supplied SGV photos are ~141px wide and look
// pixelated when stretched full-width, and no suitable template image exists.
// When the owner provides a high-resolution original, drop it in
// /public/images/hero/ and set it here. Requirements: landscape, >= 1920x1080,
// white cargo van loaded with household junk in a residential driveway,
// natural light, no people, no third-party branding, no watermark.
// Example:
//   export const heroPhoto: Photo | null = {
//     src: "/images/hero/sgv-junk-removal-van-loaded-driveway.jpg",
//     width: 1920, height: 1080,
//     alt: "SGV Junk Removal white cargo van loaded with household junk in a driveway",
//   };
export const heroPhoto: Photo | null = null;

// Brand assets
export const brand = {
  logo: {
    src: "/images/brand/sgv-junk-removal-logo.png",
    width: 900,
    height: 301,
    alt: "SGV Junk Removal logo",
  },
  // 1200x630 social share image generated from the supplied logo (not a photo).
  ogImage: "/images/brand/og-sgv-junk-removal.png",
};

// Service card / service page photos. Freight and cargo have no supplied
// photography, so they intentionally resolve to null (the UI shows a branded
// tile instead of an unrelated or stock photo).
export const serviceImages: Record<string, Photo | null> = {
  "junk-removal": photos.vanLoaded,
  "furniture-removal": photos.furniturePile,
  "property-cleanouts": photos.livingRoomClutter,
  "office-cleanouts": photos.officeFurnished,
  "hot-tub-removal": photos.hotTubBefore,
  "shed-debris-removal": photos.shedCollapsed,
  "local-regional-freight": null,
  "cargo-commercial-deliveries": null,
};
