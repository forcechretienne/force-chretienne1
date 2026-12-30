// Plan du site Joyau pour Google : accueil, annonces en ligne et boutiques actives.
const SB = "https://clfipjzoyuemaonphjmm.supabase.co";
const KEY = "sb_publishable_-EzKKUYHa-3ms6rRnlPu-A_B6QQ2zR5";
const SITE = "https://www.joyau-ci.com";
const slug = s => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60).replace(/-+$/g, "");
const rest = async p => { const r = await fetch(SB + "/rest/v1/" + p, { headers: { apikey: KEY, Authorization: "Bearer " + KEY } }); return r.ok ? r.json() : []; };
module.exports = async (req, res) => {
  const [prods, shops] = await Promise.all([rest("products?select=id,name,created_at&status=eq.online&order=created_at.desc&limit=5000"), rest("shops?select=id,name,created_at&status=eq.active&limit=2000")]);
  const u = (loc, d) => "<url><loc>" + loc + "</loc>" + (d ? "<lastmod>" + String(d).slice(0, 10) + "</lastmod>" : "") + "</url>";
  const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + u(SITE + "/") + "\n"
    + prods.map(p => u(SITE + "/p/" + (slug(p.name) ? slug(p.name) + "-" : "") + p.id.slice(0, 8), p.created_at)).join("\n") + "\n"
    + shops.map(s => u(SITE + "/s/" + (slug(s.name) ? slug(s.name) + "-" : "") + s.id.slice(0, 8), s.created_at)).join("\n") + "\n</urlset>";
  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=0, s-maxage=3600");
  res.end(xml);
};
