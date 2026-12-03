import type { APIRoute } from "astro";
import { GET as getLlmsTxt } from "./llms.txt";
import { formatIsoDate, getPublishedPosts, postPath } from "../lib/blog";

export const GET: APIRoute = async (context) => {
    const base = context.site ?? new URL("https://sikemux.com");
    const url = (path: string) => new URL(path, base).href;
    const [summaryRes, posts] = await Promise.all([getLlmsTxt(context), getPublishedPosts()]);
    const summary = await summaryRes.text();

    const articles = posts
        .map((post) => {
            const fullUrl = url(postPath(post));
            const published = formatIsoDate(post.data.publishedAt);
            const updated = formatIsoDate(post.data.updatedAt ?? post.data.publishedAt);
            const faqBlock =
                post.data.faq && post.data.faq.length > 0
                    ? [
                          "",
                          "### Frequently Asked Questions",
                          "",
                          ...post.data.faq.map((entry) => `**${entry.question}**\n\n${entry.answer}`),
                      ].join("\n\n")
                    : "";

            return [
                "---",
                "",
                `## ${post.data.title}`,
                "",
                `- URL: ${fullUrl}`,
                `- Published: ${published}`,
                `- Updated: ${updated}`,
                `- Author: ${post.data.author}`,
                ...(post.data.tags.length > 0 ? [`- Tags: ${post.data.tags.join(", ")}`] : []),
                "",
                (post.body ?? "").trim(),
                faqBlock,
            ]
                .filter((line) => line !== undefined)
                .join("\n");
        })
        .join("\n\n");

    const body = `${summary.trim()}\n\n# Full Engineering Blog Corpus\n\n${articles}\n`;
    return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
