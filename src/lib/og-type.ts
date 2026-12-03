type Point = { x: number; y: number; on: boolean };
type Contour = Point[];

export interface OutlineFont {
    unitsPerEm: number;
    ascender: number;
    capHeight: number;
    glyphFor: (codePoint: number) => number;
    advance: (glyph: number) => number;
    kerning: (left: number, right: number) => number;
    contours: (glyph: number) => Contour[];
}

export interface SetText {
    text: string;
    size: number;
    tracking?: number;
}

const tableOffsets = (view: DataView): Map<string, number> => {
    const tables = new Map<string, number>();
    const count = view.getUint16(4);
    for (let i = 0; i < count; i++) {
        const at = 12 + i * 16;
        const tag = String.fromCharCode(
            view.getUint8(at),
            view.getUint8(at + 1),
            view.getUint8(at + 2),
            view.getUint8(at + 3),
        );
        tables.set(tag, view.getUint32(at + 8));
    }
    return tables;
};

const readCmap = (view: DataView, cmap: number): Map<number, number> => {
    const map = new Map<number, number>();
    const count = view.getUint16(cmap + 2);
    let format4 = -1;
    let format12 = -1;
    for (let i = 0; i < count; i++) {
        const at = cmap + 4 + i * 8;
        const platform = view.getUint16(at);
        const encoding = view.getUint16(at + 2);
        const sub = cmap + view.getUint32(at + 4);
        const format = view.getUint16(sub);
        if (format === 12 && (platform === 0 || (platform === 3 && encoding === 10))) format12 = sub;
        if (format === 4 && (platform === 0 || (platform === 3 && encoding === 1))) format4 = sub;
    }
    if (format12 >= 0) {
        const groups = view.getUint32(format12 + 12);
        for (let i = 0; i < groups; i++) {
            const at = format12 + 16 + i * 12;
            const start = view.getUint32(at);
            const end = view.getUint32(at + 4);
            const glyph = view.getUint32(at + 8);
            for (let c = start; c <= end && c < 0x3000; c++) map.set(c, glyph + c - start);
        }
        return map;
    }
    if (format4 < 0) return map;
    const segments = view.getUint16(format4 + 6) / 2;
    const ends = format4 + 14;
    const starts = ends + segments * 2 + 2;
    const deltas = starts + segments * 2;
    const ranges = deltas + segments * 2;
    for (let s = 0; s < segments; s++) {
        const end = view.getUint16(ends + s * 2);
        const start = view.getUint16(starts + s * 2);
        const delta = view.getInt16(deltas + s * 2);
        const rangeAt = ranges + s * 2;
        const range = view.getUint16(rangeAt);
        for (let c = start; c <= end && c !== 0xffff; c++) {
            let glyph: number;
            if (range === 0) {
                glyph = (c + delta) & 0xffff;
            } else {
                const raw = view.getUint16(rangeAt + range + (c - start) * 2);
                glyph = raw === 0 ? 0 : (raw + delta) & 0xffff;
            }
            if (glyph) map.set(c, glyph);
        }
    }
    return map;
};

const coverageIndex = (view: DataView, at: number, glyph: number): number => {
    const format = view.getUint16(at);
    const count = view.getUint16(at + 2);
    if (format === 1) {
        for (let i = 0; i < count; i++) if (view.getUint16(at + 4 + i * 2) === glyph) return i;
        return -1;
    }
    for (let i = 0; i < count; i++) {
        const r = at + 4 + i * 6;
        const start = view.getUint16(r);
        const end = view.getUint16(r + 2);
        if (glyph >= start && glyph <= end) return view.getUint16(r + 4) + glyph - start;
    }
    return -1;
};

const classOf = (view: DataView, at: number, glyph: number): number => {
    const format = view.getUint16(at);
    if (format === 1) {
        const first = view.getUint16(at + 2);
        const count = view.getUint16(at + 4);
        const i = glyph - first;
        return i >= 0 && i < count ? view.getUint16(at + 6 + i * 2) : 0;
    }
    const count = view.getUint16(at + 2);
    for (let i = 0; i < count; i++) {
        const r = at + 4 + i * 6;
        if (glyph >= view.getUint16(r) && glyph <= view.getUint16(r + 2)) return view.getUint16(r + 4);
    }
    return 0;
};

const bitsBelow = (format: number, bit: number): number => {
    let n = 0;
    for (let b = 1; b < bit; b <<= 1) if (format & b) n++;
    return n;
};

const bitCount = (format: number): number => bitsBelow(format, 0x100);

const pairAdjust = (view: DataView, sub: number, left: number, right: number): number | null => {
    const format = view.getUint16(sub);
    const index = coverageIndex(view, sub + view.getUint16(sub + 2), left);
    if (index < 0) return null;
    const format1 = view.getUint16(sub + 4);
    const format2 = view.getUint16(sub + 6);
    if (!(format1 & 0x4)) return null;
    const advanceAt = bitsBelow(format1, 0x4) * 2;
    if (format === 1) {
        const set = sub + view.getUint16(sub + 10 + index * 2);
        const count = view.getUint16(set);
        const record = 2 + (bitCount(format1) + bitCount(format2)) * 2;
        for (let i = 0; i < count; i++) {
            const r = set + 2 + i * record;
            if (view.getUint16(r) === right) return view.getInt16(r + 2 + advanceAt);
        }
        return null;
    }
    const class1 = classOf(view, sub + view.getUint16(sub + 8), left);
    const class2 = classOf(view, sub + view.getUint16(sub + 10), right);
    const class2Count = view.getUint16(sub + 14);
    const record = (bitCount(format1) + bitCount(format2)) * 2;
    const r = sub + 16 + (class1 * class2Count + class2) * record;
    return view.getInt16(r + advanceAt);
};

const kernSubtables = (view: DataView, gpos: number | undefined): number[] => {
    if (gpos === undefined) return [];
    const features = gpos + view.getUint16(gpos + 6);
    const lookups = gpos + view.getUint16(gpos + 8);
    const indices = new Set<number>();
    const featureCount = view.getUint16(features);
    for (let i = 0; i < featureCount; i++) {
        const r = features + 2 + i * 6;
        const tag = String.fromCharCode(
            view.getUint8(r),
            view.getUint8(r + 1),
            view.getUint8(r + 2),
            view.getUint8(r + 3),
        );
        if (tag !== "kern") continue;
        const feature = features + view.getUint16(r + 4);
        const count = view.getUint16(feature + 2);
        for (let j = 0; j < count; j++) indices.add(view.getUint16(feature + 4 + j * 2));
    }
    const subtables: number[] = [];
    for (const index of [...indices].sort((a, b) => a - b)) {
        const lookup = lookups + view.getUint16(lookups + 2 + index * 2);
        const type = view.getUint16(lookup);
        const count = view.getUint16(lookup + 4);
        for (let j = 0; j < count; j++) {
            const sub = lookup + view.getUint16(lookup + 6 + j * 2);
            if (type === 2) subtables.push(sub);
            if (type === 9 && view.getUint16(sub + 2) === 2) subtables.push(sub + view.getUint32(sub + 4));
        }
    }
    return subtables;
};

export const fontFromDataUrl = (dataUrl: string): Uint8Array =>
    Uint8Array.from(atob(dataUrl.slice(dataUrl.indexOf(",") + 1)), (ch) => ch.charCodeAt(0));

export const loadOutlineFont = (bytes: Uint8Array): OutlineFont => {
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const t = tableOffsets(view);
    const head = t.get("head")!;
    const hhea = t.get("hhea")!;
    const hmtx = t.get("hmtx")!;
    const loca = t.get("loca")!;
    const glyf = t.get("glyf")!;
    const os2 = t.get("OS/2");
    const unitsPerEm = view.getUint16(head + 18);
    const longLoca = view.getInt16(head + 50) === 1;
    const metrics = view.getUint16(hhea + 34);
    const ascender = view.getInt16(hhea + 4);
    const capHeight = os2 !== undefined && view.getUint16(os2) >= 2 ? view.getInt16(os2 + 88) : ascender * 0.7;
    const cmap = readCmap(view, t.get("cmap")!);
    const kerns = kernSubtables(view, t.get("GPOS"));
    const kernCache = new Map<number, number>();
    const outlineCache = new Map<number, Contour[]>();

    const glyphRange = (glyph: number): [number, number] =>
        longLoca
            ? [view.getUint32(loca + glyph * 4), view.getUint32(loca + glyph * 4 + 4)]
            : [view.getUint16(loca + glyph * 2) * 2, view.getUint16(loca + glyph * 2 + 2) * 2];

    const readGlyph = (glyph: number): Contour[] => {
        const cached = outlineCache.get(glyph);
        if (cached) return cached;
        const [start, end] = glyphRange(glyph);
        if (end <= start) return [];
        const at = glyf + start;
        const contourCount = view.getInt16(at);
        const result: Contour[] = [];
        if (contourCount >= 0) {
            const endPoints: number[] = [];
            for (let i = 0; i < contourCount; i++) endPoints.push(view.getUint16(at + 10 + i * 2));
            const pointCount = contourCount ? endPoints[contourCount - 1] + 1 : 0;
            let p = at + 10 + contourCount * 2;
            p += 2 + view.getUint16(p);
            const flags: number[] = [];
            while (flags.length < pointCount) {
                const flag = view.getUint8(p++);
                flags.push(flag);
                if (flag & 8) {
                    const repeat = view.getUint8(p++);
                    for (let r = 0; r < repeat; r++) flags.push(flag);
                }
            }
            const xs: number[] = [];
            let x = 0;
            for (const flag of flags) {
                if (flag & 2) {
                    const d = view.getUint8(p++);
                    x += flag & 16 ? d : -d;
                } else if (!(flag & 16)) {
                    x += view.getInt16(p);
                    p += 2;
                }
                xs.push(x);
            }
            let y = 0;
            const points: Point[] = [];
            flags.forEach((flag, i) => {
                if (flag & 4) {
                    const d = view.getUint8(p++);
                    y += flag & 32 ? d : -d;
                } else if (!(flag & 32)) {
                    y += view.getInt16(p);
                    p += 2;
                }
                points.push({ x: xs[i], y, on: (flag & 1) === 1 });
            });
            let first = 0;
            for (const last of endPoints) {
                result.push(points.slice(first, last + 1));
                first = last + 1;
            }
        } else {
            let p = at + 10;
            let more = true;
            while (more) {
                const flags = view.getUint16(p);
                const component = view.getUint16(p + 2);
                p += 4;
                let dx: number;
                let dy: number;
                if (flags & 1) {
                    dx = view.getInt16(p);
                    dy = view.getInt16(p + 2);
                    p += 4;
                } else {
                    dx = view.getInt8(p);
                    dy = view.getInt8(p + 1);
                    p += 2;
                }
                let [a, b, c, d] = [1, 0, 0, 1];
                if (flags & 8) {
                    a = d = view.getInt16(p) / 16384;
                    p += 2;
                } else if (flags & 0x40) {
                    a = view.getInt16(p) / 16384;
                    d = view.getInt16(p + 2) / 16384;
                    p += 4;
                } else if (flags & 0x80) {
                    a = view.getInt16(p) / 16384;
                    b = view.getInt16(p + 2) / 16384;
                    c = view.getInt16(p + 4) / 16384;
                    d = view.getInt16(p + 6) / 16384;
                    p += 8;
                }
                for (const contour of readGlyph(component)) {
                    result.push(
                        contour.map((pt) => ({ x: a * pt.x + c * pt.y + dx, y: b * pt.x + d * pt.y + dy, on: pt.on })),
                    );
                }
                more = (flags & 0x20) !== 0;
            }
        }
        outlineCache.set(glyph, result);
        return result;
    };

    return {
        unitsPerEm,
        ascender,
        capHeight,
        glyphFor: (codePoint) => cmap.get(codePoint) ?? 0,
        advance: (glyph) => view.getUint16(hmtx + Math.min(glyph, metrics - 1) * 4),
        kerning: (left, right) => {
            const key = left * 65536 + right;
            const cached = kernCache.get(key);
            if (cached !== undefined) return cached;
            let value = 0;
            for (const sub of kerns) {
                const adjust = pairAdjust(view, sub, left, right);
                if (adjust !== null) {
                    value = adjust;
                    break;
                }
            }
            kernCache.set(key, value);
            return value;
        },
        contours: readGlyph,
    };
};

const glyphRun = (font: OutlineFont, { text, size, tracking = 0 }: SetText) => {
    const scale = size / font.unitsPerEm;
    const glyphs = [...text].map((ch) => font.glyphFor(ch.codePointAt(0)!));
    const placed: Array<{ glyph: number; x: number }> = [];
    let x = 0;
    glyphs.forEach((glyph, i) => {
        placed.push({ glyph, x });
        x += font.advance(glyph) * scale;
        if (i < glyphs.length - 1) x += font.kerning(glyph, glyphs[i + 1]) * scale + tracking * size;
    });
    return { placed, width: x, scale };
};

export const measure = (font: OutlineFont, set: SetText): number => glyphRun(font, set).width;

const round = (n: number): string => (Math.round(n * 100) / 100).toString();

export const textPath = (font: OutlineFont, set: SetText, left: number, baseline: number): string => {
    const { placed, scale } = glyphRun(font, set);
    const parts: string[] = [];
    for (const { glyph, x: origin } of placed) {
        for (const contour of font.contours(glyph)) {
            if (contour.length === 0) continue;
            const px = (pt: { x: number; y: number }) => `${round(left + origin + pt.x * scale)} ${round(baseline - pt.y * scale)}`;
            const mid = (a: Point, b: Point): Point => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, on: true });
            const startIndex = contour.findIndex((pt) => pt.on);
            const ring =
                startIndex >= 0
                    ? [...contour.slice(startIndex), ...contour.slice(0, startIndex)]
                    : [mid(contour[contour.length - 1], contour[0]), ...contour];
            const start = ring[0];
            let d = `M${px(start)}`;
            let control: Point | null = null;
            for (let i = 1; i <= ring.length; i++) {
                const pt = ring[i % ring.length];
                if (pt.on) {
                    d += control ? `Q${px(control)} ${px(pt)}` : `L${px(pt)}`;
                    control = null;
                } else if (control) {
                    const m = mid(control, pt);
                    d += `Q${px(control)} ${px(m)}`;
                    control = pt;
                } else {
                    control = pt;
                }
            }
            parts.push(`${d}Z`);
        }
    }
    return parts.join("");
};

export const wrapToWidth = (font: OutlineFont, set: SetText, maxWidth: number): string[] => {
    const words = set.text.trim().split(/\s+/).filter(Boolean);
    const lines: string[] = [];
    let current = "";
    for (const word of words) {
        const candidate = current ? `${current} ${word}` : word;
        if (current && measure(font, { ...set, text: candidate }) > maxWidth) {
            lines.push(current);
            current = word;
        } else {
            current = candidate;
        }
    }
    if (current) lines.push(current);
    return lines;
};
