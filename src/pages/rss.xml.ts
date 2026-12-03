import type { APIRoute } from "astro";
import { getPublishedPosts, postCategory, postPath } from "../lib/blog";

const escapeXml = (value: string): string =>
    value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&apos;");

export const GET: APIRoute = async ({ site }) => {
    const base = (site ?? new URL("https://sikemux.com")).href.replace(/\/$/, "");
    const posts = await getPublishedPosts();
    const lastBuildDate = (posts[0]?.data.updatedAt ?? posts[0]?.data.publishedAt ?? new Date()).toUTCString();

    const items = posts
        .map((post) => {
            const url = `${base}${postPath(post)}`;
            const pubDate = post.data.publishedAt.toUTCString();
            const seen = new Set<string>();
            const categories = [postCategory(post), ...post.data.tags]
                .filter((value) => {
                    const key = value.toLowerCase();
                    if (seen.has(key)) return false;
                    seen.add(key);
                    return true;
                })
                .map((tag) => `            <category>${escapeXml(tag)}</category>`)
                .join("\n");

            return [
                "        <item>",
                `            <title>${escapeXml(post.data.title)}</title>`,
                `            <link>${escapeXml(url)}</link>`,
                `            <guid isPermaLink="true">${escapeXml(url)}</guid>`,
                `            <pubDate>${pubDate}</pubDate>`,
                `            <description>${escapeXml(post.data.description)}</description>`,
                categories,
                "        </item>",
            ]
                .filter(Boolean)
                .join("\n");
        })
        .join("\n");

    const xml = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
        "    <channel>",
        "        <title>Sikemux Engineering Blog</title>",
        `        <link>${base}/blog</link>`,
        "        <description>Architecture essays, security invariants, and systems notes from the engineers building Sikemux.</description>",
        "        <language>en-us</language>",
        `        <lastBuildDate>${lastBuildDate}</lastBuildDate>`,
        `        <atom:link href="${base}/rss.xml" rel="self" type="application/rss+xml" />`,
        items,
        "    </channel>",
        "</rss>",
        "",
    ].join("\n");

    return new Response(xml, {
        headers: {
            "Content-Type": "application/rss+xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
        },
    });
};
