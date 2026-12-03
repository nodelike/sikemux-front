import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
    schema: z.object({
        title: z.string(),
        seoTitle: z.string().optional(),
        titleHighlight: z.string().optional(),
        ogDeck: z.string().optional(),
        description: z.string(),
        slug: z.string().optional(),
        publishedAt: z.coerce.date(),
        updatedAt: z.coerce.date().optional(),
        author: z.string().default("Sikemux Engineering"),
        category: z.string().optional(),
        tags: z.array(z.string()).default([]),
        keywords: z.array(z.string()).default([]),
        tldr: z.union([z.string(), z.array(z.string())]).optional(),
        readingTime: z.union([z.number(), z.string()]).optional(),
        appliesTo: z.string().optional(),
        faq: z
            .array(
                z.object({
                    question: z.string(),
                    answer: z.string(),
                }),
            )
            .optional(),
        relatedDocs: z
            .array(
                z.object({
                    label: z.string().default("Docs"),
                    title: z.string(),
                    href: z.string(),
                }),
            )
            .optional(),
        canonical: z.url().optional(),
        ogImage: z.string().optional(),
        ogType: z.enum(["article", "website"]).default("article"),
        draft: z.boolean().default(false),
    }),
});

export const collections = { blog };
