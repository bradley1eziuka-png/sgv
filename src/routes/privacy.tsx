import { createFileRoute } from "@tanstack/react-router";
import { business } from "@/lib/business";
import { PageHero } from "./how-it-works";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: () =>
    pageHead({
      title: `Privacy Policy | ${business.name}`,
      description: `Privacy Policy for ${business.name}.`,
      path: "/privacy",
    }),
  component: Privacy,
});

function Privacy() {
  return (
    <div className="overflow-x-hidden">
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        text={`How ${business.name} handles your information.`}
      />
      <section className="bg-background py-16 lg:py-24">
        <div className="prose-muted mx-auto max-w-3xl space-y-6 px-4 text-sm leading-relaxed text-muted-foreground lg:px-8">
          <p>
            This privacy policy explains how {business.name} collects, uses, and
            protects information you provide through this website.
          </p>
          <Block title="Information We Collect">
            When you request a quote or contact us, we may collect your name,
            phone number, and details about the items, space, or delivery you
            need help with. We collect only what's needed to respond and
            schedule service.
          </Block>
          <Block title="How We Use Information">
            We use the information you share to respond to quote requests,
            schedule pickups and deliveries, and communicate with you about your
            service. We do not sell your information.
          </Block>
          <Block title="Cookies & Analytics">
            This site does not currently use advertising trackers. If we add
            analytics or similar tools, we will update this policy.
          </Block>
          <Block title="Your Choices">
            You may decline to provide information, though that may limit our
            ability to schedule service. Contact us to request updates or
            removal of your information.
          </Block>
          <Block title="Contact">
            Questions about this policy? Call us at{" "}
            <a
              href={business.phoneHref}
              className="font-semibold text-accent-ink"
            >
              {business.phone}
            </a>
            .
          </Block>
        </div>
      </section>
    </div>
  );
}

function Block({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2 className="font-display text-lg font-bold text-foreground">
        {title}
      </h2>
      <p className="mt-2">{children}</p>
    </div>
  );
}
