import type { APIRoute, GetStaticPaths } from "astro";
import { renderBlogPostOg, splitTitle } from "../../../lib/blog-og";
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

const firstSentence = (text: string): string =>
    /^.*?(?:[.!?](?=\s|$)|$)/.exec(text.trim())?.[0].trim() ?? text;

export const GET: APIRoute = async ({ props }) => {
    const { post } = props as { post: BlogEntry };
    const { headline, aside } = splitTitle(post.data.title);
    const category = postCategory(post);
    const eyebrow = category.toLowerCase() === "engineering" ? "Engineering" : `Engineering · ${category}`;
    const bytes = await renderBlogPostOg({
        eyebrow,
        title: headline,
        highlight: post.data.titleHighlight,
        deck: post.data.ogDeck ?? aside ?? firstSentence(post.data.description),
        date: formatDate(post.data.publishedAt),
        meta: `${estimateReadingMinutes(post)} min read · ${post.data.author}`,
        pathLabel: "sikemux.com/blog",
    });

    return new Response(new Blob([bytes as BlobPart], { type: "image/jpeg" }), {
        headers: {
            "Content-Type": "image/jpeg",
            "Cache-Control": "public, max-age=31536000, immutable",
        },
    });
};
