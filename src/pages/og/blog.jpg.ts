import type { APIRoute } from "astro";
import { renderBlogIndexOg, splitTitle } from "../../lib/blog-og";
import { formatDate, getPublishedPosts } from "../../lib/blog";

export const GET: APIRoute = async () => {
    const posts = await getPublishedPosts();
    const count = posts.length === 1 ? "1 essay" : `${posts.length} essays`;
    const bytes = await renderBlogIndexOg({
        eyebrow: "Engineering notes",
        title: "Sikemux Engineering",
        deck: "How Sikemux is built, with the numbers.",
        entries: posts.map((post) => ({
            title: splitTitle(post.data.title).headline,
            date: formatDate(post.data.publishedAt),
        })),
        meta: `${count} · RSS`,
        pathLabel: "sikemux.com/blog",
    });

    return new Response(new Blob([bytes as BlobPart], { type: "image/jpeg" }), {
        headers: {
            "Content-Type": "image/jpeg",
            "Cache-Control": "public, max-age=31536000, immutable",
        },
    });
};
