// SEO audit: crawls a running site from "/" through its internal links and checks every HTML page.
//   node scripts/seo-audit.mjs [baseUrl]        default http://localhost:3200 (a `next start` of the production build)
// Errors (exit 1): missing or duplicate title/description, canonical missing or not `${SITE}${path}`, missing Open Graph
// or Twitter tags, broken internal links, H1 count other than 1.
// Warnings: title over 60 or description outside 70–170 characters.
// ponytail: regex HTML parsing, fine for our own server-rendered markup; switch to a parser if pages get exotic.
const BASE = (process.argv[2] ?? "http://localhost:3200").replace(/\/$/, "");
const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "https://designsystem.sameeracharya.com.np").replace(/\/$/, "");

const decode = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const meta = (head, re) => decode(head.match(re)?.[1] ?? "");

const pages = new Map(); // path -> result
const queue = ["/"];
const seen = new Set(queue);
const broken = [];

while (queue.length) {
  const batch = queue.splice(0, 8);
  await Promise.all(
    batch.map(async (path) => {
      const res = await fetch(BASE + path, { redirect: "manual" });
      if (res.status !== 200) return broken.push(`${path} → ${res.status}`);
      if (!res.headers.get("content-type")?.includes("text/html")) return;
      const html = await res.text();
      const head = html.match(/<head>([\s\S]*?)<\/head>/)?.[1] ?? "";
      const body = html.slice(html.indexOf("</head>"));
      pages.set(path, {
        title: meta(head, /<title>([^<]*)<\/title>/),
        description: meta(head, /<meta name="description" content="([^"]*)"/),
        canonical: meta(head, /<link rel="canonical" href="([^"]*)"/),
        ogTitle: meta(head, /<meta property="og:title" content="([^"]*)"/),
        ogUrl: meta(head, /<meta property="og:url" content="([^"]*)"/),
        ogImage: meta(head, /<meta property="og:image" content="([^"]*)"/),
        twitter: meta(head, /<meta name="twitter:card" content="([^"]*)"/),
        h1: (body.match(/<h1[\s>]/g) ?? []).length,
      });
      for (const [, href] of body.matchAll(/href="([^"]+)"/g)) {
        const url = new URL(decode(href), BASE + path);
        if (url.origin !== new URL(BASE).origin && url.origin !== SITE) continue;
        const p = url.pathname;
        if (p.startsWith("/_next") || /\.[a-z0-9]+$/i.test(p) || seen.has(p)) continue;
        seen.add(p);
        queue.push(p);
      }
    }),
  );
}

const errors = [];
const warnings = [];
const dupes = (key) => {
  const by = new Map();
  for (const [p, r] of pages) by.set(r[key], [...(by.get(r[key]) ?? []), p]);
  for (const [v, ps] of by) if (v && ps.length > 1) errors.push(`duplicate ${key} on ${ps.length} pages: "${v.slice(0, 70)}" (${ps.slice(0, 3).join(", ")})`);
};
for (const [p, r] of pages) {
  if (!r.title) errors.push(`${p}: no title`);
  if (!r.description) errors.push(`${p}: no description`);
  if (r.canonical !== SITE + (p === "/" ? "" : p) && r.canonical !== SITE + p) errors.push(`${p}: canonical "${r.canonical}"`);
  if (!r.ogTitle || !r.ogUrl) errors.push(`${p}: missing og:title/og:url`);
  if (!r.ogImage) errors.push(`${p}: missing og:image`);
  if (!r.twitter) errors.push(`${p}: missing twitter:card`);
  if (r.h1 !== 1) errors.push(`${p}: ${r.h1} h1 elements`);
  if (r.title.length > 60) warnings.push(`${p}: title ${r.title.length} chars`);
  if (r.description && (r.description.length < 70 || r.description.length > 170)) warnings.push(`${p}: description ${r.description.length} chars`);
}
dupes("title");
dupes("description");
for (const b of broken) errors.push(`broken internal link target: ${b}`);

const group = (list) => Object.entries(list.reduce((m, e) => ((m[e.replace(/^\/[^:]*: /, "")] ??= []).push(e), m), {}));
console.log(`Crawled ${pages.size} pages from ${BASE}`);
console.log(`\n${errors.length} errors`);
for (const [kind, list] of group(errors)) console.log(`  ${list.length > 3 ? `${list.length}× ` : ""}${list.length > 3 ? kind : list.join("\n  ")}`);
console.log(`\n${warnings.length} warnings`);
for (const w of warnings.slice(0, 15)) console.log(`  ${w}`);
if (warnings.length > 15) console.log(`  … ${warnings.length - 15} more`);
process.exit(errors.length ? 1 : 0);
