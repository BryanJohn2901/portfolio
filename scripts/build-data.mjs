// Junta curated.json (textos) com meta.json (URL ao vivo, data) e grava data/projects.json
import fs from "node:fs";
const curated = JSON.parse(fs.readFileSync("scripts/curated.json", "utf8"));
const meta = Object.fromEntries(JSON.parse(fs.readFileSync("scripts/meta.json", "utf8")).map((m) => [m.name, m]));
// sites que enviam X-Frame-Options (não podem ser embutidos em iframe)
const noFrame = new Set(["workshop-10-k","mateusribeirolider","nexo-gamma-ruby","supramed-seven","hospitalheidelberg","gestor-demandas-tau","dr-cicero-urban","4barras","arteirospersonalizados","luzagoalimentos","natalis-persianas","dr-patricia-wong"]);
const slugify = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const out = [];
for (const c of curated) {
  if (c.skip) continue;
  const m = meta[c.repo];
  if (!m || m.code !== "200") { console.warn("sem site no ar:", c.repo); continue; }
  const host = new URL(m.url).hostname.replace(".vercel.app", "");
  out.push({
    slug: slugify(c.title),
    title: c.title, kind: c.kind, cat: c.cat, featured: !!c.featured,
    desc: c.desc, tech: c.tech, url: m.url, date: m.created.slice(0, 7),
    embed: !noFrame.has(host),
  });
}
const slugs = new Set(); for (const p of out) { if (slugs.has(p.slug)) console.warn("slug duplicado", p.slug); slugs.add(p.slug); }
fs.writeFileSync("data/projects.json", JSON.stringify(out, null, 1));
console.log(out.length, "projetos;", out.filter((p) => !p.embed).length, "sem iframe");
