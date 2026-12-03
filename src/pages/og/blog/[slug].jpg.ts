import type { APIRoute, GetStaticPaths } from "astro";
import { blogCard } from "../../../lib/blog-og";
import { getPublishedPosts, postSlug, type BlogEntry } from "../../../lib/blog";

export const getStaticPaths: GetStaticPaths = async () => {
    const posts = await getPublishedPosts();
    return posts.map((post) => ({
        params: { slug: postSlug(post) },
        props: { post },
    }));
};

export const GET: APIRoute = ({ props }) => {
    const { post } = props as { post: BlogEntry };
    return blogCard(`blog/${postSlug(post)}`, post.data.title, post.data.author);
};
