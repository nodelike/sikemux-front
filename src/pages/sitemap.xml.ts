import type { APIRoute } from "astro";
import { AGENTS, agentPath } from "../lib/agents";
import { COMPARISONS, comparisonPath } from "../lib/comparisons";
import { GUIDES, guidePath } from "../lib/guides";
import { LANGUAGES } from "../i18n";
import { formatIsoDate, getPublishedPosts, postPath } from "../lib/blog";

interface SitemapEntry {
    path: string;
    lastmod: string;
    alternates?: Array<{ hreflang: string; path: string }>;
}

export const GET: APIRoute = async ({ site }) => {
    const base = site ?? new URL("https://sikemux.com");
    const today = formatIsoDate(new Date());
    const posts = await getPublishedPosts();

    const homeAlternates = [
        ...LANGUAGES.map((language) => ({ hreflang: language.lang, path: language.root })),
        { hreflang: "x-default", path: "/" },
    ];

    const latestPostDate = posts[0]
        ? formatIsoDate(posts[0].data.updatedAt ?? posts[0].data.publishedAt)
        : today;

    const entries: SitemapEntry[] = [
        ...LANGUAGES.map((language) => ({
            path: language.root,
            lastmod: today,
            alternates: homeAlternates,
        })),
        { path: "/blog", lastmod: latestPostDate },
        ...posts.map((post) => ({
            path: postPath(post),
            lastmod: formatIsoDate(post.data.updatedAt ?? post.data.publishedAt),
        })),
        ...[
            ...GUIDES.map(guidePath),
            "/themes",
            "/phone",
            "/changelog",
            "/agents",
            ...AGENTS.map(agentPath),
            "/mods",
            "/vs",
            ...COMPARISONS.map(comparisonPath),
            "/brand",
            "/privacy",
            "/terms",
            "/refunds",
            "/code-signing-policy",
        ].map((path) => ({ path, lastmod: today })),
    ];

    const urls = entries
        .map((entry) => {
            const loc = new URL(entry.path, base).href;
            const links = (entry.alternates ?? [])
                .map(
                    (alt) =>
                        `    <xhtml:link rel="alternate" hreflang="${alt.hreflang}" href="${new URL(alt.path, base).href}" />`,
                )
                .join("\n");
            return links
                ? `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${entry.lastmod}</lastmod>\n${links}\n  </url>`
                : `  <url><loc>${loc}</loc><lastmod>${entry.lastmod}</lastmod></url>`;
        })
        .join("\n");

    const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;
    return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
