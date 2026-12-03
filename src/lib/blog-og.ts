import sharp from "sharp";

interface BlogOgOptions {
    kicker: string;
    title: string;
    description: string;
    meta: string;
    pathLabel: string;
}

const escapeXml = (value: string): string =>
    value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&apos;");

const wrapLines = (text: string, maxChars: number, maxLines: number): string[] => {
    const words = text.trim().split(/\s+/).filter(Boolean);
    const lines: string[] = [];
    let current = "";
    let truncated = false;

    for (let i = 0; i < words.length; i++) {
        const word = words[i];
        const candidate = current ? `${current} ${word}` : word;
        if (candidate.length <= maxChars) {
            current = candidate;
            continue;
        }
        if (lines.length === maxLines - 1) {
            truncated = true;
            break;
        }
        if (current) lines.push(current);
        current = word;
    }

    if (current) {
        if (truncated) {
            const trimmed = current.length >= maxChars ? current.slice(0, maxChars - 1) : current;
            lines.push(`${trimmed.replace(/[.,;:!?—-]+$/, "")}…`);
        } else {
            lines.push(current);
        }
    }

    return lines;
};

export const renderBlogOgJpeg = async (opts: BlogOgOptions): Promise<Uint8Array> => {
    const titleLines = wrapLines(opts.title, 34, 3);
    const descLines = wrapLines(opts.description, 68, 2);

    const titleSize = titleLines.length >= 3 ? 46 : 54;
    const titleLineHeight = Math.round(titleSize * 1.15);
    const titleStartY = 232;
    const descStartY = titleStartY + titleLines.length * titleLineHeight + 28;

    const titleMarkup = titleLines
        .map(
            (line, idx) =>
                `<text x="96" y="${titleStartY + idx * titleLineHeight}" font-family="Figtree, Helvetica Neue, Arial, sans-serif" font-size="${titleSize}" font-weight="600" letter-spacing="-1.2" fill="#e7e5ef">${escapeXml(line)}</text>`,
        )
        .join("");

    const descMarkup = descLines
        .map(
            (line, idx) =>
                `<text x="96" y="${descStartY + idx * 34}" font-family="Figtree, Helvetica Neue, Arial, sans-serif" font-size="22" font-weight="400" fill="#b0acc0">${escapeXml(line)}</text>`,
        )
        .join("");

    const kickerText = opts.kicker.toUpperCase();
    const kickerWidth = Math.max(120, kickerText.length * 10 + 34);

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#060607" />
  <rect x="56" y="0" width="1088" height="630" fill="#060607" />
  <line x1="56" y1="0" x2="56" y2="630" stroke="#1e1e21" stroke-width="1" />
  <line x1="1144" y1="0" x2="1144" y2="630" stroke="#1e1e21" stroke-width="1" />
  <line x1="0" y1="116" x2="1200" y2="116" stroke="#1e1e21" stroke-width="1" />
  <line x1="0" y1="528" x2="1200" y2="528" stroke="#1e1e21" stroke-width="1" />
  <rect x="54" y="114" width="5" height="5" fill="#55526a" />
  <rect x="1142" y="114" width="5" height="5" fill="#55526a" />
  <rect x="54" y="526" width="5" height="5" fill="#55526a" />
  <rect x="1142" y="526" width="5" height="5" fill="#55526a" />

  <svg x="96" y="45" width="28" height="28" viewBox="82 24 265 265">
    <g fill="#a277ff">
      <polygon points="257,72 331,29 331,114" />
      <polygon points="98,199 172,241 98,284" />
      <path d="M108 54 C100 72, 96 90, 98 104 C100 119, 106 133, 121 144 C129 151, 139 158, 151 164 L286 223 C297 228, 306 236, 313 245 C317 250, 320 255, 321 259 C327 246, 331 229, 331 209 C330 201, 328 194, 324 189 C319 181, 314 175, 308 169 C300 162, 290 155, 278 149 L143 90 C137 87, 132 84, 128 80 C122 76, 117 71, 108 54 Z" />
    </g>
  </svg>
  <text x="136" y="66" font-family="Figtree, Helvetica Neue, Arial, sans-serif" font-size="22" font-weight="600" letter-spacing="-0.4" fill="#e7e5ef">Sikemux</text>
  <text x="234" y="65" font-family="JetBrains Mono, Menlo, monospace" font-size="14" fill="#7c788e">/ ENGINEERING</text>

  <rect x="${1104 - kickerWidth}" y="44" width="${kickerWidth}" height="32" rx="16" fill="#a277ff" fill-opacity="0.14" stroke="#a277ff" stroke-opacity="0.45" />
  <text x="${1104 - kickerWidth / 2}" y="65" text-anchor="middle" font-family="JetBrains Mono, Menlo, monospace" font-size="13" font-weight="500" letter-spacing="1.2" fill="#a277ff">${escapeXml(kickerText)}</text>

  <rect x="96" y="156" width="44" height="4" rx="2" fill="#a277ff" />
  ${titleMarkup}
  ${descMarkup}

  <rect x="57" y="529" width="1086" height="101" fill="#0b0b0d" />
  <text x="96" y="586" font-family="JetBrains Mono, Menlo, monospace" font-size="16" fill="#b0acc0">${escapeXml(opts.meta)}</text>
  <text x="1104" y="586" text-anchor="end" font-family="JetBrains Mono, Menlo, monospace" font-size="16" fill="#7c788e">${escapeXml(opts.pathLabel)}</text>
</svg>`;

    const buffer = await sharp(new TextEncoder().encode(svg)).jpeg({ quality: 90, mozjpeg: true }).toBuffer();
    return new Uint8Array(buffer.buffer, buffer.byteOffset, buffer.byteLength);
};
