import type { APIRoute } from "astro";
import { blogCard } from "../../lib/blog-og";

export const GET: APIRoute = () => blogCard("blog", "How Sikemux is built, with the numbers.", "Sikemux Engineering");
