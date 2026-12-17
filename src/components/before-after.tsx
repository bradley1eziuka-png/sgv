// True side-by-side before/after layout. Only use this for photos that are
// verifiably of the same project. Source photos are low resolution, so keep
// the container narrow (max-w-xl) to avoid stretching them.
import type { Photo } from "@/lib/images";

export function BeforeAfter({
  before,
  after,
  beforeLabel = "Before",
  afterLabel = "After",
}: {
  before: Photo;
  after: Photo;
  beforeLabel?: string;
  afterLabel?: string;
}) {
  return (
    <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-border bg-secondary shadow-[0_18px_50px_-28px_rgba(0,0,0,0.35)] md:grid-cols-2">
      <figure className="relative aspect-[16/10] overflow-hidden bg-secondary md:aspect-[5/4] md:border-r md:border-border">
        <img
          src={before.src}
          width={before.width}
          height={before.height}
          alt={before.alt}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <span className="absolute left-3 top-3 rounded-full bg-foreground/85 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-background backdrop-blur">
          {beforeLabel}
        </span>
      </figure>
      <figure className="relative aspect-[16/10] overflow-hidden border-t border-border bg-secondary md:aspect-[5/4] md:border-t-0">
        <img
          src={after.src}
          width={after.width}
          height={after.height}
          alt={after.alt}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <span className="absolute left-3 top-3 rounded-full bg-accent px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-accent-foreground">
          {afterLabel}
        </span>
      </figure>
    </div>
  );
}
