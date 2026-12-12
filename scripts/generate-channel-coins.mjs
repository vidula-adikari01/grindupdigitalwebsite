// Draws the motion-blurred 3D coins used by components/catch/channels.tsx.
// The blur is baked into the image so the browser only has to move one picture per icon.
// Run: node scripts/generate-channel-coins.mjs
import sharp from "sharp";

const ICON = 240; // coin diameter in pixels
const CANVAS = ICON * 1.4; // extra room for the raised edge and the smear
const PAD = (CANVAS - ICON) / 2;
const BLUR = ICON * 0.13; // total sideways smear
const COPIES = 33;

const gradient = (x1, y1, x2, y2, stops) =>
  `<linearGradient id="bg" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops
    .map(([offset, color]) => `<stop offset="${offset}" stop-color="${color}"/>`)
    .join("")}</linearGradient>`;

const channels = {
  whatsapp: {
    fill: gradient(0, 0, 0, 1, [[0, "#25D366"], [1, "#25D366"]]),
    glyph: `<path d="M3.5 20.5l1.3-4.2a8.5 8.5 0 1 1 3 3z" fill="none" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M9 7.8c.4 0 .7 0 1 .7l.7 1.7-.7 1c.8 1.5 2 2.7 3.6 3.4l.8-.9 1.9.9c0 1.2-1 2-2 2-3 0-6.7-3.6-6.7-6.5 0-1.2.7-2.3 1.4-2.3Z" fill="#fff"/>`,
  },
  messenger: {
    fill: gradient(0.67, 0.03, 0.33, 0.97, [[0, "#a033ff"], [0.75, "#0099ff"]]),
    glyph: `<path d="M12 2.5c-5.4 0-9.5 4-9.5 9.2 0 2.8 1.1 5.1 3 6.8v3.2l3-1.6c1.1.3 2.3.5 3.5.5 5.4 0 9.5-4 9.5-9.1S17.4 2.5 12 2.5Z" fill="#fff"/>
      <path d="M6.5 14.5l3.8-5.4 2.7 2.2 4.5-2.2-3.8 5.4-2.7-2.2z" fill="#0f8cff"/>`,
  },
  instagram: {
    fill: gradient(0, 1, 1, 0, [[0, "#f9a03f"], [0.5, "#e1306c"], [1, "#833ab4"]]),
    glyph: `<g fill="none" stroke="#fff" stroke-width="2"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r="0.6" fill="#fff"/></g>`,
  },
  facebook: {
    fill: gradient(0, 0, 0, 1, [[0, "#1877F2"], [1, "#1877F2"]]),
    glyph: `<path d="M13.5 22v-8h2.8l.5-3.5h-3.3V8.3c0-1 .4-1.8 1.9-1.8h1.6V3.4c-.3 0-1.3-.2-2.5-.2-2.6 0-4.3 1.6-4.3 4.5v2.8H7.4V14h2.8v8z" fill="#fff"/>`,
  },
};

function coin({ fill, glyph }) {
  const r = ICON / 2;
  const c = PAD + r;
  const size = ICON * 0.64;
  const at = c - size / 2;
  const place = `translate(${at} ${at}) scale(${size / 24})`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${CANVAS}" height="${CANVAS}">
    <defs>${fill}
      <linearGradient id="light" x1="0.15" y1="0.1" x2="0.85" y2="0.9">
        <stop offset="0" stop-color="#fff" stop-opacity="0.55"/><stop offset="0.3" stop-color="#fff" stop-opacity="0"/>
        <stop offset="0.7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.28"/>
      </linearGradient>
    </defs>
    <circle cx="${c + ICON * 0.07}" cy="${c + ICON * 0.04}" r="${r}" fill="url(#bg)"/>
    <circle cx="${c + ICON * 0.07}" cy="${c + ICON * 0.04}" r="${r}" fill="#000" opacity="0.45"/>
    <circle cx="${c}" cy="${c}" r="${r}" fill="url(#bg)"/>
    <circle cx="${c}" cy="${c}" r="${r}" fill="url(#light)"/>
    <g transform="translate(6 8)" opacity="0.28"><g transform="${place}" style="filter:brightness(0)">${glyph.replaceAll("#fff", "#000").replaceAll("#0f8cff", "#000")}</g></g>
    <g transform="${place}">${glyph}</g>
  </svg>`;
}

for (const [name, channel] of Object.entries(channels)) {
  const { data, info } = await sharp(Buffer.from(coin(channel))).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width, height } = info;
  const out = Buffer.alloc(data.length);

  // Average shifted copies of the coin, weighting colour by alpha so edges do not darken.
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      let r = 0, g = 0, b = 0, a = 0;
      for (let i = 0; i < COPIES; i++) {
        const sx = Math.round(x - (i / (COPIES - 1) - 0.5) * BLUR);
        if (sx < 0 || sx >= width) continue;
        const p = (y * width + sx) * 4;
        const alpha = data[p + 3];
        r += data[p] * alpha;
        g += data[p + 1] * alpha;
        b += data[p + 2] * alpha;
        a += alpha;
      }
      if (!a) continue;
      const q = (y * width + x) * 4;
      out[q] = r / a;
      out[q + 1] = g / a;
      out[q + 2] = b / a;
      out[q + 3] = a / COPIES;
    }
  }

  await sharp(out, { raw: { width, height, channels: 4 } }).webp({ quality: 90 }).toFile(`public/catch/coins/${name}.webp`);
}
