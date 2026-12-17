import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Phone,
  ArrowRight,
  CalendarClock,
  Dumbbell,
  Building2,
  ClipboardList,
  Truck,
  Check,
  Zap,
  ShieldCheck,
  BadgeCheck,
} from "lucide-react";
import { business } from "@/lib/business";
import { services } from "@/lib/services";
import { heroPhoto, photos } from "@/lib/images";
import { pageHead } from "@/lib/seo";
import { ServiceMedia } from "@/components/service-media";
import { EstimateForm } from "@/components/estimate-form";
import { Reveal } from "@/components/reveal";
import { BeforeAfter } from "@/components/before-after";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      title: `Junk Removal in the San Gabriel Valley | ${business.name}`,
      description: `${business.name} provides fast, reliable junk removal and cleanout services for homes and businesses in the San Gabriel Valley, plus local and regional freight and commercial deliveries. Call ${business.phone}.`,
      path: "/",
    }),
  component: Index,
});

const benefits = [
  { icon: Zap, label: "Fast & Reliable" },
  { icon: Dumbbell, label: "Heavy Lifting Handled" },
  { icon: Building2, label: "Residential & Commercial" },
];

const trustStrip = [
  {
    icon: ClipboardList,
    title: "Easy Quote Requests",
    text: "Share a few details or give us a call to get started.",
  },
  {
    icon: CalendarClock,
    title: "Convenient Scheduling",
    text: "We'll work with you to find a pickup time.",
  },
  {
    icon: Dumbbell,
    title: "Heavy Lifting Made Simple",
    text: "We load and haul it all away — you don't lift a thing.",
  },
  {
    icon: Building2,
    title: "Home & Business Cleanouts",
    text: "From a single room to a whole property or office.",
  },
];

const steps = [
  {
    n: "01",
    title: "Tell Us What Needs to Go",
    text: "Request a quote and share a few details about the items or space you need cleared.",
  },
  {
    n: "02",
    title: "Schedule Your Pickup",
    text: "Go over the job with us and arrange a convenient pickup time.",
  },
  {
    n: "03",
    title: "Enjoy Your Space Again",
    text: "We load up and haul away the junk so you can enjoy a cleaner, more usable space.",
  },
];

function Index() {
  return (
    <div className="overflow-x-hidden">
      <Hero />
      <TrustStrip />
      <ServicesSection />
      <HowItWorks />
      <GallerySection />
      <WhyChooseUs />
      <ReviewsSection />
      <FAQSection />
      <FinalCTA />
      <ContactSection />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-charcoal">
      {/* Hero background: full-bleed photo (see heroPhoto in lib/images.ts) under a charcoal-to-black
          overlay. Until a high-resolution photo is supplied, only the charcoal gradient renders. */}
      <div className="absolute inset-0 -z-10" aria-hidden>
        {heroPhoto && (
          <img
            src={heroPhoto.src}
            width={heroPhoto.width}
            height={heroPhoto.height}
            alt=""
            fetchPriority="high"
            className="h-full w-full object-cover object-[50%_60%] md:object-[50%_55%] lg:object-[50%_60%]"
          />
        )}
        <div
          className={
            heroPhoto
              ? "absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/75 to-black/90"
              : "absolute inset-0 bg-gradient-to-b from-charcoal via-charcoal to-black"
          }
        />
      </div>

      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-8 px-4 py-10 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-16">
        {/* Left */}
        <div className="lg:col-span-7">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/15 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
              <Truck className="h-3.5 w-3.5" /> Junk Removal · Freight ·
              Deliveries
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.04] tracking-tight text-primary-foreground sm:text-5xl lg:text-[3.6rem]">
              Professional Junk Removal in the{" "}
              <span className="text-accent">San Gabriel Valley</span>
            </h1>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-2 font-display text-2xl font-bold text-accent sm:text-3xl">
              {business.tagline}
            </p>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-primary-foreground/85">
              {business.name} provides fast, reliable hauling and cleanout
              services for residential and commercial customers. From unwanted
              furniture and clutter to larger property cleanouts, we make
              clearing your space simple.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#estimate"
                className="btn-accent inline-flex items-center gap-2 px-6 py-3.5 text-sm"
              >
                {business.quoteLabel}{" "}
                <ArrowRight className="h-4 w-4" strokeWidth={2.6} />
              </a>
              <a
                href={business.phoneHref}
                className="inline-flex items-center gap-2 rounded-xl border border-primary-foreground/25 bg-primary-foreground/10 px-6 py-3.5 text-sm font-bold text-primary-foreground backdrop-blur transition-colors hover:bg-primary-foreground/20"
              >
                <Phone className="h-4 w-4" strokeWidth={2.6} /> Call{" "}
                {business.phone}
              </a>
            </div>
          </Reveal>
          <Reveal delay={240}>
            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
              {benefits.map((b) => (
                <li
                  key={b.label}
                  className="flex items-center gap-2 text-sm font-semibold text-primary-foreground/90"
                >
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-accent/20 text-accent">
                    <b.icon className="h-4 w-4" strokeWidth={2.4} />
                  </span>
                  {b.label}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Right — form */}
        <div className="lg:col-span-5" id="estimate">
          <Reveal delay={120} className="lg:pl-2">
            <EstimateForm variant="hero" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function TrustStrip() {
  return (
    <section className="border-b border-border bg-card">
      <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-px overflow-hidden px-0 sm:grid-cols-4 lg:px-8">
        {trustStrip.map((t) => (
          <div
            key={t.title}
            className="flex items-start gap-3 px-4 py-6 lg:px-6 lg:py-7"
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent/15 text-accent-ink">
              <t.icon className="h-5 w-5" strokeWidth={2.2} />
            </span>
            <div>
              <p className="text-sm font-bold text-foreground">{t.title}</p>
              <p className="mt-0.5 text-xs leading-snug text-muted-foreground">
                {t.text}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent-ink">
            What We Remove
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Junk Removal Services Made Simple
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            From bulky furniture to full-property cleanouts, plus local freight
            and commercial deliveries — get the help you need to clear your
            space and keep things moving.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={i * 60} as="article">
              <Link
                to="/services/$slug"
                params={{ slug: s.slug }}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-[0_8px_30px_-18px_rgba(0,0,0,0.25)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_-24px_rgba(0,0,0,0.35)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
                  <ServiceMedia
                    service={s}
                    className="transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-lg font-bold text-foreground">
                    {s.title}
                  </h3>
                  <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {s.short}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent-ink">
                    Learn More{" "}
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      strokeWidth={2.4}
                    />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="bg-secondary/60 py-16 lg:py-24">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent-ink">
            Our Process
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Junk Removal in Three Easy Steps
          </h2>
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 80}>
              <div className="relative h-full rounded-2xl border border-border bg-card p-7 shadow-[0_8px_30px_-20px_rgba(0,0,0,0.2)]">
                <span className="font-display text-5xl font-extrabold text-primary/15">
                  {s.n}
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-foreground">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {s.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10 text-center">
          <a
            href="#estimate"
            className="btn-accent inline-flex items-center gap-2 px-6 py-3.5 text-sm"
          >
            {business.quoteLabel}{" "}
            <ArrowRight className="h-4 w-4" strokeWidth={2.6} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function GallerySection() {
  return (
    <section className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent-ink">
            See the Difference
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            From Cluttered to Clear
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            A hot tub removal from a backyard patio, photographed before and
            after.
          </p>
        </Reveal>

        <Reveal className="mx-auto mt-10 max-w-xl">
          <BeforeAfter
            before={photos.hotTubBefore}
            after={photos.hotTubAfter}
          />
        </Reveal>

        <Reveal className="mt-6 flex justify-center">
          <Link
            to="/gallery"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-ink hover:underline"
          >
            View the full gallery{" "}
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.4} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  const perks = [
    "Fast, Reliable Service",
    "Straightforward Communication",
    "Heavy Lifting Handled",
    "Residential & Commercial Projects",
  ];
  // Real project photos at their native small size (never stretched to full width).
  const mosaic = [
    photos.vanLoaded,
    photos.officeCleared,
    photos.livingRoomClutter,
    photos.shedCollapsed,
  ];
  return (
    <section className="bg-primary py-16 text-primary-foreground lg:py-24">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-10 px-4 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <Reveal>
          <div className="grid aspect-[4/3] grid-cols-2 grid-rows-2 gap-2 overflow-hidden rounded-3xl border border-primary-foreground/15 bg-primary-foreground/10 p-2 shadow-[0_30px_70px_-30px_rgba(0,0,0,0.5)]">
            {mosaic.map((m) => (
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
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
            Why Choose Us
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Less Clutter. Less Stress. More Space.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-primary-foreground/80">
            Removing unwanted junk shouldn't have to be complicated. Whether
            you're clearing out a room, replacing old furniture, or preparing a
            property or office for its next chapter, we're here to help make the
            process easier.
          </p>
          <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {perks.map((p) => (
              <li
                key={p}
                className="flex items-center gap-2.5 rounded-xl bg-primary-foreground/10 px-3.5 py-3 text-sm font-semibold"
              >
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground">
                  <Check className="h-3.5 w-3.5" strokeWidth={2.6} />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-7">
            <a
              href="#estimate"
              className="btn-accent inline-flex items-center gap-2 px-6 py-3.5 text-sm"
            >
              {business.quoteLabel}{" "}
              <ArrowRight className="h-4 w-4" strokeWidth={2.6} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const pillars = [
  {
    icon: Zap,
    title: "Fast",
    text: "Tell us what you need and we'll work with you to get it handled quickly.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable",
    text: "Clear communication and dependable service from your first call to the last load.",
  },
  {
    icon: BadgeCheck,
    title: "Professional",
    text: "A professional approach on every job, with the heavy lifting handled for you.",
  },
];

function ReviewsSection() {
  return (
    <section className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent-ink">
            Our Approach
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Fast. Reliable. Professional.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            That's how we want every {business.name} job to feel, whether it's a
            single couch, an office cleanout, or a freight run.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 80}>
              <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-[0_8px_30px_-20px_rgba(0,0,0,0.2)]">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/15 text-accent-ink">
                  <p.icon className="h-5 w-5" strokeWidth={2.2} />
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-foreground">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {p.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const faqs = [
  {
    q: "What types of junk can you remove?",
    a: "We remove furniture, household clutter, and similar bulky items, along with items from property, office, hot tub, and shed cleanouts. If you have something unusual or potentially hazardous, call ahead and we'll tell you whether we can take it.",
  },
  {
    q: "Do I need to move the items outside?",
    a: "Usually not. Tell us where the items are when you request a quote and we'll confirm access and what's needed.",
  },
  {
    q: "How does junk removal pricing work?",
    a: "Pricing depends on the type and amount of items and the details of the job. Call us or send a quote request with a few details and we'll get back to you.",
  },
  {
    q: "Can you remove large furniture and bulky items?",
    a: "Yes. We haul away couches, mattresses, tables, dressers, hot tubs, and other bulky items. Let us know what you have so we can plan the job.",
  },
  {
    q: "Do you offer full property cleanouts?",
    a: "Yes. We clear homes, rentals, vacant properties, and offices, from a single room to an entire property.",
  },
  {
    q: "Do you also handle freight and deliveries?",
    a: "Yes. Along with junk removal, we offer local and regional freight and cargo and commercial deliveries. Call us with your load size and route to talk through the details.",
  },
  {
    q: "How do I schedule a pickup?",
    a: "Request a quote through the form on this page or call us directly. We'll help you arrange a convenient time.",
  },
  {
    q: "What happens to the junk after pickup?",
    a: "We haul it away. If you have questions about disposal, recycling, or donation for your items, ask when you request a quote.",
  },
];

function FAQSection() {
  return (
    <section className="bg-secondary/60 py-16 lg:py-24">
      <div className="mx-auto max-w-3xl px-4 lg:px-8">
        <Reveal className="text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent-ink">
            Frequently Asked Questions
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Answers to Common Questions
          </h2>
        </Reveal>
        <div className="mt-10 space-y-3">
          {faqs.map((f, i) => (
            <Reveal key={i} delay={i * 40}>
              <details className="group rounded-xl border border-border bg-card p-5 transition-colors open:shadow-[0_10px_30px_-22px_rgba(0,0,0,0.3)]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-semibold text-foreground">
                  {f.q}
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-secondary text-accent-ink transition-transform group-open:rotate-45">
                    <span className="text-lg leading-none">+</span>
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {f.a}
                </p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-primary py-16 text-primary-foreground lg:py-20">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary via-primary to-electric/60" />
      <div className="mx-auto max-w-3xl px-4 text-center lg:px-8">
        <Reveal>
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Ready to Get Rid of That Junk?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-primary-foreground/85">
            Take the first step toward a cleaner, clutter-free space. Tell us
            what needs to go and request your quote today.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a
              href="#estimate"
              className="btn-accent inline-flex items-center gap-2 px-6 py-3.5 text-sm"
            >
              {business.quoteLabel}{" "}
              <ArrowRight className="h-4 w-4" strokeWidth={2.6} />
            </a>
            <a
              href={business.phoneHref}
              className="inline-flex items-center gap-2 rounded-xl border border-primary-foreground/30 bg-primary-foreground/10 px-6 py-3.5 text-sm font-bold text-primary-foreground backdrop-blur transition-colors hover:bg-primary-foreground/20"
            >
              <Phone className="h-4 w-4" strokeWidth={2.6} /> Call{" "}
              {business.phone}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section className="bg-background py-16 lg:py-24" id="contact-estimate">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent-ink">
              Contact
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Let's Get That Junk Out of Your Way
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Ready to reclaim your space? Request a quote or give us a call and
              we'll help you figure out exactly what you need.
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
              <p className="px-1 text-xs leading-relaxed text-muted-foreground">
                Serving the {business.serviceArea}. Reach out and we'll help you
                get started.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <EstimateForm
              title="Request Your Quote"
              subtitle="Tell us what you need and we'll help you take the next step."
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
