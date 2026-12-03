import type { APIRoute } from "astro";
import { renderBlogOgJpeg } from "../../lib/blog-og";
import { getPublishedPosts } from "../../lib/blog";

export const GET: APIRoute = async () => {
    const posts = await getPublishedPosts();
    const count = posts.length === 1 ? "1 essay" : `${posts.length} essays`;
    const bytes = await renderBlogOgJpeg({
        kicker: "Engineering Notes",
        title: "How Sikemux is built, with the numbers.",
        description: "Architecture essays, security invariants, and systems notes from the engineers building Sikemux.",
        meta: `${count} · RSS · MIT Open Source`,
        pathLabel: "sikemux.com/blog",
    });

    return new Response(new Blob([bytes as BlobPart], { type: "image/jpeg" }), {
        headers: {
            "Content-Type": "image/jpeg",
            "Cache-Control": "public, max-age=31536000, immutable",
        },
    });
};
