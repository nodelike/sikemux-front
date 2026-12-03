import { initWasm, Resvg } from "@resvg/resvg-wasm";
import wasm from "@resvg/resvg-wasm/index_bg.wasm?inline";

// Apart from the card: `astro dev` runs the card's module again on every edit, and resvg refuses to start twice.
await initWasm(fetch(wasm));

export { Resvg };
