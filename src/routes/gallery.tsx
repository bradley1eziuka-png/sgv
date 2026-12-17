import { createFileRoute } from "@tanstack/react-router";
import { business } from "@/lib/business";
import { photos, type Photo } from "@/lib/images";
import { pageHead } from "@/lib/seo";
import { Reveal } from "@/components/reveal";
import { BeforeAfter } from "@/components/before-after";
import { PageHero } from "./how-it-works";

export const Route = createFileRoute("/gallery")({
  head: () =>
    pageHead({
      title: `Project Gallery | ${business.name}`,
      description: `Photos of junk removal, property cleanouts, hot tub removal, and shed debris hauling by ${business.name} in the San Gabriel Valley.`,
      path: "/gallery",
    }),
  component: Gallery,
});

// Source photos are small (~141px wide), so the grid uses compact tiles.
const grid: { photo: Photo; label: string }[] = [
  { photo: photos.vanLoaded, label: "Junk Hauling" },
  { photo: photos.furniturePile, label: "Furniture & Debris" },
  { photo: photos.livingRoomClutter, label: "Property Cleanout" },
  { photo: photos.roomClutter, label: "Property Cleanout" },
  { photo: photos.roomCleared, label: "Cleared Room" },
  { photo: photos.officeFurnished, label: "Office Cleanout" },
  { photo: photos.officeCleared, label: "Cleared Office" },
  { photo: photos.hotTubPergola, label: "Hot Tub Removal" },
  { photo: photos.shedCollapsed, label: "Shed Removal" },
  { photo: photos.shedExterior, label: "Shed & Debris" },
  { photo: photos.yardRvCleared, label: "Cleared Outdoor Space" },
  { photo: photos.yardBlockWall, label: "Cleared Outdoor Space" },
];

function Gallery() {
  return (
    <div className="overflow-x-hidden">
      <PageHero
        eyebrow="See the Difference"
        title="From Cluttered to Clear"
        text="A look at the kinds of projects we take on, from property and office cleanouts to hot tub and shed removal."
      />
      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <Reveal className="mx-auto max-w-xl">
            <BeforeAfter
              before={photos.hotTubBefore}
              after={photos.hotTubAfter}
            />
            <p className="mt-3 text-center text-xs text-muted-foreground">
              Hot tub removal: the backyard patio before and after.
            </p>
          </Reveal>
        </div>
      </section>
      <section className="bg-secondary/60 py-16 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <Reveal className="text-center">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent-ink">
              Project Gallery
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Recent Projects
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Photos from SGV Junk Removal jobs.
            </p>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {grid.map((g, i) => (
              <Reveal key={g.photo.src} delay={(i % 4) * 70}>
                <figure className="group overflow-hidden rounded-2xl border border-border bg-card shadow-[0_10px_40px_-24px_rgba(0,0,0,0.25)]">
                  <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
                    <img
                      src={g.photo.src}
                      width={g.photo.width}
                      height={g.photo.height}
                      alt={g.photo.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <figcaption className="px-4 py-3">
                    <span className="font-display text-sm font-bold text-foreground">
                      {g.label}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
