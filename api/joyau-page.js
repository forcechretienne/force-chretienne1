// Page d'une annonce ou d'une boutique Joyau (/p/... et /s/...) :
// renvoie joyau.html avec le titre, la description et la photo de l'annonce,
// pour l'aperçu des liens partagés (WhatsApp, Facebook) et pour Google.
const SB = "https://clfipjzoyuemaonphjmm.supabase.co";
const KEY = "sb_publishable_-EzKKUYHa-3ms6rRnlPu-A_B6QQ2zR5"; // clé publique « publishable » (la même que config.js)
const SITE = "https://www.joyau-ci.com";
const esc = s => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const fmt = n => String(Math.round(n || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " FCFA";
const slug = s => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60).replace(/-+$/g, "");
const short = k => { const m = String(k || "").toLowerCase().match(/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$|([0-9a-f]{8})$/); return m ? (m[1] || m[2]) : ""; };
function price(p) {
  if (p.kind === "service") return p.price_mode === "devis" ? "Sur devis" : p.price_mode === "des" ? "À partir de " + fmt(p.price) : fmt(p.price);
  return fmt(p.price) + (p.specs && p.specs.transaction === "Location" ? " / mois" : "");
}
async function rest(path) {
  const r = await fetch(SB + "/rest/v1/" + path, { headers: { apikey: KEY, Authorization: "Bearer " + KEY } });
  if (!r.ok) return [];
  return r.json();
}
function range(id) { return id.length === 36 ? "id=eq." + id : "id=gte." + id + "-0000-0000-0000-000000000000&id=lte." + id + "-ffff-ffff-ffff-ffffffffffff"; }
module.exports = async (req, res) => {
  const u = new URL(req.url, "https://x");
  const t = u.searchParams.get("t") === "s" ? "s" : "p", id = short(u.searchParams.get("k"));
  const host = req.headers["x-forwarded-host"] || req.headers.host || "www.joyau-ci.com";
  let page = "";
  try { const r = await fetch("https://" + host + "/joyau.html"); page = await r.text(); } catch (e) {}
  if (!page) { res.statusCode = 302; res.setHeader("Location", "/"); return res.end(); }
  let meta = null, open = null;
  try {
    if (id && t === "p") {
      const [p] = await rest("products?select=id,name,price,price_mode,kind,cat,description,photo_url,photos,specs,zone,shops(id,name,city,status)&status=eq.online&" + range(id) + "&limit=1");
      if (p && (!p.shops || p.shops.status !== "suspended")) {
        const shop = p.shops || {};
        const desc = [price(p), shop.name && "chez " + shop.name, shop.city || p.zone].filter(Boolean).join(" · ") + (p.description ? " — " + p.description : "");
        meta = { title: p.name + " — " + price(p) + " | Joyau", h: p.name, desc: desc.slice(0, 280), img: p.photo_url || (p.photos || [])[0] || "", url: SITE + "/p/" + (slug(p.name) ? slug(p.name) + "-" : "") + p.id.slice(0, 8),
          ld: { "@context": "https://schema.org", "@type": p.kind === "service" ? "Service" : "Product", name: p.name, description: p.description || undefined, image: p.photo_url || undefined, category: p.cat,
            offers: p.price_mode === "devis" ? undefined : { "@type": "Offer", price: p.price, priceCurrency: "XOF", availability: "https://schema.org/InStock", seller: shop.name ? { "@type": "Organization", name: shop.name } : undefined } } };
        open = { p: p.id };
      }
    } else if (id && t === "s") {
      const [s] = await rest("shops?select=id,name,city,description,kind,metier,zone,status&status=eq.active&" + range(id) + "&limit=1");
      if (s) {
        const prods = await rest("products?select=photo_url&status=eq.online&shop_id=eq." + s.id + "&order=created_at.desc&limit=1");
        const what = s.kind === "services" ? (s.metier || "Prestataire de services") : "Boutique";
        meta = { title: s.name + " — " + what + (s.city ? " à " + s.city : "") + " | Joyau", h: s.name, desc: ((s.description || what) + (s.city ? " · " + s.city : "") + " · Commandez sur WhatsApp via Joyau.").slice(0, 280),
          img: (prods[0] && prods[0].photo_url) || "", url: SITE + "/s/" + (slug(s.name) ? slug(s.name) + "-" : "") + s.id.slice(0, 8), ld: { "@context": "https://schema.org", "@type": "Store", name: s.name, description: s.description || undefined, address: s.city || undefined } };
        open = { s: s.id };
      }
    }
  } catch (e) {}
  if (meta) {
    const img = meta.img || SITE + "/joyau-512.png";
    const head = '<title>' + esc(meta.title) + '</title>\n<meta name="description" content="' + esc(meta.desc) + '">\n<link rel="canonical" href="' + esc(meta.url) + '">\n'
      + '<meta property="og:type" content="' + (t === "p" ? "product" : "website") + '">\n<meta property="og:site_name" content="Joyau">\n<meta property="og:locale" content="fr_FR">\n'
      + '<meta property="og:title" content="' + esc(meta.title.replace(/ \| Joyau$/, "")) + '">\n<meta property="og:description" content="' + esc(meta.desc) + '">\n<meta property="og:url" content="' + esc(meta.url) + '">\n'
      + '<meta property="og:image" content="' + esc(img) + '">\n<meta property="og:image:alt" content="' + esc(meta.h) + '">\n<meta name="twitter:card" content="summary_large_image">\n'
      + '<script type="application/ld+json">' + JSON.stringify(meta.ld).replace(/</g, "\\u003c") + '</script>\n<script>window.FC_OPEN = ' + JSON.stringify(open) + ';</script>\n';
    page = page.replace(/<title>[\s\S]*?<\/title>\s*/, "").replace(/<meta name="description"[^>]*>\s*/, "").replace(/<meta property="og:[^>]*>\s*/g, "").replace(/<meta name="twitter:[^>]*>\s*/g, "").replace(/<link rel="canonical"[^>]*>\s*/, "")
      .replace("</head>", head + "</head>")
      .replace('<div id="app"></div>', '<div id="app"></div>\n<noscript><h1>' + esc(meta.h) + '</h1><p>' + esc(meta.desc) + '</p></noscript>');
  }
  res.statusCode = meta ? 200 : 404;
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=0, s-maxage=600, stale-while-revalidate=86400");
  res.end(page);
};
