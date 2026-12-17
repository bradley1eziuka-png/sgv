import { Truck, PackageCheck } from "lucide-react";
import { serviceImages } from "@/lib/images";
import type { Service } from "@/lib/services";

/**
 * Service image slot. Uses authentic SGV project photography where we have
 * it; services without supplied photos (freight, cargo) get a branded tile
 * instead of an unrelated or stock image.
 *
 * Source photos are ~141px wide, so `contain` mode (service detail page) caps
 * the rendered size instead of stretching them.
 */
export function ServiceMedia({
  service,
  mode = "cover",
  className = "",
}: {
  service: Pick<Service, "slug" | "title">;
  mode?: "cover" | "contain";
  className?: string;
}) {
  const photo = serviceImages[service.slug];

  if (!photo) {
    const Icon =
      service.slug === "local-regional-freight" ? Truck : PackageCheck;
    return (
      <div
        role="img"
        aria-label={service.title}
        className={[
          "grid h-full w-full place-items-center bg-gradient-to-br from-primary via-primary to-electric",
          className,
        ].join(" ")}
      >
        <span className="grid h-16 w-16 place-items-center rounded-2xl bg-accent text-accent-foreground shadow-lg">
          <Icon className="h-8 w-8" strokeWidth={2.2} />
        </span>
      </div>
    );
  }

  if (mode === "contain") {
    return (
      <div className="grid h-full w-full place-items-center bg-secondary">
        <img
          src={photo.src}
          width={photo.width}
          height={photo.height}
          alt={photo.alt}
          loading="lazy"
          className={[
            "max-h-[320px] w-auto max-w-full rounded-lg object-contain",
            className,
          ].join(" ")}
        />
      </div>
    );
  }

  return (
    <img
      src={photo.src}
      width={photo.width}
      height={photo.height}
      alt={photo.alt}
      loading="lazy"
      className={["h-full w-full object-cover", className].join(" ")}
    />
  );
}
