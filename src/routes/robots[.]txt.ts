import { createFileRoute } from "@tanstack/react-router";
import { business } from "@/lib/business";

// Generated robots.txt so the Sitemap line always matches the deployed domain.
export const Route = createFileRoute("/robots.txt")({
  server: {
    handlers: {
      GET: ({ request }: { request: Request }) => {
        const origin = business.siteUrl || new URL(request.url).origin;
        const body = `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`;
        return new Response(body, {
          headers: { "Content-Type": "text/plain" },
        });
      },
    },
  },
});
