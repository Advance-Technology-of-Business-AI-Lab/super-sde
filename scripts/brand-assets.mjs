// Original vector artwork. Sharp is installed by Astro's image pipeline.
import sharp from "sharp";
import { writeFile, mkdir } from "node:fs/promises";
import { vertices, edges, project } from "../src/concept/model.ts";
await mkdir("public/icons", { recursive: true });
const path =
  "M5 12L20 4L35 12V28L20 36L5 28ZM13 16L20 12L27 16V24L20 28L13 24ZM5 12L13 16M20 4V12M35 12L27 16M35 28L27 24M20 36V28M5 28L13 24";
const svg = (bg, fg) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" rx="8" fill="${bg}"/><path d="${path}" fill="none" stroke="${fg}" stroke-width="1.8" stroke-linejoin="round"/></svg>`;
const academic = svg("#f6f5ef", "#245b44"),
  technology = svg("#16132b", "#d3bdff");
await writeFile("public/favicon.svg", academic);
await writeFile("public/icons/favicon-academic.svg", academic);
await writeFile("public/icons/favicon-technology.svg", technology);
await writeFile(
  "public/icons/pinned-tab.svg",
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><path d="${path}" fill="none" stroke="#000" stroke-width="2.3" stroke-linejoin="round"/></svg>`,
);
for (const [size, name] of [
  [32, "favicon-32.png"],
  [180, "apple-touch-icon.png"],
  [192, "icon-192.png"],
  [512, "icon-512.png"],
]) {
  await sharp(Buffer.from(academic))
    .resize(size, size)
    .png()
    .toFile("public/icons/" + name);
}
const pngs = await Promise.all(
  [16, 32, 48].map((s) =>
    sharp(Buffer.from(academic)).resize(s, s).png().toBuffer(),
  ),
);
const header = Buffer.alloc(6 + 16 * 3);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(3, 4);
let offset = header.length;
for (let j = 0; j < 3; j++) {
  const p = 6 + 16 * j;
  header[p] = [16, 32, 48][j];
  header[p + 1] = header[p];
  header.writeUInt16LE(1, p + 4);
  header.writeUInt16LE(32, p + 6);
  header.writeUInt32LE(pngs[j].length, p + 8);
  header.writeUInt32LE(offset, p + 12);
  offset += pngs[j].length;
}
await writeFile("public/favicon.ico", Buffer.concat([header, ...pngs]));
const ps = vertices.map((v) => project(v, 0.58, -0.38, 0.2));
const graph = edges
  .map(
    ([a, b]) =>
      `<line x1="${ps[a].x}" y1="${ps[a].y}" x2="${ps[b].x}" y2="${ps[b].y}"/>`,
  )
  .join("");
const image = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><defs><pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".6" fill="#adbbac"/></pattern></defs><rect width="1200" height="630" fill="#f6f5ef"/><rect x="700" y="70" width="460" height="470" fill="url(#dots)"/><path d="M55 94H1145M55 558H1145" stroke="#a4b3a2"/><g fill="#245b44"><text x="55" y="65" font-family="Arial,sans-serif" font-size="19" letter-spacing="4">SUPERONE</text><text x="1145" y="65" text-anchor="end" font-family="monospace" font-size="12">AN OPEN ENGINEERING CONCEPT</text><text x="55" y="219" font-family="Liberation Serif,serif" font-size="91">Super</text><text x="55" y="309" font-family="Liberation Serif,serif" font-size="91" font-style="italic">Engineer.</text></g><g fill="#526858" font-family="Arial,sans-serif" font-size="23"><text x="58" y="378">One mind. Multiple dimensions.</text><text x="58" y="423" font-size="17">Systems · AI · Ownership · Problem framing</text></g><g transform="translate(620 124) scale(.65)" stroke="#38674f" stroke-width="1.4" stroke-opacity=".65">${graph}${ps.map((p) => `<circle cx="${p.x}" cy="${p.y}" r="4" fill="#245b44" stroke="none"/>`).join("")}</g><text x="55" y="597" font-family="monospace" font-size="13" fill="#526858">FOUR DIMENSIONS / SIXTEEN POSITIONS / OPEN TO DISCUSSION</text><text x="1145" y="597" text-anchor="end" font-family="monospace" font-size="13" fill="#526858">SUPERENGINEER INITIATIVE</text></svg>`;
await sharp(Buffer.from(image)).png().toFile("public/social-preview.png");
await writeFile(
  "public/site.webmanifest",
  JSON.stringify(
    {
      name: "SuperEngineer · SuperOne",
      short_name: "SuperOne",
      description: "An open concept of engineering agency.",
      id: "./",
      start_url: "./",
      scope: "./",
      display: "browser",
      background_color: "#f6f5ef",
      theme_color: "#245b44",
      icons: [
        { src: "icons/icon-192.png", sizes: "192x192", type: "image/png" },
        { src: "icons/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
    },
    null,
    2,
  ),
);
console.log(
  "Generated original favicon family, touch icons, manifest and social preview.",
);
