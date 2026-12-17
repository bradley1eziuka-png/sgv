import { Link } from "@tanstack/react-router";
import { Phone, MapPin } from "lucide-react";
import { business } from "@/lib/business";
import { brand } from "@/lib/images";
import { services } from "@/lib/services";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-[1400px] px-4 py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-4">
            <Link
              to="/"
              className="flex items-center gap-2.5"
              aria-label={`${business.name} home`}
            >
              {/* The logo's navy lettering needs a light backing on the navy footer. */}
              <span className="rounded-xl bg-white px-3 py-2 shadow-sm">
                <img
                  src={brand.logo.src}
                  width={brand.logo.width}
                  height={brand.logo.height}
                  alt=""
                  loading="lazy"
                  className="h-11 w-auto"
                />
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-primary-foreground/70">
              Fast, reliable, professional junk removal for homes and businesses
              in the San Gabriel Valley, plus local and regional freight and
              commercial deliveries.
            </p>
            <div className="mt-5 flex items-center gap-2 text-sm font-semibold">
              <Phone className="h-4 w-4 text-accent" strokeWidth={2.4} />
              <a
                href={business.phoneHref}
                className="text-primary-foreground hover:text-accent transition-colors"
              >
                {business.phone}
              </a>
            </div>
            <p className="mt-3 flex items-center gap-1.5 text-xs text-primary-foreground/55">
              <MapPin className="h-3.5 w-3.5 text-accent" strokeWidth={2.4} />
              {business.serviceArea}
            </p>
          </div>

          {/* Services */}
          <div className="md:col-span-3">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary-foreground/50">
              Services
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2.5">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    to="/services/$slug"
                    params={{ slug: s.slug }}
                    className="text-sm text-primary-foreground/80 transition-colors hover:text-accent"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="md:col-span-2">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary-foreground/50">
              Company
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2.5">
              <li>
                <Link
                  to="/how-it-works"
                  className="text-sm text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  How It Works
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-sm text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  to="/gallery"
                  className="text-sm text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  Gallery
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-sm text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="md:col-span-3">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary-foreground/50">
              Legal
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2.5">
              <li>
                <Link
                  to="/privacy"
                  className="text-sm text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms"
                  className="text-sm text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
            <Link
              to="/contact"
              className="btn-accent mt-5 inline-flex items-center justify-center px-4 py-2.5 text-sm"
            >
              {business.quoteLabel}
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-primary-foreground/15 pt-6 text-xs text-primary-foreground/55 sm:flex-row sm:items-center">
          <p>
            © {year} {business.name}. All rights reserved.
          </p>
          <p>Junk removal · Freight · Commercial deliveries</p>
        </div>
      </div>
    </footer>
  );
}
