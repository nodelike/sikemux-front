import type { APIRoute, GetStaticPaths } from "astro";
import { renderBlogOgJpeg } from "../../../lib/blog-og";
import {
    estimateReadingMinutes,
    formatDate,
    getPublishedPosts,
    postCategory,
    postSlug,
    type BlogEntry,
} from "../../../lib/blog";

export const getStaticPaths: GetStaticPaths = async () => {
    const posts = await getPublishedPosts();
    return posts.map((post) => ({
        params: { slug: postSlug(post) },
        props: { post },
    }));
};

export const GET: APIRoute = async ({ props }) => {
    const { post } = props as { post: BlogEntry };
    const slug = postSlug(post);
    const minutes = estimateReadingMinutes(post);
    const bytes = await renderBlogOgJpeg({
        kicker: postCategory(post),
        title: post.data.title,
        description: post.data.description,
        meta: `${formatDate(post.data.publishedAt)} · ${minutes} min read · ${post.data.author}`,
        pathLabel: `sikemux.com/blog/${slug}`,
    });

    return new Response(new Blob([bytes as BlobPart], { type: "image/jpeg" }), {
        headers: {
            "Content-Type": "image/jpeg",
            "Cache-Control": "public, max-age=31536000, immutable",
        },
    });
};
