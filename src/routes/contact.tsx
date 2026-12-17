import { createFileRoute } from "@tanstack/react-router";
import { Phone, MapPin, Truck } from "lucide-react";
import { business } from "@/lib/business";
import { Reveal } from "@/components/reveal";
import { EstimateForm } from "@/components/estimate-form";
import { PageHero } from "./how-it-works";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead({
      title: `Contact & Request a Quote | ${business.name}`,
      description: `Request a junk removal quote from ${business.name} in the San Gabriel Valley. Call ${business.phone} or send your details and we'll help you get started.`,
      path: "/contact",
    }),
  component: Contact,
});

function Contact() {
  return (
    <div className="overflow-x-hidden">
      <PageHero
        eyebrow="Contact"
        title="Let's Get That Junk Out of Your Way"
        text={`Ready to reclaim your space? Request a quote from ${business.name} or give us a call. We'll help you figure out exactly what you need.`}
      />
      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-start gap-10 px-4 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <Reveal>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent-ink">
              How to Reach Us
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Request service in two ways
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Choose whatever's easiest — submit the form and we'll follow up,
              or call us directly to talk it through.
            </p>
            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-4">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-accent/15 text-accent-ink">
                  <Phone className="h-5 w-5" strokeWidth={2.2} />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Call us
                  </p>
                  <a
                    href={business.phoneHref}
                    className="text-base font-bold text-foreground hover:text-accent"
                  >
                    {business.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-4">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-accent/15 text-accent-ink">
                  <MapPin className="h-5 w-5" strokeWidth={2.2} />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Service area
                  </p>
                  <p className="text-base font-bold text-foreground">
                    {business.serviceArea}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-4">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-accent/15 text-accent-ink">
                  <Truck className="h-5 w-5" strokeWidth={2.2} />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    What we do
                  </p>
                  <p className="text-base font-bold text-foreground">
                    Junk removal, freight &amp; commercial deliveries
                  </p>
                </div>
              </div>
            </div>
            <p className="mt-5 px-1 text-xs leading-relaxed text-muted-foreground">
              Note: {business.name} comes to you. We'll confirm access details
              when you reach out.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <EstimateForm
              title="Request Your Quote"
              subtitle="Tell us what you need and we'll help you take the next step."
            />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
