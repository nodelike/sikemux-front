export interface ThemeChrome {
    bg: string;
    bgDim: string;
    bgRaised: string;
    ink: string;
    inkDim: string;
    inkMuted: string;
    acc: string;
    accLine: string;
    accDim: string;
    line: string;
    hl: string;
    danger: string;
}

export interface ThemeEditorColors {
    fg: string;
    bg: string;
    caret: string;
    selection: string;
    activeLine: string;
    gutter: string;
    gutterActive: string;
    indent: string;
    indentActive: string;
}

export interface ThemeHighlight {
    keyword: string;
    string: string;
    comment: string;
    number: string;
    function: string;
    type: string;
    variable: string;
    property: string;
    tag: string;
    operator: string;
    link: string;
    invalid: string;
    meta: string;
    heading: string;
}

export interface ThemeTerminal {
    background: string;
    foreground: string;
    cursor: string;
    cursorAccent: string;
    selectionBackground: string;
    black: string;
    red: string;
    green: string;
    yellow: string;
    blue: string;
    magenta: string;
    cyan: string;
    white: string;
    brightBlack: string;
    brightRed: string;
    brightGreen: string;
    brightYellow: string;
    brightBlue: string;
    brightMagenta: string;
    brightCyan: string;
    brightWhite: string;
}

export interface ThemeStyle {
    corners: number;
    gap: number;
    inset: number;
    uiFont: string;
    monoFont: string;
    density: number;
    borders: number;
    shadows: number;
}

export type BackdropKind = "grain" | "gradient" | "stars" | "grid";
export type BackdropCoverage = "band" | "full";

export interface ThemeBackdrop {
    kind: BackdropKind;
    strength: number;
    coverage: BackdropCoverage;
    [key: string]: unknown;
}

export interface ThemeColors {
    chrome: ThemeChrome;
    editor: ThemeEditorColors;
    highlight: ThemeHighlight;
    terminal: ThemeTerminal;
}

export interface Theme extends ThemeColors {
    id: string;
    name: string;
    dark: boolean;
    style?: Partial<ThemeStyle>;
    backdrop?: Partial<ThemeBackdrop>;
}

export type ColorGroup = keyof ThemeColors;
export type RGBA = [number, number, number, number];

export const MAX_LINK_ENCODED_BYTES = 32 * 1024;
export const MAX_LINK_JSON_BYTES = 24 * 1024;
export const MAX_NAME_CHARS = 64;
export const MIN_INK_CONTRAST = 4.5;

export const TOKEN_ORDER: Record<ColorGroup, string[]> = {
    chrome: ["bg", "bgDim", "bgRaised", "ink", "inkDim", "inkMuted", "acc", "accLine", "accDim", "hl", "line", "danger"],
    editor: ["fg", "bg", "caret", "selection", "activeLine", "gutter", "gutterActive", "indent", "indentActive"],
    highlight: [
        "keyword",
        "string",
        "comment",
        "number",
        "function",
        "type",
        "variable",
        "property",
        "tag",
        "operator",
        "link",
        "invalid",
        "meta",
        "heading",
    ],
    terminal: [
        "background",
        "foreground",
        "cursor",
        "cursorAccent",
        "selectionBackground",
        "black",
        "red",
        "green",
        "yellow",
        "blue",
        "magenta",
        "cyan",
        "white",
        "brightBlack",
        "brightRed",
        "brightGreen",
        "brightYellow",
        "brightBlue",
        "brightMagenta",
        "brightCyan",
        "brightWhite",
    ],
};

export const ALL_TOKENS: string[] = (Object.entries(TOKEN_ORDER) as [ColorGroup, string[]][]).flatMap(([group, keys]) =>
    keys.map((key) => `${group}.${key}`)
);

export const TOKEN_NAMES: Record<string, string> = {
    "chrome.bg": "Ground",
    "chrome.bgDim": "Sunken",
    "chrome.bgRaised": "Raised",
    "chrome.ink": "Text",
    "chrome.inkDim": "Text, dim",
    "chrome.inkMuted": "Text, muted",
    "chrome.acc": "Accent",
    "chrome.accLine": "Accent line",
    "chrome.accDim": "Accent wash",
    "chrome.hl": "Highlight",
    "chrome.line": "Line",
    "chrome.danger": "Danger",
    "editor.fg": "Code text",
    "editor.bg": "Code ground",
    "editor.caret": "Caret",
    "editor.selection": "Selection",
    "editor.activeLine": "Current line",
    "editor.gutter": "Line numbers",
    "editor.gutterActive": "Current line number",
    "editor.indent": "Indent guide",
    "editor.indentActive": "Indent guide, current",
    "terminal.background": "Terminal ground",
    "terminal.foreground": "Terminal text",
    "terminal.cursor": "Cursor",
    "terminal.cursorAccent": "Under the cursor",
    "terminal.selectionBackground": "Selection",
};

export const DERIVED_TOKENS: Record<string, [string, string, string]> = {
    border: ["Border", "--border", "Text 11% into Ground"],
    borderStrong: ["Border, hover", "--border-strong", "Text 22% into Ground"],
    raised: ["Bubbles and cards", "--raised", "Text 7% into Ground"],
    secondary: ["Text, second", "--secondary", "Text 76% into Ground"],
    live: ["Live", "--live", "Set by Sikemux, kept readable"],
    warn: ["Warn", "--warn", "Set by Sikemux, kept readable"],
    add: ["Added", "--g-add", "Set by Sikemux, kept readable"],
    mod: ["Modified", "--g-mod", "Set by Sikemux, kept readable"],
    del: ["Deleted", "--g-del", "Set by Sikemux, kept readable"],
    ren: ["Renamed", "--g-ren", "Set by Sikemux, kept readable"],
};

export interface InspectorGroup {
    n: string;
    p: string[];
    d?: string[];
    ansi?: boolean;
}

export interface InspectorTab {
    id: string;
    name: string;
    groups: InspectorGroup[];
}

export const INSPECTOR_TABS: InspectorTab[] = [
    {
        id: "ui",
        name: "Interface",
        groups: [
            { n: "Surfaces", p: ["chrome.bg", "chrome.bgDim", "chrome.bgRaised"], d: ["raised"] },
            { n: "Text", p: ["chrome.ink", "chrome.inkDim", "chrome.inkMuted"], d: ["secondary"] },
            { n: "Accent", p: ["chrome.acc", "chrome.accLine", "chrome.accDim", "chrome.hl"] },
            { n: "Borders", p: ["chrome.line"], d: ["border", "borderStrong"] },
            { n: "Status", p: ["chrome.danger"], d: ["live", "warn"] },
            { n: "Diff and git", p: [], d: ["add", "mod", "del", "ren"] },
        ],
    },
    {
        id: "code",
        name: "Code",
        groups: [
            { n: "Editor", p: TOKEN_ORDER.editor.map((k) => `editor.${k}`) },
            { n: "Syntax", p: TOKEN_ORDER.highlight.map((k) => `highlight.${k}`) },
        ],
    },
    {
        id: "term",
        name: "Terminal",
        groups: [
            { n: "Terminal", p: TOKEN_ORDER.terminal.slice(0, 5).map((k) => `terminal.${k}`) },
            { n: "ANSI", ansi: true, p: TOKEN_ORDER.terminal.slice(5).map((k) => `terminal.${k}`) },
        ],
    },
    { id: "shape", name: "Shape", groups: [] },
];

export const STYLE_DEFAULTS: ThemeStyle = {
    corners: 1,
    gap: 10,
    inset: 10,
    uiFont: "",
    monoFont: "",
    density: 1,
    borders: 1,
    shadows: 1,
};

export const BACKDROP_DEFAULTS: { kind: BackdropKind; strength: number; coverage: BackdropCoverage } = {
    kind: "grain",
    strength: 1,
    coverage: "band",
};

export type StyleSliderKey = "corners" | "density" | "borders" | "shadows" | "gap" | "inset";

export const STYLE_SLIDERS: Record<StyleSliderKey, [string, number, number, number]> = {
    corners: ["Corners", 0, 2, 0.05],
    density: ["Density", 0.85, 1.3, 0.01],
    borders: ["Borders", 1, 2, 0.1],
    shadows: ["Shadows", 0, 2, 0.05],
    gap: ["Gap", 0, 24, 1],
    inset: ["Inset", 0, 24, 1],
};

export const words = (key: string) =>
    key
        .replace(/([A-Z])/g, " $1")
        .toLowerCase()
        .replace(/^./, (c) => c.toUpperCase());

export const nameOf = (path: string) => TOKEN_NAMES[path] || words(path.split(".")[1] ?? path);

export const kebab = (key: string) => key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

export const cssVar = (path: string) => {
    const [g, k] = path.split(".");
    return `--${g[0]}-${kebab(k)}`;
};

export const slugify = (input: string) =>
    input
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "")
        .slice(0, MAX_NAME_CHARS);

export function isValidColor(raw: string): boolean {
    if (typeof raw !== "string") return false;
    const c = raw.trim();
    if (c === "transparent") return true;
    if (/^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(c)) return true;
    const m = c.match(/^rgba?\(([^)]+)\)$/i);
    if (!m) return false;
    const parts = m[1].split(",").map((s) => Number(s.trim()));
    if (parts.some((n) => !Number.isFinite(n))) return false;
    if (parts.length === 3) return parts.every((v) => v >= 0 && v <= 255);
    if (parts.length === 4) return parts.slice(0, 3).every((v) => v >= 0 && v <= 255) && parts[3] >= 0 && parts[3] <= 1;
    return false;
}

export function parseColor(raw: string | undefined): RGBA {
    if (!raw || raw.trim() === "transparent") return [0, 0, 0, 0];
    const c = raw.trim();
    if (c[0] === "#") {
        let h = c.slice(1);
        if (h.length === 3) h = [...h].map((x) => x + x).join("");
        const n = parseInt(h.slice(0, 6), 16);
        if (Number.isNaN(n)) return [0, 0, 0, 1];
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255, h.length >= 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1];
    }
    const m = c.match(/rgba?\(([^)]+)\)/i);
    if (m) {
        const p = m[1]
            .split(/[,\s/]+/)
            .filter(Boolean)
            .map(Number);
        return [p[0] ?? 0, p[1] ?? 0, p[2] ?? 0, p[3] ?? 1];
    }
    return [0, 0, 0, 1];
}

const hex2 = (x: number) => Math.round(Math.max(0, Math.min(255, x))).toString(16).padStart(2, "0");

export function formatColor([r, g, b, a = 1]: RGBA): string {
    if (a <= 0) return "transparent";
    return a >= 0.995
        ? `#${hex2(r)}${hex2(g)}${hex2(b)}`
        : `rgba(${Math.round(r)},${Math.round(g)},${Math.round(b)},${Number(a.toFixed(3))})`;
}

const srgbToLinear = (x: number) => {
    const v = x / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
};

export const luminance = ([r, g, b]: [number, number, number] | RGBA) =>
    0.2126 * srgbToLinear(r) + 0.7152 * srgbToLinear(g) + 0.0722 * srgbToLinear(b);

const compositeOver = (fg: RGBA, bg: RGBA): RGBA => [
    fg[0] * fg[3] + bg[0] * (1 - fg[3]),
    fg[1] * fg[3] + bg[1] * (1 - fg[3]),
    fg[2] * fg[3] + bg[2] * (1 - fg[3]),
    1,
];

export function contrastRatio(fgRaw: string, bgRaw: string): number {
    const bg = parseColor(bgRaw);
    const fg = compositeOver(parseColor(fgRaw), bg);
    const l1 = luminance(fg);
    const l2 = luminance(bg);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

export function toHsv([r, g, b]: RGBA): [number, number, number] {
    const nr = r / 255;
    const ng = g / 255;
    const nb = b / 255;
    const mx = Math.max(nr, ng, nb);
    const mn = Math.min(nr, ng, nb);
    const d = mx - mn;
    let h = 0;
    if (d) {
        h = mx === nr ? ((ng - nb) / d) % 6 : mx === ng ? (nb - nr) / d + 2 : (nr - ng) / d + 4;
        h *= 60;
        if (h < 0) h += 360;
    }
    return [h, mx ? d / mx : 0, mx];
}

export function fromHsv(h: number, s: number, v: number): [number, number, number] {
    const f = (n: number) => {
        const k = (n + h / 60) % 6;
        return 255 * (v - v * s * Math.max(0, Math.min(k, 4 - k, 1)));
    };
    return [f(5), f(3), f(1)];
}

export const sameColor = (a: string, b: string) => formatColor(parseColor(a)) === formatColor(parseColor(b));

const round2 = (n: number) => Math.round(n * 100) / 100;
const clamp = (n: number, min: number, max: number) => round2(Math.min(max, Math.max(min, n)));

export function sanitizeFontName(raw: string): string {
    return raw
        .trim()
        .replace(/[/\\:";{}\x00-\x1f\x7f]/g, "")
        .slice(0, MAX_NAME_CHARS);
}

export function clampStyle(style: Partial<ThemeStyle>): ThemeStyle {
    return {
        corners: clamp(Number.isFinite(style.corners) ? Number(style.corners) : STYLE_DEFAULTS.corners, 0, 2),
        gap: clamp(Number.isFinite(style.gap) ? Number(style.gap) : STYLE_DEFAULTS.gap, 0, 24),
        inset: clamp(Number.isFinite(style.inset) ? Number(style.inset) : STYLE_DEFAULTS.inset, 0, 24),
        uiFont: sanitizeFontName(typeof style.uiFont === "string" ? style.uiFont : ""),
        monoFont: sanitizeFontName(typeof style.monoFont === "string" ? style.monoFont : ""),
        density: clamp(Number.isFinite(style.density) ? Number(style.density) : STYLE_DEFAULTS.density, 0.85, 1.3),
        borders: clamp(Number.isFinite(style.borders) ? Number(style.borders) : STYLE_DEFAULTS.borders, 1, 2),
        shadows: clamp(Number.isFinite(style.shadows) ? Number(style.shadows) : STYLE_DEFAULTS.shadows, 0, 2),
    };
}

export function styleDiff(style: ThemeStyle): Partial<ThemeStyle> {
    const clamped = clampStyle(style);
    const out: Partial<ThemeStyle> = {};
    (Object.keys(STYLE_DEFAULTS) as (keyof ThemeStyle)[]).forEach((k) => {
        if (clamped[k] !== STYLE_DEFAULTS[k]) {
            (out as Record<string, unknown>)[k] = clamped[k];
        }
    });
    return out;
}

export function backdropDiff(bd: { kind: BackdropKind; strength: number; coverage: BackdropCoverage }): Partial<ThemeBackdrop> {
    const out: Partial<ThemeBackdrop> = {};
    const strength = clamp(Number.isFinite(bd.strength) ? bd.strength : BACKDROP_DEFAULTS.strength, 0, 2);
    if (bd.kind !== BACKDROP_DEFAULTS.kind) out.kind = bd.kind;
    if (strength !== BACKDROP_DEFAULTS.strength) out.strength = strength;
    if (bd.coverage !== BACKDROP_DEFAULTS.coverage) out.coverage = bd.coverage;
    return out;
}

export function buildThemePayload(
    name: string,
    fallbackId: string,
    colors: ThemeColors,
    style: ThemeStyle,
    bd: { kind: BackdropKind; strength: number; coverage: BackdropCoverage }
): Theme {
    const cleanName = name.replace(/[\x00-\x1f\x7f]/g, "").trim().slice(0, MAX_NAME_CHARS);
    const finalName = cleanName || "Custom Theme";
    const id = slugify(finalName) || slugify(fallbackId) || "custom-theme";
    const dark = luminance(parseColor(colors.chrome.bg)) < 0.3;
    const payload: Theme = {
        id,
        name: finalName,
        dark,
        chrome: { ...colors.chrome },
        editor: { ...colors.editor },
        highlight: { ...colors.highlight },
        terminal: { ...colors.terminal },
    };
    const st = styleDiff(style);
    if (Object.keys(st).length > 0) payload.style = st;
    const bdd = backdropDiff(bd);
    if (Object.keys(bdd).length > 0) payload.backdrop = bdd;
    return payload;
}

export function encodeBase64UrlUtf8(text: string): string {
    const bytes = new TextEncoder().encode(text);
    let binary = "";
    for (let i = 0; i < bytes.length; i += 0x8000) {
        binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    }
    return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function decodeBase64UrlUtf8(encoded: string): string {
    const normalized = encoded.trim().replace(/-/g, "+").replace(/_/g, "/");
    const pad = normalized.length % 4 === 0 ? "" : "=".repeat(4 - (normalized.length % 4));
    const binary = atob(normalized + pad);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
}

export interface ValidationResult {
    ok: boolean;
    error?: string;
    json: string;
    encoded: string;
    jsonBytes: number;
    encodedBytes: number;
    deepLink: string;
    contrast: number;
}

export function validateThemeForApp(
    rawName: string,
    fallbackId: string,
    colors: ThemeColors,
    style: ThemeStyle,
    bd: { kind: BackdropKind; strength: number; coverage: BackdropCoverage }
): ValidationResult {
    const payload = buildThemePayload(rawName, fallbackId, colors, style, bd);
    const json = JSON.stringify(payload);
    const jsonBytes = new TextEncoder().encode(json).length;
    const encoded = encodeBase64UrlUtf8(json);
    const encodedBytes = encoded.length;
    const deepLink = `sikemux://theme?data=${encoded}`;
    const contrast = contrastRatio(payload.chrome.ink, payload.chrome.bg);

    const trimmedName = rawName.trim();
    if (!trimmedName || trimmedName.length > MAX_NAME_CHARS) {
        return { ok: false, error: `Theme name must be 1 to ${MAX_NAME_CHARS} characters`, json, encoded, jsonBytes, encodedBytes, deepLink, contrast };
    }
    if (/[\x00-\x1f\x7f]/.test(trimmedName)) {
        return { ok: false, error: "Theme name has invalid control characters", json, encoded, jsonBytes, encodedBytes, deepLink, contrast };
    }
    if (!payload.id || !/^[a-zA-Z0-9._-]+$/.test(payload.id)) {
        return { ok: false, error: "Theme id must be a valid slug", json, encoded, jsonBytes, encodedBytes, deepLink, contrast };
    }
    for (const path of ALL_TOKENS) {
        const [g, k] = path.split(".") as [ColorGroup, string];
        const value = (payload[g] as unknown as Record<string, string>)[k];
        if (!isValidColor(value)) {
            return { ok: false, error: `${path} is not a valid colour`, json, encoded, jsonBytes, encodedBytes, deepLink, contrast };
        }
    }
    if (contrast < MIN_INK_CONTRAST) {
        return {
            ok: false,
            error: `Text on Ground is ${contrast.toFixed(1)}:1 and needs at least ${MIN_INK_CONTRAST}:1`,
            json,
            encoded,
            jsonBytes,
            encodedBytes,
            deepLink,
            contrast,
        };
    }
    if (jsonBytes > MAX_LINK_JSON_BYTES) {
        return { ok: false, error: "Theme JSON exceeds the 24 KB app link limit", json, encoded, jsonBytes, encodedBytes, deepLink, contrast };
    }
    if (encodedBytes > MAX_LINK_ENCODED_BYTES) {
        return { ok: false, error: "Theme link exceeds the 32 KB app link limit", json, encoded, jsonBytes, encodedBytes, deepLink, contrast };
    }
    return { ok: true, json, encoded, jsonBytes, encodedBytes, deepLink, contrast };
}

export function parseGhosttyTheme(text: string, base: Theme, fallbackName = "Imported Ghostty"): Theme | null {
    const map: Record<string, string> = {};
    const palette: Record<number, string> = {};
    for (const line of text.split(/\r?\n/)) {
        const clean = line.trim();
        if (!clean || clean.startsWith("#")) continue;
        const eq = clean.indexOf("=");
        if (eq === -1) continue;
        const key = clean.slice(0, eq).trim();
        const val = clean.slice(eq + 1).trim();
        if (key === "palette") {
            const peq = val.indexOf("=");
            if (peq === -1) continue;
            const idx = Number(val.slice(0, peq).trim());
            const hex = val.slice(peq + 1).trim().replace(/^#/, "");
            if (idx >= 0 && idx < 16 && /^[0-9a-f]{6}$/i.test(hex)) palette[idx] = `#${hex.toLowerCase()}`;
        } else {
            const hex = val.replace(/^#/, "");
            if (/^[0-9a-f]{6}$/i.test(hex)) map[key] = `#${hex.toLowerCase()}`;
        }
    }
    if (!map.background || !map.foreground) return null;
    const ansiKeys = [
        "black",
        "red",
        "green",
        "yellow",
        "blue",
        "magenta",
        "cyan",
        "white",
        "brightBlack",
        "brightRed",
        "brightGreen",
        "brightYellow",
        "brightBlue",
        "brightMagenta",
        "brightCyan",
        "brightWhite",
    ] as const;
    const cloned: Theme = JSON.parse(JSON.stringify(base));
    cloned.name = fallbackName;
    cloned.id = slugify(fallbackName) || "ghostty-theme";
    const bg = map.background;
    const fg = map.foreground;
    const acc = palette[4] || palette[5] || map["cursor-color"] || base.chrome.acc;
    const accRgba = parseColor(acc);
    const bgRgba = parseColor(bg);
    const fgRgba = parseColor(fg);
    const mix = (a: RGBA, b: RGBA, t: number) => formatColor([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t, 1]);
    const dark = luminance(bgRgba) < 0.3;
    cloned.dark = dark;
    cloned.chrome = {
        bg,
        bgDim: mix(bgRgba, dark ? [0, 0, 0, 1] : [255, 255, 255, 1], 0.25),
        bgRaised: mix(bgRgba, fgRgba, 0.08),
        ink: fg,
        inkDim: mix(fgRgba, bgRgba, 0.42),
        inkMuted: mix(fgRgba, bgRgba, 0.6),
        acc,
        accLine: `rgba(${Math.round(accRgba[0])},${Math.round(accRgba[1])},${Math.round(accRgba[2])},0.3)`,
        accDim: `rgba(${Math.round(accRgba[0])},${Math.round(accRgba[1])},${Math.round(accRgba[2])},0.1)`,
        line: mix(bgRgba, fgRgba, 0.14),
        hl: `rgba(${Math.round(accRgba[0])},${Math.round(accRgba[1])},${Math.round(accRgba[2])},0.06)`,
        danger: palette[1] || base.chrome.danger,
    };
    cloned.editor = {
        ...cloned.editor,
        fg,
        bg: "transparent",
        caret: map["cursor-color"] || acc,
        selection: map["selection-background"] || mix(bgRgba, accRgba, 0.24),
        activeLine: `rgba(${Math.round(accRgba[0])},${Math.round(accRgba[1])},${Math.round(accRgba[2])},0.06)`,
        gutter: mix(fgRgba, bgRgba, 0.62),
        gutterActive: acc,
        indent: mix(bgRgba, fgRgba, 0.12),
        indentActive: mix(bgRgba, fgRgba, 0.24),
    };
    cloned.highlight = {
        keyword: palette[5] || acc,
        string: palette[2] || base.highlight.string,
        comment: palette[8] || mix(fgRgba, bgRgba, 0.55),
        number: palette[3] || base.highlight.number,
        function: palette[4] || acc,
        type: palette[6] || palette[3] || base.highlight.type,
        variable: fg,
        property: palette[14] || palette[6] || fg,
        tag: palette[1] || base.highlight.tag,
        operator: mix(fgRgba, bgRgba, 0.35),
        link: palette[6] || acc,
        invalid: palette[1] || base.highlight.invalid,
        meta: palette[8] || mix(fgRgba, bgRgba, 0.5),
        heading: acc,
    };
    cloned.terminal.background = bg;
    cloned.terminal.foreground = fg;
    cloned.terminal.cursor = map["cursor-color"] || acc;
    cloned.terminal.cursorAccent = map["cursor-text"] || bg;
    cloned.terminal.selectionBackground = map["selection-background"] || mix(bgRgba, accRgba, 0.26);
    ansiKeys.forEach((k, i) => {
        if (palette[i]) cloned.terminal[k] = palette[i];
    });
    return cloned;
}
