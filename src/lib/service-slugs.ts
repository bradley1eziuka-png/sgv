// Centralized slug type for the services — used by route typing and
// by the services data module so a mistyped slug fails typecheck.

export type ServiceSlug =
  | "junk-removal"
  | "furniture-removal"
  | "property-cleanouts"
  | "office-cleanouts"
  | "hot-tub-removal"
  | "shed-debris-removal"
  | "local-regional-freight"
  | "cargo-commercial-deliveries";
