// Elevation shadow generator. Run: node scripts/shadows.mjs  → prints the --elevation-* tokens for styles/theme.css.
// Rules (sources: Material 3 elevation, Josh Comeau "Designing beautiful shadows", Tobias Ahlin layered shadows, Atlassian elevation):
//  1. One light source straight above: x = 0 (Material). Symmetric, so RTL needs no mirroring.
//  2. Level → height in dp, Material's scale: 1, 3, 6, 8, 12.
//  3. Layers double (Comeau/Ahlin): offsets y = h, h/2, h/4 … down to 0.5px, blur = 2 × y (Material: blur = 4 × offset of a dp/2 offset).
//     Small layers keep the contact edge crisp, big ones give the soft ambient falloff.
//  4. Spread tucks large layers under the element: spread = -y/4 for y ≥ 4, so the shadow grows down, not sideways.
//  5. Strength: each layer carries Material's alpha for the level (0.05 … 0.14). Layers stack, so the contact edge
//     is dense and the outer falloff stays light (Comeau: constant alpha per layer; the sum, not one layer, sets weight).
//  6. Colour: tinted to the warm neutral ground, hsl(30 30% 18%) (Comeau: never flat black on a tinted surface).
//     Dark: pure black at 2.5× alpha, because shadows barely read on dark ground; surfaces also lighten with height (Atlassian).
const LEVELS = { 1: { dp: 1, alpha: 0.05 }, 2: { dp: 3, alpha: 0.08 }, 3: { dp: 6, alpha: 0.11 }, 4: { dp: 8, alpha: 0.12 }, 5: { dp: 12, alpha: 0.14 } };
const round = (n) => Math.round(n * 100) / 100;

export function layers(dp) {
  const out = [];
  for (let y = dp; y >= 0.5; y /= 2) out.unshift(round(y));
  return out;
}

export function shadow(level, { color, alphaScale = 1 }) {
  const { dp, alpha } = LEVELS[level];
  const ys = layers(dp);
  const a = Math.min(1, Math.round(alpha * alphaScale * 1000) / 1000);
  const px = (n) => (n === 0 ? "0" : `${n}px`);
  return ys.map((y) => `0 ${px(y)} ${px(round(y * 2))} ${px(y >= 4 ? round(-y / 4) : 0)} ${color.replace("A", a)}`).join(", ");
}

const light = (l) => shadow(l, { color: "hsl(30 30% 18% / A)" });
const dark = (l) => shadow(l, { color: "hsl(0 0% 0% / A)", alphaScale: 2.5 });

// Self-check: every level has more layers (or equal) and a deeper top offset than the one below.
for (let l = 2; l <= 5; l++) {
  const [p, c] = [layers(LEVELS[l - 1].dp), layers(LEVELS[l].dp)];
  if (!(c.length >= p.length && c.at(-1) > p.at(-1))) throw new Error(`level ${l} is not above level ${l - 1}`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  console.log("  /* light */");
  for (const l of [1, 2, 3, 4, 5]) console.log(`  --elevation-${l}: ${light(l)};`);
  console.log("  /* dark */");
  for (const l of [1, 2, 3, 4, 5]) console.log(`  --elevation-${l}: ${dark(l)};`);
}
