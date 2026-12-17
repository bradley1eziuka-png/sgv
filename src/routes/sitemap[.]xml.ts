import { createFileRoute } from "@tanstack/react-router";
import { business } from "@/lib/business";
import { services } from "@/lib/services";

// Generated sitemap. Uses VITE_SITE_URL when set, otherwise the origin the
// request came in on, so it is valid on whatever domain is deployed.
const staticPaths = [
  "/",
  "/services",
  "/how-it-works",
  "/about",
  "/gallery",
  "/contact",
];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: ({ request }: { request: Request }) => {
        const origin = business.siteUrl || new URL(request.url).origin;
        const paths = [
          ...staticPaths,
          ...services.map((s) => `/services/${s.slug}`),
        ];
        const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${origin}${p}</loc></url>`).join("\n")}
</urlset>
`;
        return new Response(body, {
          headers: { "Content-Type": "application/xml" },
        });
      },
    },
  },
});
