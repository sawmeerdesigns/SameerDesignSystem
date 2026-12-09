// SEO audit: crawls a running site from "/" through its internal links and checks every HTML page.
//   node scripts/seo-audit.mjs [baseUrl]        default http://localhost:3200 (a `next start` of the production build)
// Errors (exit 1): missing or duplicate title/description, canonical missing or not `${SITE}${path}`, missing Open Graph
// or Twitter tags, broken internal links, H1 count other than 1, heading levels that skip, JSON-LD that does not parse
// or lacks @context/@type, sitemap/crawl mismatch, malformed sitemap.xml, robots.txt or llms.txt.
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
        levels: [...body.matchAll(/<h([1-6])[\s>]/g)].map((m) => +m[1]),
        ld: [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]),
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
const ldTypes = {};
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
  for (const raw of r.ld) {
    try {
      const ld = JSON.parse(raw);
      if (ld["@context"] !== "https://schema.org" || !ld["@type"]) errors.push(`${p}: JSON-LD without schema.org @context/@type`);
      ldTypes[ld["@type"]] = (ldTypes[ld["@type"]] ?? 0) + 1;
    } catch {
      errors.push(`${p}: JSON-LD does not parse`);
    }
  }
  if (r.levels.some((l, i) => i && l > r.levels[i - 1] + 1)) errors.push(`${p}: heading levels skip`);
  if (r.title.length > 60) warnings.push(`${p}: title ${r.title.length} chars`);
  if (r.description && (r.description.length < 70 || r.description.length > 170)) warnings.push(`${p}: description ${r.description.length} chars`);
}
dupes("title");
dupes("description");
for (const b of broken) errors.push(`broken internal link target: ${b}`);

const sitemap = await (await fetch(`${BASE}/sitemap.xml`)).text();
const listed = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(SITE, "") || "/"));
for (const p of pages.keys()) if (!listed.has(p)) errors.push(`${p}: not in sitemap.xml`);
for (const p of listed) if (!pages.has(p)) errors.push(`${p}: in sitemap.xml but not linked from the site`);
if (!/^<\?xml version="1.0" encoding="UTF-8"\?>\s*<urlset xmlns="http:\/\/www.sitemaps.org\/schemas\/sitemap\/0.9">/.test(sitemap) || !sitemap.trim().endsWith("</urlset>"))
  errors.push("sitemap.xml: not a sitemaps.org urlset");
if ((sitemap.match(/<url>/g) ?? []).length !== listed.size) errors.push("sitemap.xml: duplicate or malformed <url> entries");

const robots = await (await fetch(`${BASE}/robots.txt`)).text();
for (const line of robots.split("\n").filter((l) => l.trim()))
  if (!/^(User-Agent|Allow|Disallow|Sitemap|Crawl-delay):\s*\S/i.test(line)) errors.push(`robots.txt: unexpected line "${line}"`);
if (!robots.includes(`Sitemap: ${SITE}/sitemap.xml`)) errors.push("robots.txt: no Sitemap line for the canonical sitemap");

// llms.txt (llmstxt.org): one H1, a > summary, then ## sections of "- [name](url): note" links to live pages.
const llms = await (await fetch(`${BASE}/llms.txt`)).text();
const lines = llms.split("\n");
if (!/^# \S/.test(lines[0]) || (llms.match(/^# /gm) ?? []).length !== 1) errors.push("llms.txt: must start with exactly one H1");
if (!lines.some((l) => l.startsWith("> "))) errors.push("llms.txt: no > summary line");
for (const l of lines.filter((l) => l.startsWith("- "))) {
  const m = l.match(/^- \[[^\]]+\]\(([^)]+)\): \S/);
  if (!m) errors.push(`llms.txt: malformed link line "${l.slice(0, 60)}"`);
  else if (!pages.has(m[1].replace(SITE, "") || "/")) errors.push(`llms.txt: links to a page the crawl did not find: ${m[1]}`);
}

const group = (list) => Object.entries(list.reduce((m, e) => ((m[e.replace(/^\/[^:]*: /, "")] ??= []).push(e), m), {}));
console.log(`Crawled ${pages.size} pages from ${BASE}; sitemap lists ${listed.size}`);
console.log(`JSON-LD: ${Object.entries(ldTypes).map(([t, n]) => `${t} ${n}`).join(", ") || "none"}`);
console.log(`\n${errors.length} errors`);
for (const [kind, list] of group(errors)) console.log(`  ${list.length > 3 ? `${list.length}× ` : ""}${list.length > 3 ? kind : list.join("\n  ")}`);
console.log(`\n${warnings.length} warnings`);
for (const w of warnings.slice(0, 15)) console.log(`  ${w}`);
if (warnings.length > 15) console.log(`  … ${warnings.length - 15} more`);
process.exit(errors.length ? 1 : 0);
