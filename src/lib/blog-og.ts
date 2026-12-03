import sharp from "sharp";
import figtreeMedium from "../assets/og/Figtree-Medium.ttf?inline";
import figtreeRegular from "../assets/og/Figtree-Regular.ttf?inline";
import figtreeSemibold from "../assets/og/Figtree-SemiBold.ttf?inline";
import lockupPurple from "../../public/brand/lockup-purple.svg?raw";
import { fontFromDataUrl, loadOutlineFont, measure, textPath, wrapToWidth, type OutlineFont } from "./og-type";

const W = 1200;
const H = 630;
const FRAME_X = 64;
const TOP_RULE = 96;
const BOTTOM_RULE = 534;
const INSET = 112;
const MEASURE = W - INSET * 2;

const ink = {
    ground: "#060607",
    sheet: "#0b0b0d",
    rule: "#1e1e21",
    tick: "#4a4658",
    primary: "#ecebf2",
    secondary: "#a9a5b8",
    tertiary: "#74707f",
    accent: "#a277ff",
    accentSoft: "#c3a8ff",
};

let fonts: { regular: OutlineFont; medium: OutlineFont; semibold: OutlineFont } | null = null;
const loadFonts = () =>
    (fonts ??= {
        regular: loadOutlineFont(fontFromDataUrl(figtreeRegular)),
        medium: loadOutlineFont(fontFromDataUrl(figtreeMedium)),
        semibold: loadOutlineFont(fontFromDataUrl(figtreeSemibold)),
    });

const brandSvg = (source: string): { viewBox: string; body: string } => {
    const viewBox = /viewBox="([^"]+)"/.exec(source)?.[1] ?? "0 0 100 100";
    const body = source.replace(/^[\s\S]*?<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");
    return { viewBox, body };
};

const placeBrand = (source: string, x: number, y: number, height: number): string => {
    const { viewBox, body } = brandSvg(source);
    const [, , vw, vh] = viewBox.split(/\s+/).map(Number);
    const width = (height * vw) / vh;
    return `<svg x="${x}" y="${y}" width="${width}" height="${height}" viewBox="${viewBox}">${body}</svg>`;
};

const label = (font: OutlineFont, text: string, x: number, baseline: number, fill: string, anchor: "start" | "end" = "start") => {
    const set = { text: text.toUpperCase(), size: 14, tracking: 0.16 };
    const left = anchor === "end" ? x - measure(font, set) : x;
    return `<path fill="${fill}" d="${textPath(font, set, left, baseline)}"/>`;
};

const frame = (): string => {
    const tick = (x: number, y: number) => `<rect x="${x - 2.5}" y="${y - 2.5}" width="5" height="5" fill="${ink.tick}"/>`;
    return `
  <rect width="${W}" height="${H}" fill="${ink.ground}"/>
  <rect x="${FRAME_X}" y="0" width="${W - FRAME_X * 2}" height="${H}" fill="${ink.sheet}"/>
  <defs>
    <radialGradient id="glow" cx="${W - FRAME_X}" cy="${TOP_RULE}" r="620" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="${ink.accent}" stop-opacity="0.2"/>
      <stop offset="0.45" stop-color="${ink.accent}" stop-opacity="0.05"/>
      <stop offset="1" stop-color="${ink.accent}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="fieldFade" cx="${W - FRAME_X}" cy="${TOP_RULE}" r="560" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#fff" stop-opacity="1"/>
      <stop offset="1" stop-color="#fff" stop-opacity="0"/>
    </radialGradient>
    <pattern id="dots" x="${FRAME_X + 12}" y="${TOP_RULE + 12}" width="24" height="24" patternUnits="userSpaceOnUse">
      <circle cx="0" cy="0" r="1.1" fill="${ink.accent}"/>
    </pattern>
    <mask id="fieldMask"><rect width="${W}" height="${H}" fill="url(#fieldFade)"/></mask>
    <clipPath id="sheet"><rect x="${FRAME_X}" y="${TOP_RULE}" width="${W - FRAME_X * 2}" height="${BOTTOM_RULE - TOP_RULE}"/></clipPath>
  </defs>
  <rect x="${FRAME_X}" y="0" width="${W - FRAME_X * 2}" height="${H}" fill="url(#glow)"/>
  <rect x="0" y="${TOP_RULE}" width="${W}" height="1" fill="${ink.rule}"/>
  <rect x="0" y="${BOTTOM_RULE}" width="${W}" height="1" fill="${ink.rule}"/>
  <rect x="${FRAME_X}" y="0" width="1" height="${H}" fill="${ink.rule}"/>
  <rect x="${W - FRAME_X - 1}" y="0" width="1" height="${H}" fill="${ink.rule}"/>
  ${tick(FRAME_X + 0.5, TOP_RULE + 0.5)}${tick(W - FRAME_X - 0.5, TOP_RULE + 0.5)}
  ${tick(FRAME_X + 0.5, BOTTOM_RULE + 0.5)}${tick(W - FRAME_X - 0.5, BOTTOM_RULE + 0.5)}`;
};

const field = (): string =>
    `<g clip-path="url(#sheet)" mask="url(#fieldMask)" opacity="0.5"><rect width="${W}" height="${H}" fill="url(#dots)"/></g>`;

const header = (right: string): string => {
    const { medium } = loadFonts();
    return `${placeBrand(lockupPurple, INSET, 32, 32)}
  ${label(medium, right, W - INSET, 53, ink.tertiary, "end")}`;
};

const footer = (left: string, right: string): string => {
    const { medium, regular } = loadFonts();
    const path = { text: right, size: 18, tracking: 0 };
    return `${label(medium, left, INSET, 588, ink.tertiary)}
  <path fill="${ink.secondary}" d="${textPath(regular, path, W - INSET - measure(regular, path), 588)}"/>`;
};

const toJpeg = async (svg: string): Promise<Uint8Array> => {
    const buffer = await sharp(new TextEncoder().encode(svg), { density: 72 })
        .jpeg({ quality: 92, chromaSubsampling: "4:4:4", mozjpeg: true })
        .toBuffer();
    return new Uint8Array(buffer.buffer, buffer.byteOffset, buffer.byteLength);
};

interface Headline {
    lines: string[][];
    size: number;
    lineHeight: number;
}

const fitHeadline = (title: string, sizes: number[], maxLines: number): Headline => {
    const { semibold } = loadFonts();
    for (const size of sizes) {
        const set = { text: title, size, tracking: -0.028 };
        const lines = wrapToWidth(semibold, set, MEASURE);
        if (lines.length <= maxLines) {
            return { lines: lines.map((line) => line.split(" ")), size, lineHeight: Math.round(size * 1.06) };
        }
    }
    const size = sizes[sizes.length - 1];
    const lines = wrapToWidth(semibold, { text: title, size, tracking: -0.028 }, MEASURE).slice(0, maxLines);
    return { lines: lines.map((line) => line.split(" ")), size, lineHeight: Math.round(size * 1.06) };
};

const paintHeadline = (headline: Headline, highlight: Set<number>, top: number): string => {
    const { semibold } = loadFonts();
    const capHeight = (semibold.capHeight / semibold.unitsPerEm) * headline.size;
    const space = measure(semibold, { text: " ", size: headline.size });
    let wordIndex = 0;
    const out: string[] = [];
    headline.lines.forEach((words, row) => {
        const baseline = top + capHeight + row * headline.lineHeight;
        let x = INSET;
        for (const word of words) {
            const set = { text: word, size: headline.size, tracking: -0.028 };
            const fill = highlight.has(wordIndex) ? ink.accentSoft : ink.primary;
            out.push(`<path fill="${fill}" d="${textPath(semibold, set, x, baseline)}"/>`);
            x += measure(semibold, set) + space - 0.028 * headline.size;
            wordIndex++;
        }
    });
    return out.join("");
};

const highlightWords = (title: string, highlight?: string): Set<number> => {
    const marked = new Set<number>();
    if (!highlight) return marked;
    const start = title.indexOf(highlight);
    if (start < 0) return marked;
    const before = title.slice(0, start).trim();
    const first = before ? before.split(/\s+/).length : 0;
    const count = highlight.trim().split(/\s+/).length;
    for (let i = first; i < first + count; i++) marked.add(i);
    return marked;
};

const headlineBlockHeight = (headline: Headline, font: OutlineFont) =>
    (font.capHeight / font.unitsPerEm) * headline.size + (headline.lines.length - 1) * headline.lineHeight;

export const splitTitle = (title: string): { headline: string; aside: string | null } => {
    const match = /^(.*?)\s*\(([^()]+)\)\s*$/.exec(title);
    if (!match) return { headline: title, aside: null };
    const aside = match[2].trim();
    return { headline: match[1].trim(), aside: aside.charAt(0).toUpperCase() + aside.slice(1) };
};

export interface BlogPostOg {
    eyebrow: string;
    title: string;
    highlight?: string;
    deck: string;
    date: string;
    meta: string;
    pathLabel: string;
}

export const renderBlogPostOg = async (post: BlogPostOg): Promise<Uint8Array> => {
    const { semibold, regular, medium } = loadFonts();
    const headline = fitHeadline(post.title, [76, 68, 60, 54], 3);
    const deckSet = { text: post.deck, size: 28, tracking: -0.01 };
    const deckLines = wrapToWidth(regular, deckSet, MEASURE - 120).slice(0, 2);
    const deckLineHeight = 38;

    const eyebrowGap = 40;
    const deckGap = 42;
    const headlineHeight = headlineBlockHeight(headline, semibold);
    const blockHeight = 10 + eyebrowGap + headlineHeight + deckGap + (deckLines.length - 1) * deckLineHeight + 20;
    const top = Math.round(TOP_RULE + (BOTTOM_RULE - TOP_RULE - blockHeight) / 2);

    const eyebrowBaseline = top + 10;
    const headlineTop = eyebrowBaseline + eyebrowGap - 10;
    const deckBaseline = headlineTop + headlineHeight + deckGap + 20;

    const deck = deckLines
        .map(
            (line, i) =>
                `<path fill="${ink.secondary}" d="${textPath(regular, { ...deckSet, text: line }, INSET, deckBaseline + i * deckLineHeight)}"/>`,
        )
        .join("");

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  ${frame()}
  ${field()}
  ${header(post.date)}
  <rect x="${INSET}" y="${eyebrowBaseline - 6}" width="20" height="2" fill="${ink.accent}"/>
  ${label(medium, post.eyebrow, INSET + 34, eyebrowBaseline, ink.accent)}
  ${paintHeadline(headline, highlightWords(post.title, post.highlight), headlineTop)}
  ${deck}
  ${footer(post.meta, post.pathLabel)}
</svg>`;
    return toJpeg(svg);
};

export interface BlogIndexOg {
    eyebrow: string;
    title: string;
    deck: string;
    entries: Array<{ title: string; date: string }>;
    meta: string;
    pathLabel: string;
}

export const renderBlogIndexOg = async (index: BlogIndexOg): Promise<Uint8Array> => {
    const { semibold, regular, medium } = loadFonts();
    const headline = fitHeadline(index.title, [96, 84, 72], 1);
    const capHeight = (semibold.capHeight / semibold.unitsPerEm) * headline.size;
    const rowHeight = 52;
    const entries = index.entries.slice(0, 2);
    const blockHeight = capHeight + 66 + 48 + entries.length * rowHeight;
    const top = Math.round(TOP_RULE + (BOTTOM_RULE - TOP_RULE - blockHeight) / 2);
    const deckBaseline = top + capHeight + 66;
    const ledgerTop = deckBaseline + 48;
    const ledger = entries
        .map((entry, i) => {
            const y = ledgerTop + i * rowHeight;
            const number = String(i + 1).padStart(2, "0");
            const dateWidth = measure(medium, { text: entry.date.toUpperCase(), size: 14, tracking: 0.16 });
            const titleSet = { text: entry.title, size: 22, tracking: -0.01 };
            const room = MEASURE - 64 - dateWidth - 40;
            let text = entry.title;
            while (measure(medium, { ...titleSet, text }) > room && text.length > 4) text = `${text.slice(0, -2).trimEnd()}…`;
            return `<rect x="${INSET}" y="${y}" width="${MEASURE}" height="1" fill="${ink.rule}"/>
  ${label(medium, number, INSET, y + 33, ink.accent)}
  <path fill="${ink.primary}" d="${textPath(medium, { ...titleSet, text }, INSET + 64, y + 34)}"/>
  ${label(medium, entry.date, W - INSET, y + 33, ink.tertiary, "end")}`;
        })
        .join("");
    const ledgerEnd = ledgerTop + entries.length * rowHeight;

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  ${frame()}
  ${field()}
  ${header(index.eyebrow)}
  ${paintHeadline(headline, highlightWords(index.title, "Engineering"), top)}
  <path fill="${ink.secondary}" d="${textPath(regular, { text: index.deck, size: 30, tracking: -0.01 }, INSET, deckBaseline)}"/>
  ${ledger}
  ${entries.length ? `<rect x="${INSET}" y="${ledgerEnd}" width="${MEASURE}" height="1" fill="${ink.rule}"/>` : ""}
  ${footer(index.meta, index.pathLabel)}
</svg>`;
    return toJpeg(svg);
};
