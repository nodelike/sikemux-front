import { drawCard } from "./share-card/card";

/** What a blog page's share picture route answers with. */
export const blogCard = async (id: string, title: string, author: string): Promise<Response> =>
    new Response(await drawCard({ id, title, author, kind: "Blog" }), { headers: { "Content-Type": "image/jpeg" } });
