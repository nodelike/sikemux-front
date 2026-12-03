import { getCollection, type CollectionEntry } from "astro:content";

export type BlogEntry = CollectionEntry<"blog">;

export const postSlug = (entry: BlogEntry): string =>
    (entry.data.slug ?? entry.id).replace(/\.md$/, "");

export const postPath = (entry: BlogEntry): string => `/blog/${postSlug(entry)}`;

/** Raise this when the share cards change look, so apps that kept the old picture fetch the new one. */
const CARD_VERSION = 2;

export const BLOG_OG_PATH = `/og/blog.jpg?v=${CARD_VERSION}`;

export const postOgPath = (entry: BlogEntry): string => {
    const custom = entry.data.ogImage;
    if (custom) {
        if (custom.startsWith("http://") || custom.startsWith("https://")) {
            try {
                const parsed = new URL(custom);
                if (parsed.hostname === "sikemux.com") return parsed.pathname;
            } catch {}
        }
        return custom;
    }
    return `/og/blog/${postSlug(entry)}.jpg?v=${CARD_VERSION}`;
};

export const postCategory = (entry: BlogEntry): string => {
    if (entry.data.category) return entry.data.category;
    const first = entry.data.tags[0];
    if (!first) return "Engineering";
    return first
        .split("-")
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(" ");
};

export const tagTone = (label: string): "k" | "c" | "o" => {
    const lower = label.toLowerCase();
    if (lower.includes("perf") || lower.includes("bench") || lower.includes("rust") || lower.includes("mcp")) {
        return "o";
    }
    if (lower.includes("browser") || lower.includes("webkit") || lower.includes("sim") || lower.includes("git")) {
        return "c";
    }
    return "k";
};

export const estimateReadingMinutes = (entry: BlogEntry): number => {
    const raw = entry.data.readingTime;
    if (typeof raw === "number" && Number.isFinite(raw)) return Math.max(1, Math.round(raw));
    if (typeof raw === "string") {
        const parsed = Number.parseInt(raw, 10);
        if (Number.isFinite(parsed) && parsed > 0) return parsed;
    }
    const text = (entry.body ?? "").replace(/```[\s\S]*?```/g, " ").replace(/[#>*_`|\[\]()]/g, " ");
    const words = text.trim().split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(words / 220));
};

export const formatDate = (date: Date): string => {
    const day = String(date.getUTCDate()).padStart(2, "0");
    const month = date.toLocaleString("en-US", { month: "short", timeZone: "UTC" });
    const year = date.getUTCFullYear();
    return `${day} ${month} ${year}`;
};

export const formatIsoDate = (date: Date): string => date.toISOString().slice(0, 10);

export const splitTitleHighlight = (
    title: string,
    highlight?: string,
): { before: string; match: string; after: string } | null => {
    if (!highlight) return null;
    const idx = title.indexOf(highlight);
    if (idx === -1) return null;
    return {
        before: title.slice(0, idx),
        match: highlight,
        after: title.slice(idx + highlight.length),
    };
};

export const getPublishedPosts = async (): Promise<BlogEntry[]> => {
    const entries = await getCollection("blog", ({ data }) => !data.draft);
    return entries.sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime());
};

export const breadcrumbJsonLd = (
    site: URL | undefined,
    crumbs: Array<{ name: string; path: string }>,
): Record<string, unknown> => ({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Sikemux", path: "/" }, ...crumbs].map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: crumb.name,
        item: new URL(crumb.path, site ?? "https://sikemux.com").href,
    })),
});

export const blogPostJsonLd = (entry: BlogEntry, site: URL | undefined): Record<string, unknown> => {
    const base = site ?? new URL("https://sikemux.com");
    const url = entry.data.canonical ?? new URL(postPath(entry), base).href;
    const image = new URL(postOgPath(entry), base).href;
    const published = formatIsoDate(entry.data.publishedAt);
    const modified = formatIsoDate(entry.data.updatedAt ?? entry.data.publishedAt);
    const wordCount = (entry.body ?? "").trim().split(/\s+/).filter(Boolean).length;

    return {
        "@context": "https://schema.org",
        "@type": "TechArticle",
        headline: entry.data.title,
        description: entry.data.description,
        url,
        image,
        datePublished: published,
        dateModified: modified,
        inLanguage: "en",
        proficiencyLevel: "Expert",
        wordCount,
        author: {
            "@type": "Organization",
            name: entry.data.author,
            url: "https://sikemux.com",
        },
        publisher: {
            "@type": "Organization",
            name: "Sikemux",
            url: "https://sikemux.com",
            logo: {
                "@type": "ImageObject",
                url: "https://sikemux.com/apple-touch-icon.png",
                width: 180,
                height: 180,
            },
        },
        ...(entry.data.keywords.length > 0 && { keywords: entry.data.keywords.join(", ") }),
        ...(entry.data.tags.length > 0 && { articleSection: postCategory(entry), about: entry.data.tags }),
        mainEntityOfPage: {
            "@type": "WebPage",
            "@id": url,
        },
    };
};

export const blogIndexJsonLd = (posts: BlogEntry[], site: URL | undefined): Record<string, unknown> => {
    const base = site ?? new URL("https://sikemux.com");
    return {
        "@context": "https://schema.org",
        "@type": "Blog",
        name: "Sikemux Engineering Blog",
        description: "Architecture essays, security invariants, and systems notes from the engineers building Sikemux.",
        url: new URL("/blog", base).href,
        inLanguage: "en",
        publisher: {
            "@type": "Organization",
            name: "Sikemux",
            url: "https://sikemux.com",
            logo: {
                "@type": "ImageObject",
                url: "https://sikemux.com/apple-touch-icon.png",
                width: 180,
                height: 180,
            },
        },
        blogPost: posts.map((post) => ({
            "@type": "BlogPosting",
            headline: post.data.title,
            description: post.data.description,
            url: new URL(postPath(post), base).href,
            datePublished: formatIsoDate(post.data.publishedAt),
            dateModified: formatIsoDate(post.data.updatedAt ?? post.data.publishedAt),
        })),
    };
};
