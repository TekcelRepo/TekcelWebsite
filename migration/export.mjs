// Read-only export of the public WordPress content: node migration/export.mjs
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
const ROOT = import.meta.dirname, SITE = "https://tekcelinc.com";
const get = async (u) => { const r = await fetch(u, { signal: AbortSignal.timeout(60000) }); if (!r.ok) throw new Error(`${r.status} ${u}`); return r; };
const all = async (t) => { const out = []; for (let p = 1, n = 1; p <= n; p++) { const r = await get(`${SITE}/wp-json/wp/v2/${t}?per_page=100&page=${p}`); n = Number(r.headers.get("x-wp-totalpages")) || 1; out.push(...await r.json()); } return out; };
const failed = [];
const pages = await all("pages"), seo = [];
for (const p of pages) {
  try {
    if (!/^[\w-]+$/.test(p.slug)) throw new Error("unexpected slug");
    await writeFile(path.join(ROOT, "pages", `${p.slug}.html`), await (await get(p.link)).text());
    const y = p.yoast_head_json ?? {};
    seo.push({ slug: p.slug, path: new URL(p.link).pathname, title: y.title, description: y.description, canonical: y.canonical, robots: y.robots, ogTitle: y.og_title, ogDescription: y.og_description, ogImage: y.og_image?.[0]?.url, modified: p.modified });
  } catch (e) { failed.push(`page ${p.slug}: ${e.message}`); }
}
await writeFile(path.join(ROOT, "seo.json"), JSON.stringify(seo, null, 2));
const media = await all("media"), index = []; let bytes = 0;
// Names that differ only in case overwrite each other on macOS and Windows, so later ones get "-2", "-3"…
const taken = new Set();
const unique = (rel) => {
  const { dir, name, ext } = path.parse(rel); let out = rel;
  for (let n = 2; taken.has(out.toLowerCase()); n++) out = path.join(dir, `${name}-${n}${ext}`);
  taken.add(out.toLowerCase()); return out;
};
const queue = [...media].sort((a, b) => (a.source_url < b.source_url ? -1 : 1));
await Promise.all(Array.from({ length: 4 }, async () => { for (let m; (m = queue.shift()); ) {
  try {
    const u = new URL(m.source_url), rel = unique(decodeURIComponent(u.pathname).replace(/^\/wp-content\/uploads\//, ""));
    const dest = path.resolve(ROOT, "media", rel);
    if (u.hostname !== "tekcelinc.com" || !dest.startsWith(path.join(ROOT, "media") + path.sep)) throw new Error("unexpected location " + u);
    const b = Buffer.from(await (await get(u)).arrayBuffer());
    await mkdir(path.dirname(dest), { recursive: true }); await writeFile(dest, b); bytes += b.length;
    index.push({ file: rel, alt: m.alt_text, mime: m.mime_type, bytes: b.length, width: m.media_details?.width, height: m.media_details?.height });
  } catch (e) { failed.push(`media ${m.source_url}: ${e.message}`); }
} }));
await writeFile(path.join(ROOT, "media.json"), JSON.stringify(index.sort((a, b) => b.bytes - a.bytes), null, 2));
console.log({ pages: seo.length, of: pages.length, media: index.length, ofMedia: media.length, MB: +(bytes / 1e6).toFixed(1), failed });
console.table(seo.map(({ slug, title, description }) => ({ slug, title, desc: !!description })));
console.table(index.slice(0, 8).map(({ file, bytes }) => ({ file, MB: +(bytes / 1e6).toFixed(1) })));
