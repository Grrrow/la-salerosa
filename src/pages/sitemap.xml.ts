import type { APIRoute } from "astro";

export const GET: APIRoute = () => {
	const siteUrl = (
		import.meta.env.PUBLIC_SITE_URL || "https://www.marmoransoprano.com/lasalerosa"
	).replace(/\/$/, "");
	const en = `${siteUrl}/en`;
	const alternates = `
    <xhtml:link rel="alternate" hreflang="es" href="${siteUrl}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${en}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${siteUrl}"/>`;
	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${siteUrl}</loc>
    <lastmod>2026-12-22</lastmod>${alternates}
    <image:image>
      <image:loc>${siteUrl}/images/cover-1800.jpg</image:loc>
    </image:image>
    <image:image>
      <image:loc>${siteUrl}/portada-la-salerosa-desktop.jpg</image:loc>
    </image:image>
  </url>
  <url>
    <loc>${en}</loc>
    <lastmod>2026-12-22</lastmod>${alternates}
  </url>
</urlset>`;

	return new Response(xml, {
		headers: {
			"Content-Type": "application/xml; charset=utf-8",
		},
	});
};
