import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Phone,
  Building2,
  CalendarClock,
  Dumbbell,
  MessagesSquare,
  Truck,
} from "lucide-react";
import { business } from "@/lib/business";
import { photos } from "@/lib/images";
import { pageHead } from "@/lib/seo";
import { Reveal } from "@/components/reveal";
import { PageHero } from "./how-it-works";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead({
      title: `About ${business.name} | San Gabriel Valley Junk Removal`,
      description: `Learn about ${business.name}: fast, reliable, professional junk removal, freight, and commercial deliveries for homes and businesses in the San Gabriel Valley.`,
      path: "/about",
    }),
  component: About,
});

const perks = [
  {
    icon: MessagesSquare,
    title: "Straightforward Communication",
    text: "Clear answers and honest guidance from the first call to the last load.",
  },
  {
    icon: CalendarClock,
    title: "Fast, Reliable Service",
    text: "We work with you to find a pickup time and show up ready to work.",
  },
  {
    icon: Dumbbell,
    title: "Heavy Lifting Handled",
    text: "We carry, load, and haul it all away so you don't have to.",
  },
  {
    icon: Building2,
    title: "Residential & Commercial",
    text: "From a single room to whole properties and offices, we scale to the job.",
  },
];

function About() {
  return (
    <div className="overflow-x-hidden">
      <PageHero
        eyebrow="About Us"
        title={`Meet ${business.name}`}
        text={`${business.name} is a junk removal and hauling business serving homeowners, property managers, and businesses in the San Gabriel Valley. We also offer local and regional freight and commercial deliveries.`}
      />
      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-10 px-4 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <Reveal>
            <div className="grid aspect-[4/3] grid-cols-2 grid-rows-2 gap-2 overflow-hidden rounded-3xl border border-border bg-secondary p-2 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.4)]">
              {[
                photos.vanLoaded,
                photos.officeCleared,
                photos.hotTubBefore,
                photos.shedCollapsed,
              ].map((m) => (
                <img
                  key={m.src}
                  src={m.src}
                  width={m.width}
                  height={m.height}
                  alt={m.alt}
                  loading="lazy"
                  className="h-full w-full rounded-2xl object-cover"
                />
              ))}
            </div>
          </Reveal>
          <Reveal delay={120}>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-accent-ink">
              <Truck className="h-3.5 w-3.5" /> Our Approach
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Less Clutter. Less Stress. More Space.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Removing unwanted junk shouldn't be a chore you dread. Whether
              you're clearing out a room, replacing old furniture, or preparing
              a property or office for its next chapter, we're here to make junk
              removal easy. Our goal is simple: be fast, be reliable, and be
              professional on every job.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="btn-accent inline-flex items-center gap-2 px-6 py-3.5 text-sm"
              >
                {business.quoteLabel}{" "}
                <ArrowRight className="h-4 w-4" strokeWidth={2.6} />
              </Link>
              <a
                href={business.phoneHref}
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-6 py-3.5 text-sm font-bold text-foreground transition-colors hover:bg-secondary"
              >
                <Phone className="h-4 w-4 text-accent-ink" strokeWidth={2.4} />{" "}
                {business.phone}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="bg-secondary/60 py-16 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <Reveal className="text-center">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent-ink">
              What You Can Expect
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              How we work
            </h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {perks.map((p, i) => (
              <Reveal key={p.title} delay={i * 70}>
                <div className="h-full rounded-2xl border border-border bg-card p-6 shadow-[0_10px_40px_-24px_rgba(0,0,0,0.2)]">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/15 text-accent-ink">
                    <p.icon className="h-5 w-5" strokeWidth={2.2} />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-foreground">
                    {p.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {p.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
