// Builds a shadcn-compatible registry into public/r/ from components/**, utils/* and hooks/*.
// Consumers: npx shadcn@latest add https://designsystem.sameeracharya.com.np/r/<name>.json
// REGISTRY_URL overrides the base URL baked into registryDependencies (e.g. http://localhost:3100 for local tests).
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT = path.join(ROOT, "public/r");
const BASE = (process.env.REGISTRY_URL ?? process.env.NEXT_PUBLIC_SITE_URL ?? "https://designsystem.sameeracharya.com.np").replace(/\/$/, "") + "/r";
const SCHEMA = "https://ui.shadcn.com/schema/registry-item.json";
const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
const versions = { ...pkg.dependencies, ...pkg.devDependencies };
const SKIP_NPM = new Set(["react", "react-dom", "next"]); // the host app already has these

const read = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8");
const walk = (dir) =>
  fs.existsSync(path.join(ROOT, dir))
    ? fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true }).flatMap((e) => {
        const rel = `${dir}/${e.name}`;
        return e.isDirectory() ? walk(rel) : /\.(tsx?|jsx?)$/.test(e.name) ? [rel] : [];
      })
    : [];

// Files the theme item owns: everything a component needs before it renders correctly.
const THEME_FILES = ["styles/theme.css", "styles/typography.css", "styles/globals.css", "utils/cx.ts"];

const sources = [...walk("components"), ...walk("utils"), ...walk("hooks")].filter((f) => !THEME_FILES.includes(f)).sort();

// kebab-case name from the file; duplicates get their parent folder as a prefix (ai/action-card -> ai-action-card).
const base = (f) => path.basename(f).replace(/\.(tsx?|jsx?)$/, "");
const counts = {};
for (const f of sources) counts[base(f)] = (counts[base(f)] ?? 0) + 1;
const nameOf = new Map(sources.map((f) => [f, counts[base(f)] > 1 ? `${path.basename(path.dirname(f))}-${base(f)}` : base(f)]));
nameOf.set("utils/cx.ts", "theme");

const typeOf = (f) =>
  f.startsWith("components/application/") ? "registry:block"
  : f.startsWith("hooks/") ? "registry:hook"
  : f.startsWith("utils/") ? "registry:lib"
  : "registry:ui";

function resolveLocal(spec, from) {
  const stem = spec.startsWith("@/") ? spec.slice(2) : path.posix.join(path.posix.dirname(from), spec);
  for (const ext of ["", ".tsx", ".ts", "/index.tsx", "/index.ts"]) {
    const rel = stem + ext;
    if (nameOf.has(rel) || THEME_FILES.includes(rel)) return rel;
  }
  throw new Error(`${from}: cannot resolve "${spec}"`);
}

function importsOf(src) {
  // Drop block comments and // line comments so prose like `from "completing"` is not read as an import.
  const code = src.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
  return [...code.matchAll(/(?:from\s+|import\s+|import\()["']([^"']+)["']/g)].map((m) => m[1]);
}

// One plain line per item, kept by hand in registry-descriptions.json.
const DESCRIPTIONS = JSON.parse(fs.readFileSync(path.join(ROOT, "scripts/registry-descriptions.json"), "utf8"));
const describe = (name) => DESCRIPTIONS[name] ?? (console.warn(`no description for "${name}" in scripts/registry-descriptions.json`), `${title(name)}.`);

const title = (name) => name.split("-").map((w) => (w === "ai" ? "AI" : w[0].toUpperCase() + w.slice(1))).join(" ");
const fileEntry = (f, type) => ({ path: f, type, target: f, content: read(f) });

function npmDeps(specs) {
  const out = new Set();
  for (const s of specs) {
    if (s.startsWith(".") || s.startsWith("@/")) continue;
    const pkgName = s.startsWith("@") ? s.split("/").slice(0, 2).join("/") : s.split("/")[0];
    if (SKIP_NPM.has(pkgName)) continue;
    if (!versions[pkgName]) throw new Error(`"${pkgName}" is imported but not in package.json`);
    out.add(`${pkgName}@${versions[pkgName]}`);
  }
  return [...out].sort();
}

const items = [];

// Theme: tokens, type scale, globals (Tailwind entry + base layer + AI live-state keyframes) and cx().
items.push({
  $schema: SCHEMA,
  name: "theme",
  type: "registry:style",
  title: "Theme",
  description: "Tokens (light/dark), type scale, Radix-style shadows, global base styles and the cx() class helper. Install first; every component depends on it.",
  dependencies: npmDeps(importsOf(read("utils/cx.ts"))),
  files: [
    ...THEME_FILES.filter((f) => f.endsWith(".css")).map((f) => ({ path: f, type: "registry:file", target: `~/${f}`, content: read(f) })),
    fileEntry("utils/cx.ts", "registry:lib"),
  ],
});

for (const f of sources) {
  const src = read(f);
  const specs = importsOf(src);
  const name = nameOf.get(f);
  const internal = new Set(["theme"]);
  for (const s of specs) if (s.startsWith(".") || s.startsWith("@/")) internal.add(nameOf.get(resolveLocal(s, f)) ?? "theme");
  internal.delete(name);
  const type = typeOf(f);
  items.push({
    $schema: SCHEMA,
    name,
    type,
    title: title(name),
    description: describe(name),
    dependencies: npmDeps(specs),
    registryDependencies: [...internal].sort().map((n) => `${BASE}/${n}.json`),
    files: [fileEntry(f, type)],
  });
}

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
for (const item of items) fs.writeFileSync(path.join(OUT, `${item.name}.json`), JSON.stringify(item, null, 2) + "\n");
fs.writeFileSync(
  path.join(OUT, "registry.json"),
  JSON.stringify(
    {
      $schema: "https://ui.shadcn.com/schema/registry.json",
      name: "sameer",
      homepage: BASE.replace(/\/r$/, ""),
      items: items.map(({ name, title, description, type, files }) => ({ name, title, description, type, path: files[0].path, url: `${BASE}/${name}.json` })),
    },
    null,
    2,
  ) + "\n",
);
// Name -> the other registry items it imports, for the "Related components" links on the docs site.
const deps = Object.fromEntries(items.map((i) => [i.name, (i.registryDependencies ?? []).map((u) => u.split("/").pop().replace(/\.json$/, "")).filter((n) => n !== "theme")]));
fs.writeFileSync(path.join(ROOT, "app/gallery/registry-deps.json"), JSON.stringify(deps, null, 2) + "\n");
console.log(`registry: ${items.length} items -> public/r (base ${BASE})`);
