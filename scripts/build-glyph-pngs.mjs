#!/usr/bin/env node
/**
 * Export the hand-drawn glyph set (src/components/ui/Glyphs.tsx) as
 * transparent 512px PNGs — ink and white — for use in Canva, slides,
 * printables, anywhere a raster component is easier than the React source.
 *
 * The path data below mirrors Glyphs.tsx exactly; if a glyph changes there,
 * change it here too and re-run:  node scripts/build-glyph-pngs.mjs
 * Output: assets/design/glyphs/ (canonical) and public/design/glyphs/ (served).
 */
import { Resvg } from "@resvg/resvg-js";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT_DIRS = [join(root, "assets/design/glyphs"), join(root, "public/design/glyphs")];
const SIZE = 512;
const INK = "#141414";
const WHITE = "#f5f5f5";

/** name -> list of path strings (24-unit frame, stroke 1.5). Seal is special. */
const GLYPHS = {
  "book-open": [
    "M12 6c-1.8-1.4-4.2-2-8-2v14c3.8 0 6.2.6 8 2 1.8-1.4 4.2-2 8-2V4c-3.8 0-6.2.6-8 2z",
    "M12 6v14",
    "M6.5 8.3c1.5.2 2.7.7 3.8 1.4M13.7 9.7c1.1-.7 2.3-1.2 3.8-1.4",
  ],
  documents: [
    "M8 3.5h7l4 4V20a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1v-15.5a1 1 0 0 1 1-1z",
    "M15 3.5v4h4",
    "M9.8 12h5.4M9.8 15.5h5.4",
  ],
  rose: [
    "M12 3.5c2 1.3 3 3 3 4.8 0 2.1-1.3 3.7-3 3.7s-3-1.6-3-3.7c0-1.8 1-3.5 3-4.8z",
    "M12 6c1 .8 1.4 1.7 1.2 2.7-.2.9-1 1.3-1.9 1.1",
    "M12 12c-.2 3-1.2 5.8-3.2 8.5",
    "M10.4 15.8c-2 .2-3.6-.7-4.4-2.6 2-.2 3.6.7 4.4 2.6z",
    "M11.2 18.6c1.8-.3 3-.1 4 1-1.7.8-3.1.6-4-1z",
  ],
  flag: [
    "M6 21.5v-18",
    "M6 4.8c2.4-1.1 4.8-1.1 7.2 0 1.4.7 2.9.9 4.8.4v6c-1.9.5-3.4.3-4.8-.4-2.4-1.1-4.8-1.1-7.2 0",
    "M6 4.8v5.4",
  ],
  capitol: [
    "M3 9.5 12 4l9 5.5",
    "M4.5 9.5h15",
    "M6.5 12v6M10.2 12v6M13.8 12v6M17.5 12v6",
    "M5 18h14",
    "M4 20.5h16",
  ],
  helix: [
    "M7 3c6 3 6 6 0 9s-6 6 0 9",
    "M17 3c-6 3-6 6 0 9s6 6 0 9",
    "M8.3 5.9h7.4M9.2 10.1h5.6M9.2 13.9h5.6M8.3 18.1h7.4",
  ],
  triangle: [
    "M12 3a9 9 0 1 1-.01 0z",
    "M6.5 17.5h11L6.5 7.5v10z",
    "M6.5 14.5h3v3",
  ],
  magnifier: [
    "M10.5 4a6.5 6.5 0 1 1-.01 0z",
    "M15.2 15.2 21 21",
    "M8 10.5h5M10.5 8v5",
  ],
  graph: [
    "M4 3v17h17",
    "M7 15l4-5 3 2.5L20 6",
    "M16.8 6H20v3.2",
  ],
  leaf: [
    "M5 19C5 10.5 10 4.5 20 4c.5 10-5.5 15-15 15z",
    "M5 19c3-5 7-9 12-12",
    "M5 19c-.4 1-1 1.9-2 2.6",
  ],
  quill: [
    "M20 3.5c-6.5.3-12.5 4.3-15 11L3.5 20 9 18.5c6.7-2.5 10.7-8.5 11-15z",
    "M5 19c3-6 7-10 12-12.5",
    "M9.5 14.5l4-1M12.5 10.5l4-1.2",
  ],
  scales: [
    "M12 20.5v-15",
    "M12 5.5H5m7 0h7",
    "M12 3v2.5",
    "M5 5.5 2.8 11h4.4L5 5.5zM19 5.5 16.8 11h4.4L19 5.5z",
    "M9.5 20.5h5",
  ],
  microscope: [
    "M13.5 3 21 10.5l-3 3-7.5-7.5z",
    "M10.5 10.5c-.8 3.8.8 6.8 3.8 7.8",
    "M6.5 13.5h6.5",
    "M9.8 13.5c-.3 2.5.5 4.5 2.2 7",
    "M4.5 20.5H19",
  ],
  sparkle: ["M12 3c.8 4.8 2.2 7.2 9 9-6.8 1.8-8.2 4.2-9 9-.8-4.8-2.2-7.2-9-9 6.8-1.8 8.2-4.2 9-9z"],
};

const SEAL_CENTRES = [
  [8, 8], [12, 8], [16, 8],
  [12, 12],
  [8, 16], [12, 16], [16, 16],
];

function svgFor(name, color) {
  if (name === "seal") {
    const rects = SEAL_CENTRES.map(
      ([cx, cy]) => `<rect x="${cx - 1.55}" y="${cy - 1.55}" width="3.1" height="3.1" transform="rotate(45 ${cx} ${cy})"/>`,
    ).join("");
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${SIZE}" height="${SIZE}" viewBox="0 0 24 24" fill="${color}">${rects}</svg>`;
  }
  const paths = GLYPHS[name].map((d) => `<path d="${d}"/>`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${SIZE}" height="${SIZE}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;
}

for (const dir of OUT_DIRS) mkdirSync(dir, { recursive: true });

const names = [...Object.keys(GLYPHS), "seal"];
let count = 0;
for (const name of names) {
  for (const [suffix, color] of [["ink", INK], ["white", WHITE]]) {
    const png = new Resvg(svgFor(name, color), {
      fitTo: { mode: "width", value: SIZE },
      background: "rgba(0,0,0,0)",
    }).render().asPng();
    for (const dir of OUT_DIRS) writeFileSync(join(dir, `${name}-${suffix}.png`), png);
    count += 1;
  }
}
console.log(`Wrote ${count} glyph PNGs (${names.length} glyphs × ink/white) to assets/design/glyphs and public/design/glyphs`);
