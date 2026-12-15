/* ===== Joyau : la marketplace intégrée ===== */
const HERO = [
  { tag: "NOUVEAU", title: "Achetez aux membres, en un message.", text: "Choisissez, puis commandez directement sur WhatsApp", img: "sac", bg: "#0B1B3F", fg: "#fff", sub: "#C7D4F0", d1: "#1D4ED8", d2: "#3B82F6", tagBg: "#1D4ED8", tagFg: "#fff", goBg: "#fff", goFg: "#0B1B3F", go: "Voir les annonces", act: { cat: "Tout" } },
  { tag: "MODE", title: "Wax, sacs et baskets.", text: "Les créateurs de la communauté", img: "robe", bg: "#D62839", fg: "#fff", sub: "#FFE4E7", d1: "#E8475A", d2: "#FFC93C", tagBg: "#FFC93C", tagFg: "#0B1B3F", goBg: "#0B1B3F", goFg: "#fff", go: "Découvrir", act: { cat: "Mode" } },
  { tag: "BIJOUX & MONTRES", title: "Des cadeaux qui brillent.", text: "Colliers, montres et parures", img: "collier", bg: "#EAF1FF", fg: "#0B1B3F", sub: "#33405C", d1: "#DBE6FF", d2: "#1D4ED8", tagBg: "#1D4ED8", tagFg: "#fff", goBg: "#1D4ED8", goFg: "#fff", go: "Voir", act: { cat: "Bijoux & Montres" } }
];
const ADS1 = [
  { tag: "SAVEURS D'ICI", title: "Le goût du pays, commandé en un message.", text: "Attiéké, bissap, gâteaux maison", img: "attieke", bg: "#D62839", fg: "#fff", sub: "#FFE4E7", d1: "#E8475A", d2: "#FFC93C", tagBg: "#FFC93C", tagFg: "#0B1B3F", goBg: "#FFC93C", goFg: "#0B1B3F", go: "Commander", act: { cat: "Gastronomie" } },
  { tag: "IMMOBILIER", title: "Votre prochain chez-vous est sur Joyau.", text: "Terrains, maisons, magasins, hôtels et résidences", img: "immo", bg: "#0B1B3F", fg: "#fff", sub: "#C7D4F0", d1: "#1D4ED8", d2: "#3B82F6", tagBg: "#1D4ED8", tagFg: "#fff", goBg: "#fff", goFg: "#0B1B3F", go: "Voir les biens", act: { cat: "Immobilier" } },
  { tag: "PRESTATIONS DE SERVICES", title: "Un artisan de confiance, en un message.", text: "Menuisiers, plombiers, ferronniers, faniko…", img: "menuiserie", bg: "#FFC93C", fg: "#0B1B3F", sub: "#4A3A10", d1: "#FFD96B", d2: "#D62839", tagBg: "#D62839", tagFg: "#fff", goBg: "#0B1B3F", goFg: "#fff", go: "Trouver un pro", act: { cat: "Services" } }
];
const ADS2 = [
  { tag: "HIGH-TECH", title: "Le bon smartphone, au juste prix.", text: "Téléphones et accessoires des vendeurs membres", img: "telephone", bg: "#1D4ED8", fg: "#fff", sub: "#DCE7FF", d1: "#2563EB", d2: "#60A5FA", tagBg: "#FFC93C", tagFg: "#0B1B3F", goBg: "#fff", goFg: "#1D4ED8", go: "Voir les offres", act: { cat: "Téléphones" } },
  { tag: "BEAUTÉ", title: "Prenez soin de vous.", text: "Parfums, soins et cosmétiques", img: "parfum", bg: "#D62839", fg: "#fff", sub: "#FFE4E7", d1: "#E8475A", d2: "#FFC93C", tagBg: "#fff", tagFg: "#D62839", goBg: "#0B1B3F", goFg: "#fff", go: "Je découvre", act: { cat: "Beauté" } },
  { tag: "VOTRE PUB ICI", title: "Votre boutique mérite cette place.", text: "Gratuit et sans commission, ouvert à tous", img: "blender", bg: "#FFC93C", fg: "#0B1B3F", sub: "#4A3A10", d1: "#FFD96B", d2: "#1D4ED8", tagBg: "#0B1B3F", tagFg: "#fff", goBg: "#1D4ED8", goFg: "#fff", go: "Ouvrir ma boutique", act: { shop: true } }
];
if (JOYAU_MODE) {
  HERO[0].title = "Achetez en confiance, en un message.";
  HERO[1].text = "Les créateurs d'ici";
  ADS2.forEach(x => { if (x.tag === "HIGH-TECH") x.text = "Téléphones et accessoires de nos vendeurs"; });
}
const PROD_SEL = "*, shops(id,name,city,whatsapp,tel,owner,verified,status,kind,metier,zone,experience)";
const fetchProducts = () => q(sb.from("products").select(PROD_SEL).eq("status", "online").order("created_at", { ascending: false }).limit(300));

function runAct(a) {
  if (a.product) push("product", { id: a.product });
  else if (a.shop) openShop();
  else if (a.cat) { UI.jcat = a.cat; if (a.cat !== "Tout") armBack(); rerender(); setTimeout(() => { const el = document.getElementById("j-annonces"); if (el) el.scrollIntoView({ behavior: "smooth" }); }, 40); }
}
/* Vendre sur Joyau : ouvert à tous (compte vendeur), la boutique est validée par l'administrateur */
function openShop() {
  if (!S.session) { push("sellerAuth", { mode: "signup" }); return; }
  if (!S.me) { push("sellerAuth", { mode: "profile" }); return; }
  if (!canSell()) { if (isSeller() || JOYAU_MODE) toast("Votre compte ne permet pas de vendre pour le moment. Contactez " + SUPPORT + "."); else openSheet("join", { what: "La vente sur Joyau" }); return; }
  push("shop");
}
function SellerBadge({ shop, light }) {
  if (shop.verified) return html`<span class="row" style="gap:4px;display:inline-flex;align-items:center"><${Verified} s=${14} /><span>${JOYAU_MODE ? "Vendeur vérifié" : "Membre vérifié Force Chrétienne"}</span></span>`;
  return html`<span style=${light ? "" : "color:var(--j-muted)"}>Vendeur Joyau</span>`;
}

/* Compte vendeur Joyau (sans adhésion à Force Chrétienne) */
/* Vendeurs sans e-mail : le numéro WhatsApp sert d'identifiant (adresse interne jamais utilisée pour écrire) */
const PHONE_DOMAIN = "@joyau.invalid";
const phoneLogin = p => { let d = String(p || "").replace(/\D/g, ""); if (d.slice(0, 2) === "00") d = d.slice(2); if (d.length === 10) d = "225" + d; return d + PHONE_DOMAIN; };
const isPhoneAccount = e => String(e || "").endsWith(PHONE_DOMAIN);
const telNumber = p => String(p || "").replace(/\D/g, "").length >= 8 ? waNumber(p) : "";
async function joyauAuth(body) {
  const tok = (S.session && S.session.access_token) || window.FC_CONFIG.supabaseKey;
  const r = await fetch(window.FC_CONFIG.supabaseUrl + "/functions/v1/joyau-auth", { method: "POST", headers: { "Content-Type": "application/json", apikey: window.FC_CONFIG.supabaseKey, Authorization: "Bearer " + tok }, body: JSON.stringify(body) });
  let d = {}; try { d = await r.json(); } catch (e) {}
  if (!r.ok || d.error) throw new Error(d.error || "Service momentanément indisponible. Réessayez dans un instant.");
  return d;
}
function SellerAuth({ mode }) {
  const draft = (() => { try { return JSON.parse(localStorage.getItem("fc-seller-draft") || "{}"); } catch (e) { return {}; } })();
  const [m, setM] = useState(mode || "signup");
  const [f, setF] = useState({ prenoms: draft.prenoms || "", nom: draft.nom || "", whatsapp: draft.whatsapp || "", tel: draft.tel || "", ville: draft.ville || "", email: "", pw: "" });
  const [asked, setAsked] = useState(false);
  const [err, setErr] = useState(""); const [busy, setBusy] = useState(false); const [check, setCheck] = useState(false); const [sent, setSent] = useState(false);
  const set = k => e => setF(Object.assign({}, f, { [k]: e.target.value }));
  const finish = () => { UI.stack = UI.stack.filter(o => o.type !== "sellerAuth"); if (!JOYAU_MODE && !isMember()) { S.guest = true; UI.tab = "joyau"; } if (canSell()) push("shop"); else { if (isSeller() || JOYAU_MODE) toast("Votre compte ne permet pas de vendre pour le moment. Contactez " + SUPPORT + "."); refresh(); } };
  const saveProfile = async userId => {
    await q(sb.from("profiles").insert({ id: userId, account_type: "seller", nom: f.nom.trim().toUpperCase(), prenoms: f.prenoms.trim(), whatsapp: f.whatsapp.trim(), tel: f.tel.trim() || f.whatsapp.trim(), ville: f.ville.trim() }));
    try { localStorage.removeItem("fc-seller-draft"); } catch (e) {}
    await loadMe();
  };
  const idOk = () => {
    if (!f.prenoms.trim() || !f.nom.trim()) return "Indiquez votre nom et vos prénoms.";
    if (f.whatsapp.replace(/\D/g, "").length < 8) return "Indiquez un numéro WhatsApp valide : les commandes arriveront sur ce numéro.";
    return "";
  };
  const submit = async e => {
    e.preventDefault(); setErr("");
    if (m !== "login" && m !== "forgot") { const x = idOk(); if (x) { setErr(x); return; } }
    const id = f.email.trim(), byMail = id.includes("@");
    if (m !== "profile") {
      if (m === "signup" ? id && !/^\S+@\S+\.\S+$/.test(id) : byMail ? !/^\S+@\S+\.\S+$/.test(id) : id.replace(/\D/g, "").length < 8) { setErr(m === "signup" ? "Cette adresse e-mail n'est pas valide (ou laissez la case vide)." : "Saisissez votre e-mail ou votre numéro WhatsApp."); return; }
      if (m === "signup" && f.pw.length < 8) { setErr("Le mot de passe doit contenir au moins 8 caractères."); return; }
      if (m === "login" && !f.pw) { setErr("Saisissez votre mot de passe."); return; }
    }
    setBusy(true);
    try {
      if (m === "forgot" && !byMail) { const ok = await q(sb.rpc("ask_password_reset", { p_phone: id })); if (ok) setAsked(true); else setErr("Aucun compte sans e-mail n'est lié à ce numéro. Si vous vous êtes inscrit avec un e-mail, saisissez votre e-mail."); }
      else if (m === "forgot") { await q(sb.auth.resetPasswordForEmail(id, { redirectTo: location.origin + (JOYAU_MODE ? "/joyau" : "/") })); setSent(true); }
      else if (m === "signup" && !id) {
        try { localStorage.setItem("fc-seller-draft", JSON.stringify({ prenoms: f.prenoms, nom: f.nom, whatsapp: f.whatsapp, tel: f.tel, ville: f.ville })); } catch (x) {}
        const r = await joyauAuth({ action: "signup", phone: f.whatsapp, password: f.pw });
        const d = await q(sb.auth.signInWithPassword({ email: r.email, password: f.pw }));
        S.session = d.session; await saveProfile(d.user.id); toast("Compte vendeur créé !"); finish();
      }
      else if (m === "signup") {
        try { localStorage.setItem("fc-seller-draft", JSON.stringify({ prenoms: f.prenoms, nom: f.nom, whatsapp: f.whatsapp, tel: f.tel, ville: f.ville })); } catch (x) {}
        const d = await q(sb.auth.signUp({ email: id, password: f.pw, options: { emailRedirectTo: location.origin + (JOYAU_MODE ? "/joyau" : "/") } }));
        if (d.user && d.user.identities && d.user.identities.length === 0) setErr("Un compte existe déjà avec cet e-mail. Connectez-vous.");
        else if (!d.session) setCheck(true);
        else { S.session = d.session; await saveProfile(d.user.id); toast("Compte vendeur créé !"); finish(); }
      } else if (m === "login") {
        const d = await q(sb.auth.signInWithPassword({ email: byMail ? id : phoneLogin(id), password: f.pw }));
        S.session = d.session; await loadMe();
        if (!S.me) setM("profile"); else finish();
      } else { await saveProfile(uid()); toast("Compte vendeur créé !"); finish(); }
    } catch (x) { setErr(errText(x)); }
    setBusy(false);
  };
  if (check) return html`<div class="overlay j-scope"><${OvHead} title="Vendre sur Joyau" /><div class="ov-body col" style="gap:14px;align-items:center;text-align:center">
    <span style="width:90px;height:90px;border-radius:28px;background:#FFF7DD;display:flex;align-items:center;justify-content:center"><${Icon} n="mail" s=${44} c="#1F3FC4" /></span>
    <h2 style="font-size:22px">Confirmez votre e-mail</h2>
    <p class="muted" style="line-height:1.55">Nous avons envoyé un lien à <b style="color:var(--ink)">${f.email}</b>. Ouvrez-le, puis connectez-vous pour ouvrir votre boutique.</p>
    <button class="btn btn-j btn-block" onClick=${() => { setCheck(false); setM("login"); }}>J'ai confirmé, me connecter</button></div></div>`;
  return html`<div class="overlay j-scope"><${OvHead} title=${m === "login" ? "Espace vendeur" : "Vendre sur Joyau"} />
    <form class="ov-body col" style="gap:14px" onSubmit=${submit}>
      ${m === "signup" && html`<div style="background:#1D4ED8;color:#fff;border-radius:20px;padding:18px" class="col"><b style="font-family:var(--f-head);font-size:20px">Ouvrez votre boutique, c'est gratuit</b><span class="small" style="color:#DCE7FF;line-height:1.5">Créez votre compte vendeur, présentez votre boutique : l'administrateur la valide, puis vos produits sont publiés instantanément. Les commandes arrivent sur votre WhatsApp.</span></div>`}
      ${m === "login" && html`<h2 style="font-size:22px">Heureux de vous revoir</h2><p class="small muted" style="margin-top:-8px">${JOYAU_MODE ? "Connectez-vous à votre compte vendeur Joyau." : "Vendeur Joyau ou membre de Force Chrétienne : connectez-vous avec votre compte."}</p>`}
      ${m === "profile" && html`<h2 style="font-size:22px">Vos informations de vendeur</h2>`}
      ${m === "forgot" && html`<h2 style="font-size:22px">Mot de passe oublié</h2><p class="small muted" style="margin-top:-8px;line-height:1.5">Entrez votre e-mail : vous recevrez un lien pour choisir un nouveau mot de passe. Inscrit sans e-mail ? Entrez votre numéro WhatsApp : l'administrateur de Joyau vous enverra un mot de passe provisoire sur WhatsApp.</p>`}
      ${m !== "login" && m !== "forgot" && html`
        <div class="row" style="gap:10px;align-items:flex-start"><span class="grow"><${Field} label="Prénoms" req><input id="sa-prenoms" class="input" value=${f.prenoms} onInput=${set("prenoms")} autocomplete="given-name" /><//></span><span class="grow"><${Field} label="Nom" req><input id="sa-nom" class="input" value=${f.nom} onInput=${set("nom")} autocomplete="family-name" /><//></span></div>
        <${Field} label="Numéro WhatsApp" req hint="Les commandes des acheteurs arrivent sur ce numéro."><input id="sa-wa" class="input" type="tel" inputmode="tel" value=${f.whatsapp} onInput=${set("whatsapp")} placeholder="07 00 00 00 00" /><//>
        <${Field} label="Numéro de téléphone (appels)" hint="Facultatif : si vous le laissez vide, on utilise votre numéro WhatsApp."><input id="sa-tel" class="input" type="tel" inputmode="tel" autocomplete="tel" value=${f.tel} onInput=${set("tel")} placeholder="07 00 00 00 00" /><//>
        <${Field} label="Ville ou quartier"><input id="sa-ville" class="input" value=${f.ville} onInput=${set("ville")} placeholder="Abidjan, Cocody" /><//>`}
      ${m !== "profile" && html`
        ${m === "signup" ? html`<${Field} label="E-mail (facultatif)" hint="Utile pour récupérer vous-même votre mot de passe. Sans e-mail, vous vous connecterez avec votre numéro WhatsApp."><input id="sa-email" class="input" type="email" autocomplete="email" value=${f.email} onInput=${set("email")} placeholder="nom@exemple.com" /><//>`
          : html`<${Field} label="E-mail ou numéro WhatsApp" req><input id="sa-email" class="input" type="text" autocomplete="username" value=${f.email} onInput=${set("email")} placeholder="nom@exemple.com ou 07 00 00 00 00" /><//>`}
        ${m !== "forgot" && html`<${Field} label="Mot de passe" req hint=${m === "signup" ? "8 caractères minimum" : ""}><input id="sa-pw" class="input" type="password" autocomplete=${m === "signup" ? "new-password" : "current-password"} value=${f.pw} onInput=${set("pw")} /><//>`}`}
      ${err && html`<span class="err-msg">${err}</span>`}
      ${asked ? html`<div class="demo-note" style="background:var(--ok-soft);color:var(--ok);line-height:1.5"><b>Demande envoyée.</b> L'administrateur de Joyau va vous envoyer un mot de passe provisoire sur votre WhatsApp. Vous pourrez ensuite vous connecter avec votre numéro.</div>`
        : sent ? html`<div class="demo-note" style="background:var(--ok-soft);color:var(--ok);line-height:1.5"><b>E-mail envoyé.</b> Ouvrez le lien reçu (pensez aux courriers indésirables) pour choisir votre nouveau mot de passe.</div>`
        : html`<${Busy} on=${busy} type="submit" cls="btn btn-j btn-block" style="height:54px">${m === "signup" ? "Créer mon compte vendeur" : m === "login" ? "Se connecter" : m === "forgot" ? "Envoyer" : "Continuer"}<//>`}
      ${m === "forgot" && html`<button type="button" class="link" style="align-self:center" onClick=${() => { setM("login"); setSent(false); setAsked(false); setErr(""); }}>← Retour à la connexion</button>`}
      ${m === "signup" && html`<p class="small muted center">Déjà un compte ? <button type="button" class="link" onClick=${() => { setM("login"); setErr(""); }}>Se connecter</button></p>`}
      ${m === "login" && html`<p class="small muted center">Pas encore de compte ? <button type="button" class="link" onClick=${() => { setM("signup"); setErr(""); }}>Créer mon compte vendeur</button></p>`}
      ${m === "login" && html`<button type="button" class="link" style="align-self:center" onClick=${() => { setM("forgot"); setErr(""); }}>Mot de passe oublié ?</button>`}
      ${!JOYAU_MODE && m !== "profile" && m !== "forgot" && html`<p class="tiny muted center" style="line-height:1.5">Membre d'une église ? Vous pouvez aussi <button type="button" class="link" style="font-size:inherit" onClick=${() => { if (JOYAU_MODE) { goFC("signup"); return; } UI.stack = []; S.guest = false; UI.start = "signup"; rerender(); }}>rejoindre Force Chrétienne</button> pour obtenir le badge Membre vérifié.</p>`}
    </form></div>`;
}

/* Signaler une annonce ou une boutique */
function ReportSheet({ product_id, shop_id, name }) {
  const REASONS = ["Arnaque ou fraude", "Produit interdit ou dangereux", "Contenu choquant", "Fausses informations", "Autre"];
  const [r, setR] = useState(""); const [t, setT] = useState(""); const [busy, setBusy] = useState(false); const [err, setErr] = useState("");
  const send = async () => {
    if (!r) { setErr("Choisissez un motif."); return; }
    if (r === "Autre" && t.trim().length < 3) { setErr("Précisez le problème en quelques mots."); return; }
    setBusy(true);
    try { await q(sb.from("reports").insert({ product_id: product_id || null, shop_id: shop_id || null, reporter: S.me ? uid() : null, reason: (r + (t.trim() ? " : " + t.trim() : "")).slice(0, 500) })); UI.sheet = null; toast("Merci : l'administrateur va examiner ce signalement."); }
    catch (x) { setErr(errText(x)); }
    setBusy(false);
  };
  return html`<${Sheet}><div class="col j-scope" style="gap:12px">
    <h2 style="font-size:19px">Signaler ${product_id ? "cette annonce" : "cette boutique"}</h2>
    <p class="small muted" style="margin-top:-6px">« ${name} » · Votre signalement est anonyme pour le vendeur.</p>
    <div class="row" style="flex-wrap:wrap;gap:8px">${REASONS.map(x => html`<button key=${x} class=${"opt" + (x === r ? " on" : "")} onClick=${() => { setR(x); setErr(""); }}>${x}</button>`)}</div>
    <textarea id="rp-text" class="input" style="min-height:80px" maxlength="400" value=${t} onInput=${e => setT(e.target.value)} placeholder="Précisions (facultatif)"></textarea>
    ${err && html`<span class="err-msg">${err}</span>`}
    <${Busy} on=${busy} cls="btn btn-block" style="background:#D62839;color:#fff" onClick=${send}>Envoyer le signalement<//>
    <button class="btn btn-ghost btn-block" onClick=${closeSheet}>Annuler</button>
  </div><//>`;
}

function Slider({ slides, sponso }) {
  const [i, setI] = useState(0);
  const [dx, setDx] = useState(0);
  const [tick, setTick] = useState(0);
  const drag = useRef(null);
  const moved = useRef(false);
  const n = slides.length;
  // Défilement automatique toutes les 3 secondes (le minuteur repart après chaque changement ou glissement)
  useEffect(() => {
    const t = setTimeout(() => { if (drag.current) setTick(x => x + 1); else setI(x => (x + 1) % n); }, 3000);
    return () => clearTimeout(t);
  }, [i, tick]);
  // Glisser du doigt (ou de la souris) pour changer de diapositive
  const down = e => { if (e.pointerType === "mouse" && e.button !== 0) return; drag.current = { x: e.clientX, y: e.clientY, w: e.currentTarget.offsetWidth, axis: null }; moved.current = false; };
  const move = e => {
    const d = drag.current; if (!d) return;
    const mx = e.clientX - d.x, my = e.clientY - d.y;
    if (!d.axis && (Math.abs(mx) > 6 || Math.abs(my) > 6)) { d.axis = Math.abs(mx) > Math.abs(my) ? "x" : "y"; if (d.axis === "x") { moved.current = true; try { e.currentTarget.setPointerCapture(e.pointerId); } catch (x) {} } }
    if (d.axis === "x") { const edge = (i === 0 && mx > 0) || (i === n - 1 && mx < 0); setDx(edge ? mx * 0.35 : mx); }
  };
  const up = () => {
    const d = drag.current; drag.current = null; if (!d) return;
    if (d.axis === "x") { const lim = Math.min(80, d.w * 0.18); if (dx < -lim) setI(x => Math.min(n - 1, x + 1)); else if (dx > lim) setI(x => Math.max(0, x - 1)); else setTick(x => x + 1); }
    setDx(0);
  };
  const dark = slides[i].fg !== "#fff";
  const dragging = dx !== 0;
  return html`<div class="slider" style="touch-action:pan-y;user-select:none;-webkit-user-select:none" onPointerDown=${down} onPointerMove=${move} onPointerUp=${up} onPointerCancel=${up} onPointerLeave=${e => { if (drag.current && e.pointerType === "mouse") up(); }} onClickCapture=${e => { if (moved.current) { e.preventDefault(); e.stopPropagation(); moved.current = false; } }} onDragStart=${e => e.preventDefault()}>
    <div class="track" style=${"transform:translateX(calc(-" + i * 100 + "% + " + dx + "px))" + (dragging ? ";transition:none" : "")}>
      ${slides.map((x, k) => html`<div key=${k} class=${"slide" + (x.full ? " full" : "")} style=${"background:" + x.bg + ";color:" + x.fg + (x.full ? ";--g1:" + x.bg + "73;--g2:" + x.bg + "26;--g3:" + x.bg + "00" : "")} aria-hidden=${k !== i}>
        ${x.full ? html`<img class="bg" src=${x.src} alt="" style=${"object-position:" + x.pos} /><span class="shade"></span>` : html`<span class="deco1" style=${"background:" + x.d1}></span><span class="deco2" style=${"border:2px solid " + x.d2}></span>`}
        <div class="txt"><span class="tag" style=${"background:" + x.tagBg + ";color:" + x.tagFg}>${x.tag}</span><h3>${x.title}</h3><span style=${"font-size:13px;line-height:1.4;color:" + x.sub}>${x.text}</span>
          ${x.go && html`<button class="go" tabindex=${k === i ? 0 : -1} style=${"background:" + x.goBg + ";color:" + x.goFg} onClick=${() => runAct(x.act)}>${x.go} →</button>`}</div>
        ${!x.full && html`<div class="art"><span class="tile" style=${"transform:rotate(" + (k % 2 ? 5 : -6) + "deg)"}><img src=${x.src || IMG[x.img]} alt="" /></span></div>`}
      </div>`)}
    </div>
    ${sponso && html`<span class="sponso">SPONSORISÉ</span>`}
    ${isDesk() && n > 1 && html`<button class="sl-arrow l" aria-label="Diapositive précédente" onClick=${() => setI(x => (x - 1 + n) % n)}><${Icon} n="back" s=${22} /></button><button class="sl-arrow r" aria-label="Diapositive suivante" onClick=${() => setI(x => (x + 1) % n)}><span style="display:inline-flex;transform:scaleX(-1)"><${Icon} n="back" s=${22} /></span></button>`}
    <div class="dots">${slides.map((x, k) => html`<button key=${k} aria-label=${"Diapositive " + (k + 1)} class=${k === i ? "on" : ""} style=${"background:" + (dark ? (k === i ? "#0B1B3F" : "rgba(11,27,63,.3)") : (k === i ? "#fff" : "rgba(255,255,255,.5)"))} onClick=${() => setI(k)}></button>`)}</div>
  </div>`;
}

/* Visuel d'un service (sans photo) : couleurs Joyau, icône et nom du métier */
const SV_COLORS = [["#1D4ED8", "#2563EB", "#FFC93C", "#fff"], ["#D62839", "#E8475A", "#FFC93C", "#fff"], ["#0B1B3F", "#1D4ED8", "#FFC93C", "#fff"], ["#FFC93C", "#FFD96B", "#1D4ED8", "#0B1B3F"]];
function ServiceVisual({ p, big }) {
  const i = Math.max(0, SERVICE_CATS.indexOf(p.cat)); const [bg, ring, tile, fg] = SV_COLORS[i % SV_COLORS.length];
  return html`<span class=${"sv-vis" + (big ? " big" : "")} style=${"background:" + bg + ";color:" + fg}>
    <span class="ring" style=${"border-color:" + ring}></span>
    <span class="tile" style=${"background:" + tile}><${Icon} n="wrench" s=${big ? 54 : 30} c=${tile === "#FFC93C" ? "#0B1B3F" : "#fff"} /></span>
    <b>${p.cat}</b>
  </span>`;
}
/* Bannières de la page d'accueil (principale et publicitaire) : gérées par l'administrateur */
const THEMES = {
  nuit: { n: "Bleu nuit", bg: "#0B1B3F", fg: "#fff", sub: "#C7D4F0", d1: "#1D4ED8", d2: "#3B82F6", tagBg: "#1D4ED8", tagFg: "#fff", goBg: "#fff", goFg: "#0B1B3F" },
  rouge: { n: "Rouge", bg: "#D62839", fg: "#fff", sub: "#FFE4E7", d1: "#E8475A", d2: "#FFC93C", tagBg: "#FFC93C", tagFg: "#0B1B3F", goBg: "#0B1B3F", goFg: "#fff" },
  rouge2: { n: "Rouge et jaune", bg: "#D62839", fg: "#fff", sub: "#FFE4E7", d1: "#E8475A", d2: "#FFC93C", tagBg: "#FFC93C", tagFg: "#0B1B3F", goBg: "#FFC93C", goFg: "#0B1B3F" },
  roi: { n: "Bleu roi", bg: "#1D4ED8", fg: "#fff", sub: "#DCE7FF", d1: "#2563EB", d2: "#60A5FA", tagBg: "#FFC93C", tagFg: "#0B1B3F", goBg: "#fff", goFg: "#1D4ED8" },
  jaune: { n: "Jaune", bg: "#FFC93C", fg: "#0B1B3F", sub: "#4A3A10", d1: "#FFD96B", d2: "#D62839", tagBg: "#D62839", tagFg: "#fff", goBg: "#0B1B3F", goFg: "#fff" },
  clair: { n: "Bleu clair", bg: "#EAF1FF", fg: "#0B1B3F", sub: "#33405C", d1: "#DBE6FF", d2: "#1D4ED8", tagBg: "#1D4ED8", tagFg: "#fff", goBg: "#1D4ED8", goFg: "#fff" }
};
const fetchBanners = () => q(sb.from("banners").select("*").order("position").order("created_at"));
function bannerSlide(b) {
  const act = b.action_type === "product" ? { product: b.action_value } : b.action_type === "shop" ? { shop: true } : b.action_type === "cat" ? { cat: b.action_value || "Tout" } : {};
  return Object.assign({}, THEMES[b.theme] || THEMES.nuit, { tag: b.tag, title: b.title, text: b.text, src: b.image_url, img: "sac", go: b.action_type === "none" ? "" : (b.btn_label || "Voir"), act, full: b.layout !== "cadre" && !!b.image_url, pos: b.focus || "center" });
}
function liveBanners(rows, slot) { const today = new Date().toISOString().slice(0, 10); return (rows || []).filter(b => b.slot === slot && b.active && (!b.ends_at || b.ends_at >= today)); }
function HomeBanner({ slot, fallback, sponso }) {
  const bd = useData("banners", fetchBanners);
  if (bd.loading && !bd.data) return html`<div class="slider" style="min-height:230px;background:var(--j-soft)"></div>`;
  const live = liveBanners(bd.data, slot);
  const slides = bd.error || !bd.data ? fallback : live.map(bannerSlide);
  if (!slides.length) return null;
  return html`<${Slider} key=${slot + slides.length + slides.map(x => x.title).join("")} slides=${slides} sponso=${sponso} />`;
}

/* Bannières « Le top des ventes » et « Recommandé pour vous » : 5 articles choisis par l'administrateur */
const FEAT_SEL = "id,slot,position,ends_at,product_id,products(" + "id,name,price,photo_url,kind,price_mode,cat,specs,stock,status,shops(name,city))";
const fetchFeatured = () => q(sb.from("featured").select(FEAT_SEL).order("position").order("created_at"));
const FEAT_COLORS = [["#0B1B3F", "#fff", "#C7D4F0", "#1D4ED8", "#3B82F6", "#FFC93C", "#0B1B3F", "#fff", "#0B1B3F"], ["#D62839", "#fff", "#FFE4E7", "#E8475A", "#FFC93C", "#FFC93C", "#0B1B3F", "#0B1B3F", "#fff"], ["#1D4ED8", "#fff", "#DCE7FF", "#2563EB", "#FFC93C", "#FFC93C", "#0B1B3F", "#fff", "#1D4ED8"], ["#FFC93C", "#0B1B3F", "#4A3A10", "#FFD96B", "#1D4ED8", "#0B1B3F", "#fff", "#1D4ED8", "#fff"], ["#EAF1FF", "#0B1B3F", "#33405C", "#DBE6FF", "#1D4ED8", "#1D4ED8", "#fff", "#0B1B3F", "#fff"]];
function featLive(rows, slot) {
  const today = new Date().toISOString().slice(0, 10);
  return (rows || []).filter(r => r.slot === slot && r.products && r.products.status === "online" && r.products.stock !== 0 && (!r.ends_at || r.ends_at >= today)).slice(0, 5);
}
function FeatSlider({ slot, title }) {
  const fd = useData("featured", fetchFeatured);
  const pr = useData("products", fetchProducts);
  let items = featLive(fd.data, slot);
  /* Sans article choisi par l'administrateur : les annonces les plus récentes, sinon une invitation aux vendeurs */
  if (!items.length) items = (pr.data || []).filter(p => p.photo_url && p.stock !== 0).slice(slot === "top" ? 0 : 5, slot === "top" ? 5 : 10).map(p => ({ products: p }));
  if (!items.length && slot === "reco") items = (pr.data || []).filter(p => p.photo_url && p.stock !== 0).slice(0, 5).map(p => ({ products: p }));
  const tag = slot === "top" ? "LE TOP DES VENTES" : "RECOMMANDÉ POUR VOUS";
  if (!items.length) {
    const promo = [{ tag, title: slot === "top" ? "Votre article dans le Top des ventes." : "Votre article recommandé à tous les clients.", text: "Cette place est à vous : contactez Joyau pour y figurer.", img: "sac", src: slot === "top" ? IMG.sac : IMG.parfum, bg: slot === "top" ? "#0B1B3F" : "#1D4ED8", fg: "#fff", sub: "#C7D4F0", d1: "#2563EB", d2: "#FFC93C", tagBg: "#FFC93C", tagFg: "#0B1B3F", goBg: "#FFC93C", goFg: "#0B1B3F", go: "Ouvrir ma boutique", act: { shop: true } }];
    return html`<div class="feat"><div class="section-title"><h2>${title}</h2></div><${Slider} key=${slot + "promo"} slides=${promo} /></div>`;
  }
  const slides = items.map((r, k) => { const p = r.products, c = FEAT_COLORS[k % FEAT_COLORS.length], sh = p.shops || {};
    return { tag, title: p.name, text: priceLabel(p) + (sh.name ? " · " + sh.name : ""), src: p.photo_url || "", img: "sac", bg: c[0], fg: c[1], sub: c[2], d1: c[3], d2: c[4], tagBg: c[5], tagFg: c[6], goBg: c[7], goFg: c[8], go: "Voir l'article", act: { product: p.id } }; });
  return html`<div class="feat"><div class="section-title"><h2>${title}</h2></div><${Slider} key=${slot + items.length} slides=${slides} /></div>`;
}
function ProductCard({ p }) {
  const fav = getFavs().includes(p.id);
  const shop = p.shops || {};
  return html`<div style="position:relative">
    <button class="pcard" style="width:100%" onClick=${() => push("product", { id: p.id })}>
      <span class="ph">${p.photo_url ? html`<img class="photo" src=${p.photo_url} alt=${p.name} loading="lazy" />` : html`<${ServiceVisual} p=${p} />`}${p.photo_url && html`<span class="cat">${p.cat === "Services" ? "Service" : p.cat}</span>`}${p.stock === 0 && stockInfo(p) && html`<span class="out-tag">${stockInfo(p).txt}</span>`}</span>
      <span class="nm">${p.name}</span>${p.kind !== "service" && specLine(p) && html`<span class="sp">${specLine(p)}</span>`}<span class="sl">${shop.name || ""}${isImmo(p) ? ((p.specs || {}).commune ? " · " + p.specs.commune : shop.city ? " · " + shop.city : "") : p.kind === "service" ? (p.zone || shop.zone ? " · " + (p.zone || shop.zone) : "") : shop.city ? " · " + shop.city : ""}</span><span class="pr">${priceLabel(p)}</span>
    </button>
    <button class="fav" aria-label=${fav ? "Retirer des favoris" : "Ajouter aux favoris"} aria-pressed=${fav} onClick=${() => toggleFav(p.id)}><${Icon} n="heart" s=${17} c=${fav ? "#D62839" : "#0B1B3F"} fill=${fav ? "#D62839" : "none"} /></button>
  </div>`;
}

async function installJoyau() {
  if (typeof INSTALL_EVT !== "undefined" && INSTALL_EVT) { INSTALL_EVT.prompt(); try { await INSTALL_EVT.userChoice; } catch (e) {} INSTALL_EVT = null; rerender(); return; }
  openSheet("installJoyau");
}
function InstallJoyauSheet() {
  const ios = isIOS();
  return html`<${Sheet}><div class="col j-scope" style="gap:14px">
    <span class="row"><span class="j-logo"><span class="sq" style="width:54px;height:54px;border-radius:16px"><${Bag} s=${38} /></span></span><span><h2 style="font-size:19px">Installer Joyau</h2><span class="small" style="color:var(--j-muted)">Une icône sur votre écran d'accueil, comme une application.</span></span></span>
    ${ios ? html`<div class="col" style="gap:10px;line-height:1.5"><span>1. Dans <b>Safari</b>, touchez <b>Partager</b> (le carré avec une flèche vers le haut).</span><span>2. Choisissez <b>Sur l'écran d'accueil</b>.</span><span>3. Touchez <b>Ajouter</b> : l'icône Joyau apparaît.</span></div>`
      : html`<div class="col" style="gap:10px;line-height:1.5"><span>1. Ouvrez le menu <b>⋮</b> de Chrome, en haut à droite.</span><span>2. Touchez <b>Installer l'application</b> ou <b>Ajouter à l'écran d'accueil</b>.</span><span>3. Confirmez : l'icône Joyau apparaît.</span></div>`}
    <button class="btn btn-j btn-block" onClick=${closeSheet}>J'ai compris</button>
  </div><//>`;
}
/* Logo Joyau (haut et bas de page) : retour à l'accueil Joyau */
function joyauHome() { UI.jcat = "Tout"; UI.jq = ""; UI.jf = {}; UI.stack = []; UI.sheet = null; if (!JOYAU_MODE) UI.tab = "joyau"; rerender(); try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch (e) { window.scrollTo(0, 0); } }
function JoyauTop({ hasShop }) {
  const n = getFavs().length;
  return html`<div class="j-top">
    <div class="row">
      ${!JOYAU_MODE && isMember() && html`<button class="icon-btn" style="background:var(--j-soft)" aria-label="Retour à Force Chrétienne" onClick=${() => go("home")}><${Shield} s=${26} /></button>`}
      <span class="grow"><button class="j-home" aria-label="Accueil Joyau" onClick=${joyauHome}><${JoyauLogo} slogan=${JOYAU_MODE || !isMember()} /></button></span>
      ${JOYAU_MODE && !isStandalone() && html`<button class="icon-btn" style="background:#FFF7DD" aria-label="Installer Joyau sur l'écran d'accueil" onClick=${installJoyau}><${Icon} n="download" s=${20} c="#1F3FC4" /></button>`}
      <button class="icon-btn" style="background:var(--j-soft)" aria-label=${"Mes favoris" + (n ? ", " + n : "")} onClick=${() => push("favs")}><${Icon} n="heart" s=${20} c="#0B1B3F" />${n ? html`<span class="badge">${n}</span>` : ""}</button>
      <button class="btn btn-sm" style="background:#D62839;color:#fff;padding:0 12px" onClick=${openShop}><${Icon} n="store" s=${17} />${hasShop ? "Mon espace" : "Vendre"}</button>
    </div>
    <div class="search"><${Icon} n="search" s=${19} c="#55607A" /><input id="j-q" class="input" style="background:var(--j-soft)" value=${UI.jq || ""} onInput=${e => { UI.jq = e.target.value; if (UI.jq) armBack(); rerender(); }} placeholder="Rechercher un produit, un service, un bien…" /></div>
  </div>`;
}

function JoyauTab() {
  const cat = UI.jcat || "Tout";
  const qq = (UI.jq || "").toLowerCase().trim();
  const prods = useData("products", fetchProducts);
  const myShops = useData("my-shops", fetchMyShops);
  const all = prods.data || [];
  const online = all.filter(p => p.kind !== "service" && !isImmo(p));
  const immos = all.filter(isImmo);
  const servs = all.filter(p => p.kind === "service");
  const match = p => !qq || [p.name, p.cat, p.description, p.zone, p.shops && p.shops.name, p.shops && p.shops.city, p.shops && p.shops.metier].concat(Object.values(p.specs || {})).join(" ").toLowerCase().includes(qq);
  const inCat = (qq && cat === "Tout" ? all : online).filter(p => (cat === "Tout" || p.cat === cat) && match(p));
  const filtering = cat !== "Tout" && cat !== "Services" && cat !== "Immobilier";
  const list = filtering ? applyFilters(inCat, cat, UI.jf || {}) : inCat;
  const setCat = c => { UI.jcat = c; UI.jf = {}; UI.jmg = "Tout"; UI.jmt = "Tout"; if (c !== "Tout") armBack(); rerender(); };
  const searching = qq || cat !== "Tout";
  const shopsMap = {};
  online.forEach(p => { if (p.shops) { const s = shopsMap[p.shops.id] || (shopsMap[p.shops.id] = { shop: p.shops, items: [] }); if (s.items.length < 2) s.items.push(p); } });
  const shops = Object.values(shopsMap).slice(0, 10);
  const catIcon = c => c === "Immobilier" ? html`<${Icon} n="building" s=${16} />` : c === "Services" ? html`<${Icon} n="wrench" s=${16} />` : "";
  return html`<div class="j-scope" style="padding-bottom:120px">
    <${JoyauTop} hasShop=${(myShops.data || []).length > 0} />
    <div class="j-body" style="padding:12px 16px 0">
      <div class="chips">${CATS.map(c => html`<button key=${c} class=${"chip" + (c === cat ? " on" : "")} onClick=${() => setCat(c)}>${catIcon(c)}${c === "Services" ? "Prestations de services" : c}</button>`)}</div>
      ${!searching && html`
        <${HomeBanner} slot="hero" fallback=${HERO} />
        ${!S.session && !JOYAU_MODE && html`<div class="row" style="margin-top:12px;padding:12px 14px;border-radius:16px;background:#FFF7DD"><${Shield} s=${30} /><span class="grow small" style="line-height:1.45"><b>Vous êtes membre d'une église ?</b> Rejoignez Force Chrétienne pour réseauter et obtenir le badge Membre vérifié.</span><button class="btn btn-sm" style="background:#0B1B3F;color:#fff" onClick=${() => { if (JOYAU_MODE) { goFC("signup"); return; } S.guest = false; UI.start = "signup"; rerender(); }}>Rejoindre</button></div>`}
        <div class="section-title"><h2>Explorer les univers</h2></div>
        <div class="bento bento-full">
          ${[["Gastronomie", "Gastronomie", "Plats, jus, pâtisseries", "#D62839", IMG.attieke], ["Immobilier", "Immobilier", "Maisons, hôtels, résidences et terrains", "#0B1B3F", IMG.hotel], ["Services", "Prestations de services", "Menuiserie, plomberie, faniko…", "#B7791F", IMG.outils], ["Mode", "Mode", "Wax, sacs, baskets", "#1D4ED8", IMG.robe]].map(([k, t, sub, c, im]) => html`<button key=${k} style=${"background:" + c + ";color:#fff;--o1:" + c + "99;--o2:" + c + "00;--o3:" + c + "D9"} onClick=${() => setCat(k)}><img src=${im} alt="" /><strong>${t}</strong><span class="s">${sub}</span></button>`)}
        </div>
        <${FeatSlider} slot="top" title="Le top des ventes" />`}
      ${cat === "Immobilier" ? html`<${ImmoPane} items=${immos.filter(match)} loading=${prods.loading && !prods.data} />` : cat === "Mode" ? html`<${ModePane} items=${inCat} loading=${prods.loading && !prods.data} />` : cat === "Services" ? html`<${ServicesPane} servs=${servs.filter(match)} loading=${prods.loading && !prods.data} />` : html`
      <div id="j-annonces" class="section-title" style="scroll-margin-top:130px"><h2>${searching ? (cat !== "Tout" ? (cat === "Services" ? "Prestations de services" : cat) : "Résultats") : "Dernières annonces"}</h2><span class="small" style="color:var(--j-muted)">${list.length} annonce${list.length > 1 ? "s" : ""}</span></div>
      ${searching && html`<button class="link" style="margin:-6px 0 12px" onClick=${() => { UI.jcat = "Tout"; UI.jq = ""; UI.jf = {}; rerender(); }}>← Revenir à l'accueil Joyau</button>`}
      ${filtering && inCat.length > 0 && html`<${FilterBar} cat=${cat} items=${inCat} />`}
      ${prods.loading && !prods.data && html`<${Loading} />`}
      <div class="pgrid">${list.map(p => html`<${ProductCard} key=${p.id} p=${p} />`)}</div>
      ${!prods.loading && !list.length && html`<${Empty} icon="store" title=${online.length ? "Aucune annonce trouvée" : "Les premières boutiques ouvrent bientôt"} text=${online.length ? "Essayez un autre mot ou une autre catégorie." : "Ouvrez votre boutique gratuitement et soyez parmi les premiers vendeurs."}>${!online.length && html`<button class="btn btn-j btn-sm" onClick=${openShop}>Ouvrir ma boutique</button>`}<//>`}
      ${!searching && html`<div style="margin-top:26px"><${HomeBanner} slot="promo" fallback=${ADS1} sponso /></div>`}
      ${!searching && immos.length > 0 && html`<div class="section-title"><h2>Immobilier</h2><button class="link" onClick=${() => setCat("Immobilier")}>Voir tout</button></div>
        <div class="pgrid">${immos.slice(0, isDesk() ? 5 : 4).map(p => html`<${ProductCard} key=${p.id} p=${p} />`)}</div>`}
      ${!searching && servs.length > 0 && html`<div class="section-title"><h2>Prestations de services</h2><button class="link" onClick=${() => setCat("Services")}>Voir tout</button></div>
        <div class="pgrid">${servs.slice(0, isDesk() ? 5 : 4).map(p => html`<${ProductCard} key=${p.id} p=${p} />`)}</div>`}`}
      ${!searching && html`
        <${FeatSlider} slot="reco" title="Recommandé pour vous" />
        <div class="section-title"><h2>Acheter en 3 gestes</h2></div>
        <div class="steps">
          <div class="step" style="border-left:4px solid #D62839"><b class="n" style="color:#D62839">01</b><span><b>Trouvez</b><br /><span class="small" style="color:var(--j-muted)">Cherchez ou parcourez les univers, de la mode à la gastronomie.</span></span></div>
          <div class="step" style="border-left:4px solid #FFC93C"><b class="n" style="color:#C99A12">02</b><span><b>Choisissez</b><br /><span class="small" style="color:var(--j-muted)">Couleur, taille, quantité : votre commande est précise.</span></span></div>
          <div class="step" style="border-left:4px solid #1D4ED8"><b class="n" style="color:#1D4ED8">03</b><span><b>Commandez sur WhatsApp</b><br /><span class="small" style="color:var(--j-muted)">Le message part tout prêt chez le vendeur. Paiement et livraison se règlent avec lui.</span></span></div>
        </div>
        ${shops.length > 0 && html`<div class="section-title"><h2>Boutiques</h2></div>
        <div class="hscroll">${shops.map((s, k) => html`<button key=${s.shop.id} class="card col" style="width:210px;flex:none;text-align:left;background:var(--j-soft);border:0;gap:10px" onClick=${() => push("seller", { id: s.shop.id })}>
          <span class="row"><span class="logo-sq" style=${"width:42px;height:42px;background:" + ["#1D4ED8", "#D62839", "#0B1B3F", "#1F3FC4", "#2563EB"][k % 5]}>${initials(s.shop.name)}</span><span class="grow" style="min-width:0"><b style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${s.shop.name}</b><span class="tiny" style="color:var(--j-muted)">${s.shop.city}</span></span></span>
          <span class="row" style="gap:6px">${s.items.map(it => html`<span key=${it.id} style="flex:1;height:64px;border-radius:12px;background:#fff;overflow:hidden">${it.photo_url ? html`<img src=${it.photo_url} alt="" style="width:100%;height:100%;object-fit:cover" loading="lazy" />` : html`<${ServiceVisual} p=${it} />`}</span>`)}</span>
        </button>`)}</div>`}
        <div style="margin-top:26px;background:#1D4ED8;color:#fff;border-radius:24px;padding:24px 20px;position:relative;overflow:hidden" class="col j-cta">
          <span style="position:absolute;right:-60px;top:-90px;width:220px;height:220px;border-radius:999px;border:36px solid #2563EB"></span>
          <h2 style="position:relative;font-size:25px;line-height:1.05">Vous vendez ou proposez un service ?<br />Joyau vous amène les clients.</h2>
          <p style="position:relative;color:#DCE7FF;font-size:14px;line-height:1.5">Boutique gratuite et sans commission, ouverte à tous. Les commandes arrivent sur votre WhatsApp.</p>
          <button class="btn btn-jy" style="position:relative;align-self:flex-start" onClick=${openShop}>${(myShops.data || []).length ? "Gérer mon espace" : "Commencer gratuitement"}</button>
        </div>`}
    </div>
    ${isDesk() && html`<${JoyauFooter} />`}
  </div>`;
}

function Product({ id }) {
  const pr = useData("product:" + id, () => q(sb.from("products").select(PROD_SEL).eq("id", id).maybeSingle()));
  if (pr.data && pr.data.kind === "service") return html`<${ServiceView} p=${pr.data} />`;
  const all = useData("products", fetchProducts);
  const [o, setO] = useState(0); const [s, setS] = useState(0); const [n, setN] = useState(1); const [ph, setPh] = useState(0); const [visite, setVisite] = useState("");
  const [arr, setArr] = useState(""); const [dep, setDep] = useState(""); const [pers, setPers] = useState("2"); const [veut, setVeut] = useState("Visiter le terrain et recevoir les documents");
  useEffect(() => { sb.rpc("product_view", { p_id: id }).then(() => {}, () => {}); }, [id]);
  const p = pr.data;
  if (pr.loading && !p) return html`<div class="overlay j-scope"><${OvHead} title="Joyau" /><${Loading} /></div>`;
  if (!p) return html`<div class="overlay j-scope"><${OvHead} title="Joyau" /><${Empty} icon="store" title="Cette annonce n'est plus disponible" /></div>`;
  const shop = p.shops || {};
  const fav = getFavs().includes(p.id);
  const opts = p.opts || [], sizes = p.sizes || [];
  const others = (all.data || []).filter(x => x.shop_id === p.shop_id && x.id !== p.id).slice(0, 4);
  const C = catSpec(p.cat), act = C.act, rows = specRows(p), st = stockInfo(p);
  const pics = [p.photo_url].concat(p.photos || []).filter(Boolean);
  const maxN = p.stock > 0 ? p.stock : 99;
  const lines = act === "visite" ? ["Bonjour " + shop.name + ", je suis intéressé(e) par votre annonce sur Joyau :", "", "• Bien : " + p.name, "• Prix : " + priceLabel(p)]
    : act === "contact" ? ["Bonjour " + shop.name + ", votre annonce sur Joyau m'intéresse :", "", "• Véhicule : " + p.name, "• Prix : " + priceLabel(p)]
    : act === "resa" ? ["Bonjour " + shop.name + ", je souhaite réserver via Joyau :", "", "• " + (p.cat === "Hôtels" ? "Hôtel" : "Résidence") + " : " + p.name, "• Prix : " + priceLabel(p)]
    : act === "terrain" ? ["Bonjour " + shop.name + ", votre terrain sur Joyau m'intéresse :", "", "• Terrain : " + p.name, "• Prix : " + priceLabel(p)]
    : ["Bonjour " + shop.name + ", je souhaite commander via Joyau :", "", "• Produit : " + p.name];
  if (act === "resa") rows.filter(([l]) => ["Classement", "Chambres", "Capacité", "Commune", "Quartier"].includes(l)).forEach(([l, v]) => lines.push("• " + l + " : " + v));
  else if (act) rows.forEach(([l, v]) => lines.push("• " + l + " : " + v));
  else rows.filter(([l]) => ["Marque", "Modèle", "Stockage", "Mémoire vive (RAM)", "État", "Portion"].includes(l)).forEach(([l, v]) => lines.push("• " + l + " : " + v));
  if (opts.length) lines.push("• " + (p.opt_label || "Option") + " : " + opts[o]);
  if (sizes.length) lines.push("• " + (p.size_label || "Taille") + " : " + sizes[s]);
  if (act === "visite") lines.push(visite.trim() ? "• Visite souhaitée : " + visite.trim() : "", "", "Est-il possible d'organiser une visite ? Merci.");
  else if (act === "contact") lines.push("", "Est-il toujours disponible ? Peut-on se rencontrer pour le voir ? Merci.");
  else if (act === "resa") lines.push("• Arrivée : " + (arr ? arr.split("-").reverse().join("/") : "à préciser"), "• Départ : " + (dep ? dep.split("-").reverse().join("/") : "à préciser"), "• Nombre de personnes : " + (pers || "à préciser"), "", "Merci de me confirmer la disponibilité et le prix total.");
  else if (act === "terrain") lines.push("• Je souhaite : " + veut, visite.trim() ? "• Visite souhaitée : " + visite.trim() : "", "", "Merci de me recontacter.");
  else lines.push("• Quantité : " + n, "• Prix unitaire : " + fmt(p.price), "• Total : " + fmt(p.price * n), "", "Merci de me confirmer la disponibilité, le paiement et la livraison.");
  const msg = lines.filter((x, i, a) => !(x === "" && a[i - 1] === "")).join("\n");
  const btn = act === "resa" ? "Demander une réservation sur WhatsApp" : act === "terrain" ? "Demander une visite ou les documents" : act === "visite" ? "Demander une visite sur WhatsApp" : act === "contact" ? "Contacter le vendeur sur WhatsApp" : "Commander sur WhatsApp";
  const go = () => { sb.rpc("product_click", { p_id: p.id }).then(() => {}, () => {}); openSheet("wa", { msg, num: waNumber(shop.whatsapp), seller: shop.name, title: act === "visite" ? "Votre demande de visite est prête" : act === "resa" ? "Votre demande de réservation est prête" : act === "terrain" ? "Votre demande est prête" : act === "contact" ? "Votre message est prêt" : "" }); };
  return html`<div class="overlay j-scope wide">
    <${OvHead} title=${shop.name || "Joyau"} right=${html`<button class="icon-btn" style="background:var(--j-soft)" aria-label="Partager ce produit" onClick=${() => shareLink(p.name, p.name + " à " + priceLabel(p) + " sur Joyau", location.origin + "/joyau?p=" + p.id)}><${Icon} n="share" s=${19} c="#0B1B3F" /></button><button class="icon-btn" style="background:var(--j-soft)" aria-label=${fav ? "Retirer des favoris" : "Ajouter aux favoris"} onClick=${() => toggleFav(p.id)}><${Icon} n="heart" s=${20} c=${fav ? "#D62839" : "#0B1B3F"} fill=${fav ? "#D62839" : "none"} /></button>`} />
    <div class="prod-grid"><div class="prod-ph-wrap"><div class="prod-ph" style="aspect-ratio:1/1;max-height:420px;width:100%;background:var(--j-soft);overflow:hidden;position:relative"><img src=${pics[ph] || p.photo_url} alt=${p.name} style="width:100%;height:100%;object-fit:cover;display:block" />${st && st.out && html`<span class="out-tag">${st.txt}</span>`}</div>
      ${pics.length > 1 && html`<div class="sv-gal">${pics.map((u, i) => html`<button key=${i} class=${i === ph ? "on" : ""} aria-label=${"Photo " + (i + 1)} onClick=${() => setPh(i)}><img src=${u} alt="" /></button>`)}</div>`}</div>
    <div class="ov-body col" style="gap:16px">
      ${p.owner === uid() && shop.status && shop.status !== "active" && html`<div class="demo-note" style="background:var(--warn-soft);color:var(--warn)">${shop.status === "pending" ? "Votre boutique est en attente de validation : cette annonce sera visible par les acheteurs dès qu'elle sera validée." : "Votre boutique est suspendue : cette annonce n'est pas visible."}</div>`}
      ${p.status !== "online" && html`<div class="demo-note" style="background:var(--warn-soft);color:var(--warn)">${p.status === "hidden_admin" ? "Annonce masquée par l'administrateur." : "Annonce masquée : seuls vous la voyez."}</div>`}
      <div class="col" style="gap:6px"><span class="row" style="gap:6px;flex-wrap:wrap"><span class="pill pill-j">${p.cat === "Services" ? "Prestation de service" : p.cat}</span>${(p.specs || {}).transaction && html`<span class="pill pill-red">${p.specs.transaction === "Location" ? "À louer" : "À vendre"}</span>`}${(p.specs || {}).etat && html`<span class="pill pill-grey">${p.specs.etat}</span>`}</span><h1 style="font-size:23px;line-height:1.15">${p.name}</h1><b style="font-family:var(--f-head);font-size:26px">${priceLabel(p)}</b>
        ${st && html`<span class=${"stock-tag" + (st.out ? " out" : st.low ? " low" : "")}>${st.txt}</span>`}</div>
      <button class="card row" style="text-align:left;border-color:var(--j-line)" onClick=${() => push("seller", { id: p.shop_id })}><span class="logo-sq" style="background:#1D4ED8">${initials(shop.name)}</span><span class="grow"><b>${shop.name}</b><br /><span class="small" style="color:var(--j-muted)"><${SellerBadge} shop=${shop} /> · ${shop.city}</span></span><${Icon} n="arrow" s=${18} /></button>
      ${rows.length > 0 && html`<div class="specs"><b>Fiche technique</b><dl>${rows.map(([l, v]) => html`<div key=${l}><dt>${l}</dt><dd>${v}</dd></div>`)}</dl></div>`}
      ${p.description && html`<p style="line-height:1.6;color:#33405C;white-space:pre-wrap">${p.description}</p>`}
      ${opts.length > 0 && html`<div class="col" style="gap:8px"><b>${p.opt_label || "Option"} : <span style="font-weight:500">${opts[o]}</span></b><div class="row" style="flex-wrap:wrap;gap:8px">${opts.map((x, k) => html`<button key=${x} class=${"opt" + (k === o ? " on" : "")} onClick=${() => setO(k)}>${x}</button>`)}</div></div>`}
      ${sizes.length > 0 && html`<div class="col" style="gap:8px"><b>${p.size_label || "Taille"} : <span style="font-weight:500">${sizes[s]}</span></b><div class="row" style="flex-wrap:wrap;gap:8px">${sizes.map((x, k) => html`<button key=${x} class=${"opt" + (k === s ? " on" : "")} onClick=${() => setS(k)}>${x}</button>`)}</div></div>`}
      ${act === "resa" && html`<div class="card col" style="gap:12px;border-color:var(--j-line);background:var(--j-soft)"><b style="font-family:var(--f-head);font-size:17px">Votre séjour</b>
        <div class="row" style="gap:10px;align-items:flex-start"><span class="grow"><${Field} label="Arrivée"><input id="rs-arr" class="input" type="date" value=${arr} onInput=${e => setArr(e.target.value)} /><//></span><span class="grow"><${Field} label="Départ"><input id="rs-dep" class="input" type="date" value=${dep} onInput=${e => setDep(e.target.value)} /><//></span></div>
        <${Field} label="Nombre de personnes"><input id="rs-pers" class="input" inputmode="numeric" value=${pers} onInput=${e => setPers(e.target.value.replace(/\D/g, ""))} /><//></div>`}
      ${act === "terrain" && html`<div class="col" style="gap:10px"><b>Vous souhaitez</b><div class="row" style="gap:8px;flex-wrap:wrap">${["Visiter le terrain", "Recevoir les documents", "Visiter le terrain et recevoir les documents"].map(x => html`<button key=${x} class=${"opt" + (veut === x ? " on" : "")} onClick=${() => setVeut(x)}>${x === "Visiter le terrain et recevoir les documents" ? "Les deux" : x}</button>`)}</div>
        ${veut !== "Recevoir les documents" && html`<${Field} label="Quand souhaitez-vous visiter ?"><input id="tr-visite" class="input" value=${visite} onInput=${e => setVisite(e.target.value)} placeholder="Ex. samedi matin" /><//>`}</div>`}
      ${act === "visite" && html`<${Field} label="Quand souhaitez-vous visiter ?"><input id="pv-visite" class="input" value=${visite} onInput=${e => setVisite(e.target.value)} placeholder="Ex. samedi matin" /><//>`}
      ${!act && html`<div class="row" style="justify-content:space-between"><div class="qty"><button aria-label="Diminuer la quantité" onClick=${() => setN(Math.max(1, n - 1))}>−</button><span>${n}</span><button aria-label="Augmenter la quantité" onClick=${() => setN(Math.min(maxN, n + 1))}>+</button></div><span style="text-align:right"><span class="small" style="color:var(--j-muted)">Total</span><br /><b style="font-family:var(--f-head);font-size:24px">${fmt(p.price * n)}</b></span></div>`}
      ${st && st.out ? html`<div class="btn btn-block" style="height:58px;font-size:17px;background:var(--soft);color:var(--muted);cursor:default">${st.txt}</div>`
        : html`<button class="btn btn-j btn-block" style="height:58px;font-size:16.5px;padding:0 12px" onClick=${go}><span style="display:inline-flex;flex:none"><${Icon} n="wa" s=${22} /></span>${btn}</button>`}
      ${telNumber(shop.tel) && html`<a class="btn btn-line btn-block" style="border-color:var(--j-line);color:#0B1B3F;height:50px" href=${"tel:+" + telNumber(shop.tel)}><${Icon} n="phone" s=${19} />Appeler ${shop.name}</a>`}
      <p class="center small" style="color:var(--j-muted);margin-top:-8px">${act === "resa" ? "Réservation, paiement et arrivée à confirmer directement avec l'établissement." : act === "terrain" ? "Visite, documents et paiement à voir directement avec le vendeur." : act === "visite" ? "Visite, paiement et papiers à voir directement avec le vendeur." : act === "contact" ? "Essai, paiement et papiers à voir directement avec le vendeur." : "Paiement et livraison à convenir directement avec le vendeur."}</p>
      <button class="btn btn-line btn-block" style="border-color:var(--j-line);color:#1D4ED8" onClick=${() => shareLink(p.name, p.name + " à " + priceLabel(p) + " sur Joyau", location.origin + "/joyau?p=" + p.id)}><${Icon} n="share" s=${18} />Partager cette annonce</button>
      ${others.length > 0 && html`<div><div class="section-title" style="margin-top:8px"><h2 style="font-size:18px">Du même vendeur</h2></div><div class="pgrid">${others.map(x => html`<${ProductCard} key=${x.id} p=${x} />`)}</div></div>`}
      ${p.owner !== uid() && html`<button class="link" style="align-self:center;color:#B91C1C;font-size:13.5px" onClick=${() => openSheet("report", { product_id: p.id, shop_id: p.shop_id, name: p.name })}><${Icon} n="flag" s=${15} c="#B91C1C" />Signaler cette annonce</button>`}
    </div></div>
  </div>`;
}
function WaSheet({ msg, num, seller, title }) {
  const url = "https://wa.me/" + (num || "") + "?text=" + encodeURIComponent(msg);
  return html`<${Sheet}><div class="col j-scope" style="gap:14px">
    <h2 style="font-size:19px">${title || "Votre commande est prête"}</h2>
    <div class="wa-preview"><div class="h"><span class="av" style="width:36px;height:36px;background:#fff;color:#075E54;font-size:13px">${initials(seller)}</span><b>${seller}</b></div><div class="b"><div class="bubble">${msg}</div></div></div>
    <a class="btn btn-wa btn-block" style="height:54px" href=${url} target="_blank" rel="noopener" onClick=${() => setTimeout(closeSheet, 300)}><${Icon} n="wa" s=${22} />Ouvrir WhatsApp et envoyer</a>
    <button class="btn btn-ghost btn-block" onClick=${closeSheet}>${title ? "Modifier ma demande" : "Modifier ma commande"}</button>
  </div><//>`;
}

function Seller({ id }) {
  const shop = useData("shop:" + id, () => q(sb.from("shops").select("*").eq("id", id).maybeSingle()));
  const prods = useData("shop-products:" + id, () => q(sb.from("products").select(PROD_SEL).eq("shop_id", id).eq("status", "online").order("created_at", { ascending: false })));
  const s = shop.data || {};
  const list = prods.data || [];
  return html`<div class="overlay j-scope wide"><${OvHead} title=${s.name || "Boutique"} right=${s.id && html`<button class="icon-btn" style="background:var(--j-soft)" aria-label="Partager la boutique" onClick=${() => shareLink(s.name, "La boutique " + s.name + " sur Joyau", location.origin + "/joyau?s=" + s.id)}><${Icon} n="share" s=${19} c="#0B1B3F" /></button>`} />
    <div style="background:#1D4ED8;color:#fff;padding:22px 16px;position:relative;overflow:hidden" class="row">
      <span style="position:absolute;right:-50px;top:-70px;width:180px;height:180px;border-radius:999px;border:30px solid #2563EB"></span>
      <span class="logo-sq" style="position:relative;width:64px;height:64px;font-size:22px;background:#FFC93C;color:#0B1B3F">${initials(s.name)}</span>
      <span class="grow" style="position:relative"><h1 style="font-size:22px">${s.name || "…"}</h1><span class="small" style="color:#DCE7FF">${s.kind === "services" ? (s.metier || "Prestataire") + (s.zone ? " · " + s.zone : "") + " · " + list.length + " service" + (list.length > 1 ? "s" : "") : s.kind === "immobilier" ? "Immobilier · " + (s.city || "") + " · " + list.length + " bien" + (list.length > 1 ? "s" : "") : (s.city || "") + " · " + list.length + " annonce" + (list.length > 1 ? "s" : "")}</span>${s.id && html`<br /><span class="small" style="display:inline-block;margin-top:6px;padding:3px 10px;border-radius:999px;background:${s.verified ? "#FFC93C" : "rgba(255,255,255,.16)"};color:${s.verified ? "#0B1B3F" : "#fff"};font-weight:700"><${SellerBadge} shop=${s} light /></span>`}</span>
    </div>
    <div class="ov-body">
      ${s.description && html`<p style="line-height:1.6;color:#33405C;margin-bottom:16px">${s.description}</p>`}
      ${s.id && s.owner !== uid() && telNumber(s.tel) && html`<a class="btn btn-line btn-block" style="border-color:var(--j-line);color:#0B1B3F;margin-bottom:16px" href=${"tel:+" + telNumber(s.tel)}><${Icon} n="phone" s=${19} />Appeler ${s.kind === "services" ? "le prestataire" : s.kind === "immobilier" ? "l'annonceur" : "la boutique"}</a>`}
      ${s.kind === "services" && (s.experience || s.zone) && html`<div class="row" style="gap:8px;flex-wrap:wrap;margin-bottom:16px">${s.experience && html`<span class="pill pill-j">${s.experience}</span>`}${s.zone && html`<span class="pill pill-j">Intervient à : ${s.zone}</span>`}</div>`}
      ${!JOYAU_MODE && s.owner && isMember() && s.owner !== uid() && html`<button class="btn btn-line btn-block" style="margin-bottom:16px" onClick=${() => push("profile", { id: s.owner })}>Voir le profil du vendeur</button>`}
      <div class="pgrid">${list.map(p => html`<${ProductCard} key=${p.id} p=${p} />`)}</div>
      ${!prods.loading && !list.length && html`<${Empty} icon="store" title="Aucune annonce en ligne" />`}
      ${s.id && s.owner !== uid() && html`<div class="center" style="margin-top:18px"><button class="link" style="color:#B91C1C;font-size:13.5px" onClick=${() => openSheet("report", { shop_id: s.id, name: s.name })}><${Icon} n="flag" s=${15} c="#B91C1C" />Signaler cette boutique</button></div>`}
    </div>
  </div>`;
}
function Favs() {
  const ids = getFavs();
  const prods = useData("favs:" + ids.join(","), () => ids.length ? q(sb.from("products").select(PROD_SEL).in("id", ids)) : Promise.resolve([]));
  const list = prods.data || [];
  return html`<div class="overlay j-scope"><${OvHead} title="Mes favoris" /><div class="ov-body"><div class="pgrid">${list.map(p => html`<${ProductCard} key=${p.id} p=${p} />`)}</div>${!prods.loading && !list.length && html`<${Empty} icon="heart" title="Aucun favori pour l'instant" text="Touchez le cœur d'une annonce pour la retrouver ici." />`}</div></div>`;
}

/* ===== Espace vendeur : boutique (produits) et/ou espace prestataire (services) ===== */
const fetchMyShops = () => uid() ? q(sb.from("shops").select("*").eq("owner", uid()).order("created_at")).then(a => (a || []).map(x => Object.assign({ kind: "boutique" }, x))) : Promise.resolve([]);
const KIND_TXT = {
  boutique: { space: "Ma boutique", title: "Ma boutique Joyau", one: "boutique", the: "Votre boutique", item: "produit", items: "produits", add: "Ajouter un produit", view: "Voir ma boutique comme un acheteur", share: "Partager le lien de ma boutique", clicks: "commandes WhatsApp", empty: "Votre boutique est vide", validated: "validée", pending: "Boutique en attente de validation.", susp: "Boutique suspendue" },
  immobilier: { space: "Immobilier", title: "Mon espace immobilier", one: "espace immobilier", the: "Votre espace immobilier", item: "bien", items: "biens", add: "Ajouter un bien", view: "Voir ma page comme un client", share: "Partager le lien de ma page", clicks: "demandes WhatsApp", empty: "Aucun bien pour l'instant", validated: "validé", pending: "Espace immobilier en attente de validation.", susp: "Espace immobilier suspendu" },
  services: { space: "Mes services", title: "Mon espace prestataire", one: "espace prestataire", the: "Votre espace prestataire", item: "service", items: "services", add: "Ajouter un service", view: "Voir ma page comme un client", share: "Partager le lien de ma page", clicks: "demandes de devis", empty: "Aucun service pour l'instant", validated: "validé", pending: "Espace prestataire en attente de validation.", susp: "Espace prestataire suspendu" }
};
function Shop({ kind }) {
  const shops = useData("my-shops", fetchMyShops);
  const mine = useData("my-products", () => q(sb.from("products").select("*").eq("owner", uid()).order("created_at", { ascending: false })));
  if (shops.loading && !shops.data) return html`<div class="overlay j-scope"><${OvHead} title="Mon espace vendeur" /><${Loading} /></div>`;
  const all = shops.data || [];
  if (!all.length) return html`<${ShopChoice} />`;
  const k = kind && all.some(x => x.kind === kind) ? kind : (UI.shopKind && all.some(x => x.kind === UI.shopKind) ? UI.shopKind : all[0].kind);
  const s = all.find(x => x.kind === k), T = KIND_TXT[k];
  const KINDS = ["boutique", "services", "immobilier"], mineK = KINDS.filter(x => all.some(y => y.kind === x)), missing = KINDS.filter(x => !mineK.includes(x));
  const KC = { boutique: ["#FFC93C", "#1D4ED8", "#fff", "#4A3A10", "store"], services: ["#1D4ED8", "#FFC93C", "#0B1B3F", "#DCE7FF", "wrench"], immobilier: ["#0B1B3F", "#FFC93C", "#0B1B3F", "#C7D4F0", "building"] }[k];
  const OFFER = { boutique: ["Vous vendez aussi des produits ?", "Ouvrez votre boutique : vos clients commandent sur WhatsApp."], services: ["Vous proposez aussi des services ?", "Ouvrez votre espace prestataire : vos clients vous demandent un devis sur WhatsApp."], immobilier: ["Vous avez des biens immobiliers ?", "Maisons à louer ou à vendre, hôtels, résidences meublées, terrains : publiez-les dans votre espace immobilier."] };
  const list = (mine.data || []).filter(p => p.shop_id === s.id);
  const views = list.reduce((a, p) => a + (p.views || 0), 0), clicks = list.reduce((a, p) => a + (p.clicks || 0), 0);
  const toggle = async p => { try { await q(sb.from("products").update({ status: p.status === "online" ? "hidden" : "online" }).eq("id", p.id)); refresh(); } catch (e) { fail(e); } };
  const setK = x => { UI.shopKind = x; rerender(); };
  return html`<div class="overlay j-scope wide">
    <${OvHead} title=${T.title} right=${html`<button class="icon-btn" style="background:var(--j-soft)" aria-label="Modifier" onClick=${() => push("shopEdit", { kind: k })}><${Icon} n="edit" s=${19} /></button>`} />
    ${all.length > 1 && html`<div style="padding:12px 16px 0"><div class="seg">${mineK.map(x => html`<button key=${x} class=${x === k ? "on" : ""} onClick=${() => setK(x)}>${KIND_TXT[x].space}</button>`)}</div></div>`}
    <div style=${"padding:18px 16px;margin-top:" + (all.length > 1 ? "12px" : "0") + ";background:" + KC[0] + (k === "boutique" ? "" : ";color:#fff")} class="row"><span class="logo-sq" style=${"width:58px;height:58px;font-size:20px;background:" + KC[1] + ";color:" + KC[2]}>${k === "boutique" ? initials(s.name) : html`<${Icon} n=${KC[4]} s=${28} c="#0B1B3F" />`}</span><span class="grow"><h2 style="font-size:21px">${s.name}</h2><span class="small" style=${"color:" + KC[3]}>${k === "services" ? (s.metier || "Prestataire") + (s.zone ? " · " + s.zone : "") : s.city} · WhatsApp ${s.whatsapp}</span></span></div>
    <div class="ov-body col" style="gap:16px">
      ${s.status === "pending" && html`<div class="demo-note" style="background:var(--warn-soft);color:var(--warn);line-height:1.5"><b>${T.pending}</b> L'administrateur vérifie votre ${T.one}. Ajoutez déjà vos ${T.items} : ils seront visibles dès la validation, et vous serez prévenu.</div>`}
      ${s.status === "suspended" && html`<div class="demo-note" style="background:var(--danger-soft);color:var(--danger);line-height:1.5"><b>${T.susp}</b> par l'administrateur : vos annonces ne sont plus visibles sur Joyau. Contactez ${SUPPORT} pour en savoir plus.</div>`}
      ${(s.status === "pending" || isSeller()) && html`<${PushCard} compact title="Soyez prévenu sur ce téléphone" text=${"Validation de votre " + T.one + " et nouvelles de Joyau : recevez une notification, même application fermée."} />`}
      <div class="row" style="gap:8px"><div class="stat"><b>${list.filter(p => p.status === "online").length}</b><span>en ligne</span></div><div class="stat"><b>${views}</b><span>vues</span></div><div class="stat"><b>${clicks}</b><span>${T.clicks}</span></div></div>
      <button class="btn btn-j btn-block" onClick=${() => push("productForm", { shop: s })}><${Icon} n="plus" s=${19} w=${2.6} />${T.add}</button>
      <button class="btn btn-line btn-block" onClick=${() => push("seller", { id: s.id })}><${Icon} n="eye" s=${18} />${T.view}</button>
      <button class="btn btn-line btn-block" onClick=${() => shareLink(s.name, (k === "services" ? "Mes services : " : k === "immobilier" ? "Mes biens immobiliers : " : "Découvrez ma boutique ") + s.name + " sur Joyau", location.origin + "/joyau?s=" + s.id)}><${Icon} n="share" s=${18} />${T.share}</button>
      <div class="section-title" style="margin:6px 0 0"><h2 style="font-size:18px">${k === "services" ? "Mes services" : k === "immobilier" ? "Mes biens" : "Mes annonces"}</h2></div>
      ${list.map(p => html`<div key=${p.id} class="card row" style="border-color:var(--j-line);align-items:flex-start">
        <span style="width:68px;height:68px;border-radius:14px;background:var(--j-soft);flex:none;overflow:hidden;display:flex">${p.photo_url ? html`<img src=${p.photo_url} alt="" style="width:100%;height:100%;object-fit:cover" loading="lazy" />` : html`<${ServiceVisual} p=${p} />`}</span>
        <span class="grow col" style="gap:4px;min-width:0"><b style="font-size:14.5px;line-height:1.3">${p.name}</b><span class="small" style="color:var(--j-muted)">${priceLabel(p)} · ${p.views} vues · ${p.clicks} ${k === "boutique" ? "commandes" : "demandes"}</span>
          <span class="row" style="gap:8px;margin-top:4px;flex-wrap:wrap"><span class=${"pill " + (p.status === "online" ? "pill-ok" : "pill-grey")}>${p.status === "online" ? "En ligne" : p.status === "hidden_admin" ? "Masqué par l'admin" : "Masqué"}</span>
            ${p.status !== "hidden_admin" && html`<button class="link" style="font-size:13px" onClick=${() => toggle(p)}>${p.status === "online" ? "Masquer" : "Remettre en ligne"}</button>`}
            <button class="link" style="font-size:13px" onClick=${() => push("productForm", { shop: s, edit: p })}>Modifier</button>
            <button class="link" style="font-size:13px;color:#B91C1C" onClick=${() => openSheet("confirm", { title: "Supprimer cette annonce ?", text: "« " + p.name + " » sera retirée de Joyau. Cette action est définitive.", ok: "Supprimer", fn: async () => { await q(sb.from("products").delete().eq("id", p.id)); toast("Annonce supprimée."); } })}>Supprimer</button></span></span>
      </div>`)}
      ${!mine.loading && !list.length && html`<${Empty} icon=${k === "services" ? "wrench" : k === "immobilier" ? "building" : "store"} title=${T.empty} text=${"Ajoutez votre premier " + T.item + " : il sera visible " + (s.status === "active" ? "par tous les clients de Joyau." : "dès la validation de votre " + T.one + ".")} />`}
      ${missing.map(other => html`<button key=${other} class="card row" style="text-align:left;border:1.5px dashed #B9C8EE;background:var(--j-soft)" onClick=${() => push("shopNew", { kind: other })}><span class="logo-sq" style="width:44px;height:44px;background:#fff"><${Icon} n=${other === "services" ? "wrench" : other === "immobilier" ? "building" : "store"} s=${22} c="#1D4ED8" /></span><span class="grow"><b>${OFFER[other][0]}</b><br /><span class="small" style="color:var(--j-muted)">${OFFER[other][1]}</span></span><${Icon} n="plus" s=${20} c="#1D4ED8" /></button>`)}
      ${isSeller() && !JOYAU_MODE && html`<div class="row" style="padding:14px;border-radius:18px;background:#FFF7DD;align-items:flex-start"><${Shield} s=${32} /><span class="grow small" style="line-height:1.5"><b>Vous êtes membre d'une église ?</b> Rejoignez Force Chrétienne : réseau professionnel, opportunités et badge <b>Membre vérifié</b> sur votre boutique.<br /><button class="link" style="margin-top:6px" onClick=${startUpgrade}>Rejoindre Force Chrétienne</button></span></div>`}
      ${(isSeller() || JOYAU_MODE) && html`<button class="link" style="align-self:center;margin-top:4px" onClick=${async () => { await signOut(); if (!JOYAU_MODE) { S.guest = true; UI.tab = "joyau"; rerender(); } }}>Se déconnecter</button>`}
    </div>
  </div>`;
}
/* Premier pas : produits ou services ? */
function ShopChoice() {
  const card = (kind, ic, title, text, pts, bg) => html`<button class="card col" style=${"text-align:left;gap:10px;padding:18px;border:2px solid var(--j-line);background:" + bg} onClick=${() => push("shopNew", { kind })}>
    <span class="row"><span class="logo-sq" style="width:50px;height:50px;background:#1D4ED8"><${Icon} n=${ic} s=${26} c="#fff" /></span><b style="font-family:var(--f-head);font-size:19px;line-height:1.15" class="grow">${title}</b><${Icon} n="arrow" s=${20} /></span>
    <span class="small" style="color:var(--j-muted);line-height:1.5">${text}</span>
    <span class="row" style="gap:6px;flex-wrap:wrap">${pts.map(x => html`<span key=${x} class="pill pill-j">${x}</span>`)}</span>
  </button>`;
  return html`<div class="overlay j-scope"><${OvHead} title="Vendre sur Joyau" />
    <div class="ov-body col" style="gap:14px">
      <h2 style="font-size:23px">Que proposez-vous ?</h2>
      <p class="muted" style="margin-top:-6px;line-height:1.5">Choisissez votre activité. Vous pourrez ouvrir les autres espaces plus tard.</p>
      <div class="sv-choice">
        ${card("boutique", "store", "Je vends des produits", "Ouvrez votre boutique : vêtements, téléphones, plats, électroménager… Les clients commandent sur votre WhatsApp.", ["Prix fixe", "Couleurs et tailles", "Commande WhatsApp"], "#fff")}
        ${card("immobilier", "building", "Je propose de l'immobilier", "Maisons à louer ou à vendre, hôtels, résidences meublées, terrains : les clients demandent une visite ou une réservation sur votre WhatsApp.", ["Jusqu'à 10 photos", "Visite ou réservation", "5 rubriques"], "#fff")}
        ${card("services", "wrench", "Je propose des services", "Créez votre espace prestataire : plomberie, couture, coiffure, cours, traiteur… Les clients vous demandent un devis sur WhatsApp.", ["Sur devis ou à partir de", "Zone d'intervention", "Photos de réalisations"], "#fff")}
      </div>
      <p class="small center" style="color:var(--j-muted)">Gratuit et sans commission. Votre espace est validé une fois par l'administrateur, puis vos annonces sont publiées instantanément.</p>
      ${(isSeller() || JOYAU_MODE) && html`<button class="link" style="align-self:center;margin-top:4px" onClick=${async () => { await signOut(); if (!JOYAU_MODE) { S.guest = true; UI.tab = "joyau"; rerender(); } }}>Se déconnecter</button>`}
    </div></div>`;
}
function ShopForm({ edit, kind }) {
  const k = kind || "boutique", T = KIND_TXT[k], sv = k === "services", im = k === "immobilier";
  const cur = edit ? (CACHE["my-shops"] || []).find(x => x.kind === k) : null;
  const me = S.me || {};
  const [f, setF] = useState(cur ? { name: cur.name, whatsapp: cur.whatsapp, tel: cur.tel || "", city: cur.city || "", description: cur.description || "", metier: cur.metier || "", zone: cur.zone || "", experience: cur.experience || "" }
    : { name: sv ? [me.prenoms, me.nom].filter(Boolean).join(" ") : "", whatsapp: me.whatsapp || me.tel || "", tel: me.tel || me.whatsapp || "", city: me.ville || "", description: "", metier: "", zone: me.ville || "", experience: "" });
  const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const set = k2 => e => setF(Object.assign({}, f, { [k2]: e.target.value }));
  const submit = async () => {
    if (!f.name.trim() || f.whatsapp.replace(/\D/g, "").length < 8) { setErr(sv ? "Indiquez votre nom de prestataire et un numéro WhatsApp valide." : "Donnez un nom à votre boutique et un numéro WhatsApp valide."); return; }
    if (sv && !f.metier) { setErr("Choisissez votre métier."); return; }
    setBusy(true);
    try {
      const row = { name: f.name.trim(), whatsapp: f.whatsapp.trim(), tel: (f.tel || "").trim(), city: f.city.trim() || "Abidjan", description: f.description.trim() };
      if (sv) Object.assign(row, { metier: f.metier, zone: f.zone.trim(), experience: f.experience.trim() });
      if (cur) await q(sb.from("shops").update(row).eq("id", cur.id)); else await q(sb.from("shops").insert(Object.assign({ owner: uid(), kind: k }, row)));
      delete CACHE["my-shops"]; UI.shopKind = k;
      if (cur) back(); else { UI.stack = UI.stack.filter(o => o.type !== "shopNew" && o.type !== "shop"); push("shop", { kind: k }); }
      refresh(); toast(cur ? "Modifications enregistrées." : isAdmin() ? (sv ? "Votre espace prestataire est ouvert !" : im ? "Votre espace immobilier est ouvert !" : "Votre boutique est ouverte !") : (sv ? "Espace prestataire créé ! Il sera visible après validation par l'administrateur." : im ? "Espace immobilier créé ! Il sera visible après validation par l'administrateur." : "Boutique créée ! Elle sera visible après validation par l'administrateur."));
    } catch (e) { fail(e); }
    setBusy(false);
  };
  return html`<div class="overlay j-scope"><${OvHead} title=${cur ? (sv ? "Modifier mon espace prestataire" : im ? "Modifier mon espace immobilier" : "Modifier ma boutique") : (sv ? "Mon espace prestataire" : im ? "Mon espace immobilier" : "Ouvrir ma boutique")} />
    <div class="ov-body col" style="gap:14px">
      ${!cur && html`<div style="background:#1D4ED8;color:#fff;border-radius:20px;padding:18px" class="col"><b style="font-family:var(--f-head);font-size:20px">${sv ? "Trouvez de nouveaux clients" : "Gratuit, sans commission"}</b><span class="small" style="color:#DCE7FF;line-height:1.5">${sv ? "Présentez votre métier et vos réalisations. Les clients vous demandent un devis directement sur votre WhatsApp. Votre espace est validé une fois par l'administrateur." : "L'administrateur valide votre boutique une seule fois, puis chaque produit que vous ajoutez est publié instantanément. Les commandes arrivent directement sur votre WhatsApp."}</span></div>`}
      <${Field} label=${sv ? "Votre nom ou celui de votre entreprise" : im ? "Nom de votre agence, hôtel, résidence ou votre nom" : "Nom de la boutique"} req><input id="sh-name" class="input" value=${f.name} onInput=${set("name")} placeholder=${sv ? "Ex. Koffi Plomberie Services" : im ? "Ex. Agence Akwaba Immobilier" : "Ex. Les Délices de Rose"} /><//>
      ${sv && html`<${Field} label="Votre métier" req><select id="sh-metier" class="input" value=${f.metier} onChange=${set("metier")}><option value="">Choisir…</option>${SERVICE_CATS.map(c => html`<option key=${c} value=${c}>${c}</option>`)}</select><//>`}
      <${Field} label="Numéro WhatsApp" req hint=${sv ? "Les demandes de devis arrivent sur ce numéro." : "Les acheteurs vous écrivent sur ce numéro. Format : 07 00 00 00 00 ou avec l'indicatif."}><input id="sh-wa" class="input" inputmode="tel" value=${f.whatsapp} onInput=${set("whatsapp")} placeholder="07 00 00 00 00" /><//>
      <${Field} label="Numéro pour les appels" hint="Affiche un bouton « Appeler » sur vos annonces. Laissez vide si vous ne souhaitez pas recevoir d'appels."><input id="sh-tel" class="input" type="tel" inputmode="tel" value=${f.tel} onInput=${set("tel")} placeholder="07 00 00 00 00" /><//>
      ${sv ? html`<${Field} label="Zone d'intervention" hint="Les communes ou quartiers où vous vous déplacez."><input id="sh-zone" class="input" value=${f.zone} onInput=${set("zone")} placeholder="Ex. Cocody, Bingerville, Riviera" /><//>
        <${Field} label="Expérience"><input id="sh-exp" class="input" value=${f.experience} onInput=${set("experience")} placeholder="Ex. 10 ans d'expérience" /><//>`
        : html`<${Field} label=${im ? "Commune" : "Ville ou quartier"}><input id="sh-city" class="input" value=${f.city} onInput=${set("city")} placeholder="Cocody" /><//>`}
      <${Field} label="Présentation"><textarea id="sh-desc" class="input" value=${f.description} onInput=${set("description")} placeholder=${sv ? "Votre savoir-faire, vos références, vos horaires…" : im ? "Votre activité, vos zones, vos conditions de visite ou de réservation…" : "Ce que vous vendez, vos délais de livraison…"}></textarea><//>
      ${err && html`<span class="err-msg">${err}</span>`}
      ${cur && html`<button type="button" class="link" style="order:99;align-self:center;color:#B91C1C;font-size:13.5px;margin-top:6px" onClick=${() => openSheet("confirm", { title: (sv ? "Fermer mon espace prestataire" : im ? "Fermer mon espace immobilier" : "Fermer ma boutique") + " ?", text: "« " + cur.name + " » et toutes ses annonces seront supprimées définitivement de Joyau. Cette action ne peut pas être annulée.", ok: sv || im ? "Fermer mon espace" : "Fermer ma boutique", fn: async () => { await q(sb.from("shops").delete().eq("id", cur.id)); delete CACHE["my-shops"]; UI.stack = []; toast(sv || im ? "Votre espace est fermé." : "Votre boutique est fermée."); } })}>${sv ? "Fermer mon espace prestataire" : im ? "Fermer mon espace immobilier" : "Fermer ma boutique"}</button>`}
      <${Busy} on=${busy} cls="btn btn-j btn-block" onClick=${submit}>${cur ? "Enregistrer" : sv ? "Créer mon espace prestataire" : im ? "Créer mon espace immobilier" : "Ouvrir ma boutique"}<//>
    </div></div>`;
}
/* Formulaire d'un service */
function ServiceForm({ shop, edit }) {
  const e0 = edit || {};
  const [f, setF] = useState({ name: e0.name || "", cat: e0.cat || shop.metier || SERVICE_CATS[0], mode: e0.price_mode || "des", price: e0.price ? String(e0.price) : "", zone: e0.zone || shop.zone || "", delai: e0.delai || "", description: e0.description || "" });
  const [pics, setPics] = useState([e0.photo_url].concat(e0.photos || []).filter(Boolean).map(u => ({ url: u })));
  const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const set = k => e => setF(Object.assign({}, f, { [k]: e.target.value }));
  const submit = async () => {
    const price = f.mode === "devis" ? 0 : parseInt(String(f.price).replace(/\D/g, ""), 10);
    if (!f.name.trim()) { setErr("Indiquez le nom du service."); return; }
    if (f.mode !== "devis" && !(price > 0)) { setErr("Indiquez un tarif, ou choisissez « Sur devis »."); return; }
    setBusy(true);
    try {
      const row = { name: f.name.trim(), cat: f.cat, price, price_mode: f.mode, zone: f.zone.trim(), delai: f.delai.trim(), description: f.description.trim() };
      const urls = [];
      for (const x of pics) urls.push(x.blob ? publicUrl("products", await uploadFile("products", x.blob, "service")) : x.url);
      row.photo_url = urls[0] || ""; row.photos = urls.slice(1);
      if (edit) await q(sb.from("products").update(row).eq("id", edit.id));
      else await q(sb.from("products").insert(Object.assign({ shop_id: shop.id, owner: uid() }, row)));
      back(); refresh(); toast(edit ? "Service mis à jour." : shop.status && shop.status !== "active" ? "Service enregistré : il sera visible dès la validation de votre espace." : "Service en ligne sur Joyau.");
    } catch (x) { fail(x); }
    setBusy(false);
  };
  return html`<div class="overlay j-scope"><${OvHead} title=${edit ? "Modifier le service" : "Nouveau service"} />
    <div class="ov-body col" style="gap:14px">
      <${Field} label="Nom du service" req><input id="sv-name" class="input" value=${f.name} onInput=${set("name")} placeholder="Ex. Installation et réparation de plomberie" /><//>
      <${Field} label="Métier"><select id="sv-cat" class="input" value=${f.cat} onChange=${set("cat")}>${SERVICE_CATS.map(c => html`<option key=${c} value=${c}>${c}</option>`)}</select><//>
      <${Field} label="Tarif" req>
        <div class="seg">${[["des", "À partir de"], ["fixe", "Prix fixe"], ["devis", "Sur devis"]].map(([k, l]) => html`<button type="button" key=${k} class=${f.mode === k ? "on" : ""} onClick=${() => setF(Object.assign({}, f, { mode: k }))}>${l}</button>`)}</div>
        ${f.mode !== "devis" ? html`<input id="sv-price" class="input" style="margin-top:8px" inputmode="numeric" value=${f.price} onInput=${set("price")} placeholder="Montant en FCFA, ex. 15000" />` : html`<span class="small" style="color:var(--j-muted);margin-top:6px">Le client vous décrit son besoin et vous lui envoyez votre prix sur WhatsApp.</span>`}
      <//>
      <${Field} label="Photos de vos réalisations" hint="Facultatif, jusqu'à 5 photos : chantiers terminés, avant / après, travaux réalisés. La première sert de photo principale.">
        <div class="sv-thumbs">${pics.map((x, i) => html`<span key=${i} class="sv-thumb"><img src=${x.blob ? x.prev : x.url} alt=${"Photo " + (i + 1)} /><button type="button" aria-label="Retirer cette photo" onClick=${() => setPics(pics.filter((_, j) => j !== i))}><${Icon} n="close" s=${14} /></button></span>`)}
        ${pics.length < 5 && html`<${Upload} key=${"up" + pics.length} id=${"sv-photo-" + pics.length} icon=${pics.length ? "plus" : "photo"} label="Ajouter une photo" sub=${pics.length + " / 5"} max=${1200} onFile=${(b, u) => setPics(pics.concat([{ blob: b, prev: u }]))} />`}</div><//>
      <${Field} label="Zone d'intervention"><input id="sv-zone" class="input" value=${f.zone} onInput=${set("zone")} placeholder="Ex. Cocody, Riviera, Bingerville" /><//>
      <${Field} label="Délai ou disponibilité"><input id="sv-delai" class="input" value=${f.delai} onInput=${set("delai")} placeholder="Ex. Intervention sous 24 h, 7 j / 7" /><//>
      <${Field} label="Description"><textarea id="sv-desc" class="input" value=${f.description} onInput=${set("description")} placeholder="Ce que comprend votre prestation, le matériel fourni, les garanties…"></textarea><//>
      ${err && html`<span class="err-msg">${err}</span>`}
      <${Busy} on=${busy} cls="btn btn-j btn-block" onClick=${submit}>${edit ? "Enregistrer" : "Mettre en ligne"}<//>
    </div></div>`;
}
/* Rubrique « Immobilier » : 5 onglets */
function ImmoPane({ items, loading }) {
  const sub = UI.jimmo || "Tout";
  const setSub = x => { UI.jimmo = x; UI.jf = {}; rerender(); };
  const inSub = items.filter(p => sub === "Tout" || immoSub(p) === sub);
  const list = sub === "Tout" ? inSub : applyFilters(inSub, sub, UI.jf || {});
  const publish = () => { const sh = CACHE["my-shops"] || []; if (S.session && S.me && sh.some(x => x.kind === "immobilier")) push("shop", { kind: "immobilier" }); else if (S.session && S.me && sh.length) push("shopNew", { kind: "immobilier" }); else openShop(); };
  return html`<div>
    <div class="sv-hero sv-photo" style="background:#0B1B3F"><img class="sv-bg" src=${IMG.immo} alt="" /><span class="sv-shade" style="--c1:#0B1B3F8C;--c2:#0B1B3F33;--c3:#0B1B3F00"></span><span class="col" style="gap:8px;position:relative;z-index:1"><span style="align-self:flex-start;background:#FFC93C;color:#0B1B3F;font-family:var(--f-head);font-size:11px;font-weight:800;letter-spacing:1.4px;padding:5px 10px;border-radius:999px">IMMOBILIER</span><h2>Votre prochain chez-vous est ici.</h2><span style="color:#C7D4F0;font-size:14px;line-height:1.5">Louez, achetez, réservez : demandez une visite ou une réservation directement sur WhatsApp.</span></span><span class="sv-hero-ic"><${Icon} n="building" s=${54} c="#0B1B3F" /></span></div>
    <div class="immo-tabs">${["Tout"].concat(IMMO_SUBS).map(x => { const c = x === "Tout" ? items.length : items.filter(p => immoSub(p) === x).length; return html`<button key=${x} class=${"immo-tab" + (x === sub ? " on" : "")} onClick=${() => setSub(x)}><b>${x === "Tout" ? "Tout l'immobilier" : x}</b><span>${x === "Tout" ? c + " annonce" + (c > 1 ? "s" : "") : IMMO_IC[x] + " · " + c}</span></button>`; })}</div>
    <div class="section-title"><h2>${sub === "Tout" ? "Toutes les annonces" : sub}</h2><span class="small" style="color:var(--j-muted)">${list.length} annonce${list.length > 1 ? "s" : ""}</span></div>
    <button class="link" style="margin:-6px 0 12px" onClick=${() => { UI.jcat = "Tout"; UI.jq = ""; UI.jf = {}; UI.jimmo = "Tout"; rerender(); }}>← Revenir à l'accueil Joyau</button>
    ${sub !== "Tout" && inSub.length > 0 && html`<${FilterBar} cat=${sub} items=${inSub} />`}
    ${loading && html`<${Loading} />`}
    <div class="pgrid">${list.map(p => html`<${ProductCard} key=${p.id} p=${p} />`)}</div>
    ${!loading && !list.length && html`<${Empty} icon="building" title=${inSub.length ? "Aucune annonce ne correspond" : "Les premières annonces arrivent"} text=${inSub.length ? "Modifiez ou effacez les filtres." : "Propriétaire, agence, hôtel ou résidence ? Publiez vos biens gratuitement."} />`}
    <div class="row sv-cta" style="margin-top:22px;padding:16px;border-radius:20px;background:#FFF7DD;gap:12px"><span class="logo-sq" style="background:#0B1B3F"><${Icon} n="building" s=${22} c="#FFC93C" /></span><span class="grow small" style="line-height:1.45"><b>Vous avez un bien à louer ou à vendre ?</b> Maison, hôtel, résidence meublée ou terrain : publiez-le et recevez les demandes sur WhatsApp.</span><button class="btn btn-sm btn-j" onClick=${publish}>Publier mon bien</button></div>
  </div>`;
}
/* Rubrique « Mode » : Femme / Homme / Enfant puis type d'article */
function ModePane({ items, loading }) {
  const g = UI.jmg || "Tout", t = UI.jmt || "Tout";
  const setG = x => { UI.jmg = x; UI.jmt = "Tout"; UI.jf = {}; rerender(); };
  const setT = x => { UI.jmt = x; rerender(); };
  const inG = items.filter(p => g === "Tout" || (p.specs || {}).genre === g);
  const inT = inG.filter(p => t === "Tout" || (p.specs || {}).tmode === t);
  const list = applyFilters(inT, "Mode", UI.jf || {});
  const types = g === "Tout" ? [] : modeTypes(g);
  return html`<div>
    <div class="sv-hero sv-hero-mode sv-photo" style="background:#D62839"><img class="sv-bg" src=${IMG.robe} alt="" style="object-position:center 25%" /><span class="sv-shade" style="--c1:#D628398C;--c2:#D6283933;--c3:#D6283900"></span><span class="col" style="gap:8px;position:relative;z-index:1"><span style="align-self:flex-start;background:#FFC93C;color:#0B1B3F;font-family:var(--f-head);font-size:11px;font-weight:800;letter-spacing:1.4px;padding:5px 10px;border-radius:999px">MODE</span><h2>Habillez-vous chez les créateurs d'ici.</h2><span style="color:#FFE4E7;font-size:14px;line-height:1.5">Femme, homme, enfant : vêtements, chaussures, sacs et pagnes. Commandez directement sur WhatsApp.</span></span><span class="sv-hero-ic" style="overflow:hidden"><img src=${IMG.robe} alt="" style="width:100%;height:100%;object-fit:cover" /></span></div>
    <div class="immo-tabs">${["Tout"].concat(MODE_GENRES).map(x => { const c = x === "Tout" ? items.length : items.filter(p => (p.specs || {}).genre === x).length; return html`<button key=${x} class=${"immo-tab" + (x === g ? " on" : "")} onClick=${() => setG(x)}><b>${x === "Tout" ? "Toute la mode" : "Mode " + x.toLowerCase()}</b><span>${c} annonce${c > 1 ? "s" : ""}</span></button>`; })}</div>
    ${types.length > 0 && html`<div class="chips" style="margin-top:10px">${["Tout"].concat(types).map(x => { const c = x === "Tout" ? inG.length : inG.filter(p => (p.specs || {}).tmode === x).length; return html`<button key=${x} class=${"chip" + (x === t ? " on" : "")} title=${x === "Tout" ? "" : MODE_HINT[g][x]} onClick=${() => setT(x)}>${x === "Tout" ? "Tous les articles" : x}${c ? " · " + c : ""}</button>`; })}</div>`}
    <div class="section-title"><h2>${g === "Tout" ? "Toute la mode" : t === "Tout" ? "Mode " + g.toLowerCase() : t + " · " + g}</h2><span class="small" style="color:var(--j-muted)">${list.length} annonce${list.length > 1 ? "s" : ""}</span></div>
    ${g !== "Tout" && t !== "Tout" && MODE_HINT[g][t] && html`<p class="small" style="color:var(--j-muted);margin:-8px 0 10px">${MODE_HINT[g][t]}</p>`}
    <button class="link" style="margin:-6px 0 12px" onClick=${() => { UI.jcat = "Tout"; UI.jq = ""; UI.jf = {}; UI.jmg = "Tout"; UI.jmt = "Tout"; rerender(); }}>← Revenir à l'accueil Joyau</button>
    ${inT.length > 0 && html`<${FilterBar} cat="Mode" items=${inT} />`}
    ${loading && html`<${Loading} />`}
    <div class="pgrid">${list.map(p => html`<${ProductCard} key=${p.id} p=${p} />`)}</div>
    ${!loading && !list.length && html`<${Empty} icon="store" title=${inT.length ? "Aucune annonce ne correspond" : "Pas encore d'annonce ici"} text=${inT.length ? "Modifiez ou effacez les filtres." : "Vous vendez de la mode ? Publiez vos articles gratuitement."}>${!inT.length && html`<button class="btn btn-j btn-sm" onClick=${openShop}>Vendre sur Joyau</button>`}<//>`}
  </div>`;
}
/* Rubrique « Prestations de services » */
function ServicesPane({ servs, loading }) {
  const [m, setM] = useState("Tous");
  const metiers = SERVICE_CATS.filter(c => servs.some(p => p.cat === c));
  const list = servs.filter(p => m === "Tous" || p.cat === m);
  return html`<div>
    <div class="sv-hero sv-photo" style="background:#1D4ED8"><img class="sv-bg" src=${IMG.outils} alt="" /><span class="sv-shade" style="--c1:#1D4ED88C;--c2:#1D4ED833;--c3:#1D4ED800"></span><span class="col" style="gap:8px;position:relative;z-index:1"><span class="tag" style="align-self:flex-start;background:#FFC93C;color:#0B1B3F;font-family:var(--f-head);font-size:11px;font-weight:800;letter-spacing:1.4px;padding:5px 10px;border-radius:999px">PRESTATIONS DE SERVICES</span><h2>Des professionnels près de chez vous.</h2><span style="color:#DCE7FF;font-size:14px;line-height:1.5">Choisissez un prestataire et demandez votre devis directement sur WhatsApp.</span></span><span class="sv-hero-ic"><${Icon} n="wrench" s=${54} c="#0B1B3F" /></span></div>
    ${metiers.length > 0 && html`<div class="chips" style="margin-top:14px">${["Tous"].concat(metiers).map(c => html`<button key=${c} class=${"chip" + (c === m ? " on" : "")} onClick=${() => setM(c)}>${c}</button>`)}</div>`}
    <div class="section-title"><h2>${m === "Tous" ? "Tous les prestataires" : m}</h2><span class="small" style="color:var(--j-muted)">${list.length} service${list.length > 1 ? "s" : ""}</span></div>
    <button class="link" style="margin:-6px 0 12px" onClick=${() => { UI.jcat = "Tout"; UI.jq = ""; rerender(); }}>← Revenir à l'accueil Joyau</button>
    ${loading && html`<${Loading} />`}
    <div class="pgrid">${list.map(p => html`<${ProductCard} key=${p.id} p=${p} />`)}</div>
    ${!loading && !list.length && html`<${Empty} icon="wrench" title="Les premiers prestataires arrivent" text="Vous êtes plombier, couturière, coiffeuse, traiteur… ? Proposez vos services gratuitement." />`}
    <div class="row sv-cta" style="margin-top:22px;padding:16px;border-radius:20px;background:#FFF7DD;gap:12px"><span class="logo-sq" style="background:#1D4ED8"><${Icon} n="wrench" s=${22} c="#fff" /></span><span class="grow small" style="line-height:1.45"><b>Vous êtes prestataire ?</b> Présentez vos services et recevez des demandes de devis sur WhatsApp.</span><button class="btn btn-sm btn-j" onClick=${() => { if (S.session && S.me && (CACHE["my-shops"] || []).length) push("shopNew", { kind: "services" }); else openShop(); }}>Proposer mes services</button></div>
  </div>`;
}
/* Fiche d'un service : demande de devis sur le WhatsApp du prestataire */
function ServiceView({ p }) {
  const all = useData("products", fetchProducts);
  const [ph, setPh] = useState(0);
  const [b, setB] = useState(""); const [lieu, setLieu] = useState(""); const [date, setDate] = useState(""); const [err, setErr] = useState("");
  useEffect(() => { sb.rpc("product_view", { p_id: p.id }).then(() => {}, () => {}); }, [p.id]);
  const shop = p.shops || {};
  const pics = [p.photo_url].concat(p.photos || []).filter(Boolean);
  const fav = getFavs().includes(p.id);
  const others = (all.data || []).filter(x => x.shop_id === p.shop_id && x.id !== p.id).slice(0, 4);
  const zone = p.zone || shop.zone;
  const ask = () => {
    if (b.trim().length < 5) { setErr("Décrivez votre besoin en quelques mots."); return; }
    setErr("");
    const lines = ["Bonjour " + shop.name + ", je vous contacte via Joyau pour une demande de devis :", "", "• Service : " + p.name];
    lines.push("• Mon besoin : " + b.trim());
    if (lieu.trim()) lines.push("• Lieu de l'intervention : " + lieu.trim());
    if (date.trim()) lines.push("• Date souhaitée : " + date.trim());
    lines.push("", "Merci de me faire parvenir votre devis.");
    sb.rpc("product_click", { p_id: p.id }).then(() => {}, () => {});
    openSheet("wa", { msg: lines.join("\n"), num: waNumber(shop.whatsapp), seller: shop.name, title: "Votre demande de devis est prête" });
  };
  return html`<div class="overlay j-scope wide">
    <${OvHead} title=${shop.name || "Joyau"} right=${html`<button class="icon-btn" style="background:var(--j-soft)" aria-label="Partager ce service" onClick=${() => shareLink(p.name, p.name + " sur Joyau", location.origin + "/joyau?p=" + p.id)}><${Icon} n="share" s=${19} c="#0B1B3F" /></button><button class="icon-btn" style="background:var(--j-soft)" aria-label=${fav ? "Retirer des favoris" : "Ajouter aux favoris"} onClick=${() => toggleFav(p.id)}><${Icon} n="heart" s=${20} c=${fav ? "#D62839" : "#0B1B3F"} fill=${fav ? "#D62839" : "none"} /></button>`} />
    <div class="prod-grid"><div class="prod-ph-wrap"><div class="prod-ph" style="aspect-ratio:4/3;max-height:420px;width:100%;background:var(--j-soft);overflow:hidden;position:relative">${pics.length ? html`<img src=${pics[ph] || p.photo_url} alt=${p.name} style="width:100%;height:100%;object-fit:cover;display:block" />` : html`<${ServiceVisual} p=${p} big />`}</div>
      ${pics.length > 1 && html`<div class="sv-gal">${pics.map((u, i) => html`<button key=${i} class=${i === ph ? "on" : ""} aria-label=${"Photo " + (i + 1)} onClick=${() => setPh(i)}><img src=${u} alt="" /></button>`)}</div>`}</div>
    <div class="ov-body col" style="gap:16px">
      ${p.owner === uid() && shop.status && shop.status !== "active" && html`<div class="demo-note" style="background:var(--warn-soft);color:var(--warn)">Votre espace prestataire est en attente de validation : ce service sera visible dès qu'il sera validé.</div>`}
      <div class="col" style="gap:6px"><span class="pill pill-j" style="align-self:flex-start"><${Icon} n="wrench" s=${13} />${p.cat}</span><h1 style="font-size:23px;line-height:1.15">${p.name}</h1><b style="font-family:var(--f-head);font-size:24px">${priceLabel(p)}</b></div>
      <button class="card row" style="text-align:left;border-color:var(--j-line)" onClick=${() => push("seller", { id: p.shop_id })}><span class="logo-sq" style="background:#1D4ED8"><${Icon} n="wrench" s=${22} c="#fff" /></span><span class="grow"><b>${shop.name}</b><br /><span class="small" style="color:var(--j-muted)"><${SellerBadge} shop=${shop} />${shop.experience ? " · " + shop.experience : ""}</span></span><${Icon} n="arrow" s=${18} /></button>
      <div class="sv-info">${zone && html`<div><${Icon} n="pin" s=${18} c="#1D4ED8" /><span><b>Zone d'intervention</b><br />${zone}</span></div>`}${p.delai && html`<div><${Icon} n="calendar" s=${18} c="#1D4ED8" /><span><b>Délai / disponibilité</b><br />${p.delai}</span></div>`}</div>
      ${p.description && html`<p style="line-height:1.6;color:#33405C;white-space:pre-wrap">${p.description}</p>`}
      <div class="card col" style="gap:12px;border-color:var(--j-line);background:var(--j-soft)">
        <b style="font-family:var(--f-head);font-size:17px">Demander un devis</b>
        <${Field} label="Votre besoin" req><textarea id="dv-besoin" class="input" style="min-height:90px" value=${b} onInput=${e => setB(e.target.value)} placeholder="Ex. Fuite sous l'évier de la cuisine, à réparer rapidement"></textarea><//>
        <div class="row" style="gap:10px;align-items:flex-start"><span class="grow"><${Field} label="Lieu"><input id="dv-lieu" class="input" value=${lieu} onInput=${e => setLieu(e.target.value)} placeholder="Ex. Cocody Angré" /><//></span><span class="grow"><${Field} label="Date souhaitée"><input id="dv-date" class="input" value=${date} onInput=${e => setDate(e.target.value)} placeholder="Ex. samedi matin" /><//></span></div>
        ${err && html`<span class="err-msg">${err}</span>`}
        <button class="btn btn-j btn-block" style="height:56px;font-size:16px;padding:0 12px" onClick=${ask}><span style="display:inline-flex;flex:none"><${Icon} n="wa" s=${22} /></span>Demander un devis sur WhatsApp</button>
        ${telNumber(shop.tel) && html`<a class="btn btn-line btn-block" style="border-color:var(--j-line);color:#0B1B3F;height:50px" href=${"tel:+" + telNumber(shop.tel)}><${Icon} n="phone" s=${19} />Appeler ${shop.name}</a>`}
        <span class="center small" style="color:var(--j-muted)">Votre demande arrive directement sur le WhatsApp de ${shop.name}.</span>
      </div>
      <button class="btn btn-line btn-block" style="border-color:var(--j-line);color:#1D4ED8" onClick=${() => shareLink(p.name, p.name + " sur Joyau", location.origin + "/joyau?p=" + p.id)}><${Icon} n="share" s=${18} />Partager ce service</button>
      ${others.length > 0 && html`<div><div class="section-title" style="margin-top:8px"><h2 style="font-size:18px">Autres services de ce prestataire</h2></div><div class="pgrid">${others.map(x => html`<${ProductCard} key=${x.id} p=${x} />`)}</div></div>`}
      ${p.owner !== uid() && html`<button class="link" style="align-self:center;color:#B91C1C;font-size:13.5px" onClick=${() => openSheet("report", { product_id: p.id, shop_id: p.shop_id, name: p.name })}><${Icon} n="flag" s=${15} c="#B91C1C" />Signaler ce service</button>`}
    </div></div>
  </div>`;
}
/* ===== Fiches techniques par catégorie ===== */
const ETAT = ["Neuf", "Comme neuf", "Occasion"];
const SPEC_F = {
  marque: { l: "Marque", ph: "Ex. Samsung" }, modele: { l: "Modèle", ph: "Ex. Galaxy A54" },
  etat: { l: "État", o: ETAT }, garantie: { l: "Garantie", ph: "Ex. 6 mois" },
  stockage: { l: "Stockage", o: ["16 Go", "32 Go", "64 Go", "128 Go", "256 Go", "512 Go", "1 To", "2 To"] },
  ram: { l: "Mémoire vive (RAM)", o: ["2 Go", "3 Go", "4 Go", "6 Go", "8 Go", "12 Go", "16 Go", "32 Go"] },
  processeur: { l: "Processeur", ph: "Ex. Intel Core i5" },
  matiere: { l: "Matière", ph: "Ex. Wax 100 % coton" },
  transaction: { l: "Vente ou location", o: ["Vente", "Location"] },
  type: { l: "Type de bien", o: ["Maison / Villa", "Appartement", "Terrain", "Magasin / Bureau", "Hôtel / Résidence meublée"] },
  superficie: { l: "Superficie (m²)", ph: "Ex. 250", num: 1, u: " m²" }, pieces: { l: "Nombre de pièces", ph: "Ex. 4", num: 1 },
  commune: { l: "Commune", ph: "Ex. Cocody" }, quartier: { l: "Quartier", ph: "Ex. Riviera Faya" },
  papiers: { l: "Papiers", o: ["ACD", "Titre foncier", "Lettre d'attribution", "Attestation villageoise", "Autre"] },
  annee: { l: "Année", ph: "Ex. 2018", num: 1 }, km: { l: "Kilométrage", ph: "Ex. 85000", num: 1, u: " km" },
  carburant: { l: "Carburant", o: ["Essence", "Diesel", "Hybride", "Électrique"] }, boite: { l: "Boîte de vitesses", o: ["Manuelle", "Automatique"] },
  portion: { l: "Portion", ph: "Ex. 1 personne, plateau de 10" }, preparation: { l: "Délai de préparation", ph: "Ex. 2 h, commande la veille" },
  livraison: { l: "Zone de livraison", ph: "Ex. Cocody, Plateau, Marcory" },
  /* Immobilier */
  itype: { l: "Type de bien", o: ["Villa", "Maison basse", "Duplex", "Appartement", "Studio"] },
  chambres: { l: "Chambres", ph: "Ex. 3", num: 1 }, sdb: { l: "Salles d'eau", ph: "Ex. 2", num: 1 },
  caution: { l: "Caution (en mois)", ph: "Ex. 2", num: 1, u: " mois" }, avance: { l: "Avance (en mois)", ph: "Ex. 2", num: 1, u: " mois" },
  terrain_sup: { l: "Superficie du terrain (m²)", ph: "Ex. 600", num: 1, u: " m²" },
  equip: { l: "Équipements", multi: 1, o: ["Meublé", "Climatisation", "Parking", "Gardien", "Cuisine équipée", "Eau chaude", "Piscine", "Jardin", "Groupe électrogène", "Forage", "Wi-Fi", "Ascenseur"] },
  etoiles: { l: "Classement", o: ["Non classé", "1 étoile", "2 étoiles", "3 étoiles", "4 étoiles", "5 étoiles"] },
  services_h: { l: "Services", multi: 1, o: ["Piscine", "Wi-Fi", "Restaurant", "Petit-déjeuner", "Bar", "Parking", "Climatisation", "Navette aéroport", "Salle de conférence", "Plage privée"] },
  capacite: { l: "Capacité (personnes)", ph: "Ex. 4", num: 1, u: " pers." }, sejour_min: { l: "Séjour minimum", ph: "Ex. 2 nuits" },
  prix_mois: { l: "Prix au mois (facultatif, FCFA)", ph: "Ex. 600000", num: 1, u: " FCFA" },
  superficie_t: { l: "Superficie", ph: "Ex. 500 m² ou 2 hectares" },
  lotissement: { l: "Lotissement", o: ["Loti", "Non loti"] },
  viab: { l: "Viabilisation", multi: 1, o: ["Eau", "Électricité", "Route bitumée"] },
  prix_type: { l: "Le prix indiqué est", o: ["Prix total", "Prix au m²"] },
  /* Mode */
  genre: { l: "Genre", o: ["Femme", "Homme", "Enfant"] },
  tmode: { l: "Type d'article", o: ["Vêtements", "Tenues traditionnelles", "Chaussures", "Sacs & maroquinerie", "Accessoires", "Pagnes & tissus", "Sport"] }
};
/* Rubrique Mode : genre puis type d'article */
const MODE_GENRES = ["Femme", "Homme", "Enfant"];
const modeTypes = g => g === "Enfant" ? SPEC_F.tmode.o.slice(0, 5) : SPEC_F.tmode.o;
const MODE_HINT = {
  Femme: { "Vêtements": "Robes, jupes, hauts, pantalons, ensembles", "Tenues traditionnelles": "Complets pagne, boubous, kaba", "Chaussures": "Talons, sandales, baskets, ballerines", "Sacs & maroquinerie": "Sacs à main, pochettes", "Accessoires": "Foulards, ceintures, lunettes, perruques", "Pagnes & tissus": "Wax, bazin, kita", "Sport": "Tenues et chaussures de sport" },
  Homme: { "Vêtements": "Chemises, t-shirts, pantalons, costumes", "Tenues traditionnelles": "Boubous, complets, chemises wax", "Chaussures": "Mocassins, baskets, sandales, babouches", "Sacs & maroquinerie": "Sacoches, portefeuilles", "Accessoires": "Ceintures, casquettes, lunettes, cravates", "Pagnes & tissus": "Bazin, tissus", "Sport": "Tenues et chaussures de sport" },
  Enfant: { "Vêtements": "Fille, garçon, bébé", "Tenues traditionnelles": "Tenues de fête", "Chaussures": "Chaussures enfant", "Sacs & maroquinerie": "Cartables, sacs", "Accessoires": "Casquettes, accessoires" }
};
/* Tailles proposées au vendeur selon le genre et le type */
function modeSizes(g, t) {
  if (t === "Chaussures") return g === "Enfant" ? ["20", "22", "24", "26", "28", "30", "32", "34", "36"] : ["36", "37", "38", "39", "40", "41", "42", "43", "44", "45", "46"];
  if (t === "Sacs & maroquinerie" || t === "Accessoires") return ["Taille unique"];
  if (t === "Pagnes & tissus") return ["2 yards", "3 yards", "6 yards", "12 yards"];
  if (g === "Enfant") return ["0-3 mois", "6 mois", "1 an", "2 ans", "4 ans", "6 ans", "8 ans", "10 ans", "12 ans", "14 ans"];
  return ["XS", "S", "M", "L", "XL", "XXL", "3XL", "Taille unique"];
}
/* Les 5 rubriques de l'espace immobilier */
const IMMO_SUBS = ["Maisons à louer", "Maisons à vendre", "Hôtels", "Résidences meublées", "Terrains"];
const IMMO_IC = { "Maisons à louer": "Pour vivre au mois", "Maisons à vendre": "Devenez propriétaire", "Hôtels": "Pour vos séjours", "Résidences meublées": "Tout équipé, à la nuit", "Terrains": "Pour bâtir" };
/* Pour chaque catégorie : champs, choix proposés à l'acheteur, type d'action */
const CAT_SPECS = {
  "Mode": { f: ["genre", "tmode", "marque", "matiere", "etat"], o1: "Couleur", o2: "Taille", ph1: "Rouge, Noir, Blanc", ph2: "S, M, L, XL ou 38, 39, 40" },
  "Téléphones": { f: ["marque", "modele", "stockage", "ram", "etat", "garantie"], o1: "Couleur", ph1: "Noir, Bleu" },
  "Informatique": { f: ["marque", "modele", "processeur", "ram", "stockage", "etat", "garantie"], o1: "Couleur", ph1: "Gris, Noir" },
  "Électroménager": { f: ["marque", "modele", "etat", "garantie"], o1: "Couleur", ph1: "Blanc, Inox" },
  "Immobilier": { f: ["transaction", "type", "superficie", "pieces", "commune", "quartier", "papiers"], act: "visite", one: 1 },
  "Maisons à louer": { f: ["itype", "pieces", "chambres", "sdb", "superficie", "commune", "quartier", "caution", "avance", "equip"], act: "visite", one: 1, immo: 1, unit: " / mois", priceL: "Loyer par mois (FCFA)", out: "Déjà loué", ph: "Ex. Villa 4 pièces à Cocody Angré" },
  "Maisons à vendre": { f: ["itype", "pieces", "chambres", "sdb", "superficie", "terrain_sup", "commune", "quartier", "papiers", "equip"], act: "visite", one: 1, immo: 1, priceL: "Prix de vente (FCFA)", out: "Vendu", ph: "Ex. Duplex 6 pièces avec piscine" },
  "Hôtels": { f: ["etoiles", "chambres", "commune", "quartier", "services_h"], act: "resa", one: 1, immo: 1, unit: " / nuit", from: 1, priceL: "Prix de la nuit, à partir de (FCFA)", out: "Complet", ph: "Ex. Hôtel Le Baobab" },
  "Résidences meublées": { f: ["chambres", "capacite", "sejour_min", "prix_mois", "commune", "quartier", "equip"], act: "resa", one: 1, immo: 1, unit: " / nuit", priceL: "Prix par nuit (FCFA)", out: "Indisponible", ph: "Ex. Résidence 2 chambres à Riviera" },
  "Terrains": { f: ["superficie_t", "commune", "quartier", "papiers", "lotissement", "viab", "prix_type"], act: "terrain", one: 1, immo: 1, priceL: "Prix (FCFA)", out: "Vendu", ph: "Ex. Terrain de 500 m² à Bingerville" },
  "Auto & Moto": { f: ["marque", "modele", "annee", "km", "carburant", "boite", "etat"], act: "contact", one: 1 },
  "Gastronomie": { f: ["portion", "preparation", "livraison"], o1: "Choix", o2: "Accompagnement", ph1: "Poulet, Poisson", ph2: "Attiéké, Alloco" },
  "Beauté": { f: ["marque", "etat"], o1: "Contenance", ph1: "50 ml, 100 ml" },
  "Bijoux & Montres": { f: ["marque", "matiere", "etat"], o1: "Couleur", o2: "Taille", ph1: "Or, Argent", ph2: "52, 54, 56" },
  "Maison": { f: ["marque", "matiere", "etat"], o1: "Couleur", o2: "Dimensions", ph1: "Beige, Gris", ph2: "160x200, 180x200" },
  "Bébé": { f: ["marque", "etat"], o1: "Couleur", o2: "Âge / taille", ph1: "Bleu, Rose", ph2: "0-3 mois, 3-6 mois" }
};
const catSpec = c => CAT_SPECS[c] || { f: ["marque", "etat"], o1: "Couleur", o2: "Taille", ph1: "Rouge, Noir", ph2: "S, M, L" };
/* Prix d'une annonce immobilière : « / mois », « / nuit », « à partir de », « / m² » */
function immoPrice(p) { const C = CAT_SPECS[p.cat]; if (!C || !C.immo) return null; const suf = C.unit || (p.specs && p.specs.prix_type === "Prix au m²" ? " / m²" : ""); return (C.from ? "À partir de " : "") + fmt(p.price) + suf; }
const isImmo = p => p.kind === "immobilier" || p.cat === "Immobilier";
function immoSub(p) { if (p.kind === "immobilier" || IMMO_SUBS.includes(p.cat)) return p.cat; const s = p.specs || {}; return s.type === "Terrain" ? "Terrains" : s.type === "Hôtel / Résidence meublée" ? "Résidences meublées" : s.transaction === "Location" ? "Maisons à louer" : "Maisons à vendre"; }
function specVal(k, v) { const d = SPEC_F[k] || {}; if (Array.isArray(v)) return v.join(", "); if (v === undefined || v === null || v === "") return ""; return d.num ? String(v).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + (d.u || "") : String(v); }
/* Ligne courte sous le nom du produit (carte) */
function specLine(p) {
  const s = p.specs || {}, c = p.cat;
  const pc = n => n && n + (+n > 1 ? " pièces" : " pièce");
  const parts = c === "Maisons à louer" || c === "Maisons à vendre" ? [s.itype, pc(s.pieces), s.superficie && specVal("superficie", s.superficie), s.commune]
    : c === "Hôtels" ? [s.etoiles, s.chambres && s.chambres + " chambres", s.commune]
    : c === "Résidences meublées" ? [s.chambres && s.chambres + (+s.chambres > 1 ? " chambres" : " chambre"), s.capacite && s.capacite + " pers.", s.commune]
    : c === "Terrains" ? [s.superficie_t, s.papiers, s.commune]
    : c === "Immobilier" ? [s.transaction, s.pieces && s.pieces + (+s.pieces > 1 ? " pièces" : " pièce"), s.superficie && specVal("superficie", s.superficie), s.commune]
    : c === "Auto & Moto" ? [s.annee, s.km && specVal("km", s.km), s.carburant, s.boite]
    : c === "Téléphones" || c === "Informatique" ? [s.stockage, s.ram && s.ram + " RAM", s.etat]
    : c === "Gastronomie" ? [s.portion]
    : c === "Mode" ? [s.genre, s.tmode, s.marque || s.etat]
    : [s.marque, s.etat];
  return parts.filter(Boolean).join(" · ");
}
function specRows(p) { const s = p.specs || {}; return catSpec(p.cat).f.filter(k => s[k] !== undefined && s[k] !== "" && !(Array.isArray(s[k]) && !s[k].length)).map(k => [SPEC_F[k].l.replace(/ \((m²|en mois|personnes|facultatif, FCFA)\)/, ""), specVal(k, s[k])]); }
/* Disponibilité (stock) */
function stockInfo(p) {
  const one = catSpec(p.cat).one;
  if (p.stock === 0 && catSpec(p.cat).out) return { out: true, txt: catSpec(p.cat).out };
  if (p.stock === 0) return { out: true, txt: one ? (p.cat === "Immobilier" && (p.specs || {}).transaction === "Location" ? "Déjà loué" : "Vendu") : "Rupture de stock" };
  if (!one && p.stock > 0 && p.stock <= 5) return { low: true, txt: "Plus que " + p.stock + " disponible" + (p.stock > 1 ? "s" : "") };
  if (!one && p.stock > 5) return { txt: "En stock" };
  return null;
}

/* ===== Filtres d'une catégorie ===== */
function applyFilters(list, cat, F) {
  let r = list.filter(p => {
    const s = p.specs || {};
    if (F.min && p.price < +F.min) return false;
    if (F.max && p.price > +F.max) return false;
    if (F.etat && s.etat !== F.etat) return false;
    if (F.marque && (s.marque || "").toLowerCase() !== F.marque.toLowerCase()) return false;
    if (F.taille && !(p.sizes || []).includes(F.taille)) return false;
    if (F.transaction && s.transaction !== F.transaction) return false;
    if (F.type && s.type !== F.type) return false;
    if (F.commune && (s.commune || (p.shops || {}).city || "").toLowerCase() !== F.commune.toLowerCase()) return false;
    if (F.carburant && s.carburant !== F.carburant) return false;
    if (F.itype && s.itype !== F.itype) return false;
    if (F.papiers && s.papiers !== F.papiers) return false;
    if (F.etoiles && s.etoiles !== F.etoiles) return false;
    if (F.lotissement && s.lotissement !== F.lotissement) return false;
    if (F.pieces && !(+s.pieces >= +F.pieces)) return false;
    if (F.chambres && !(+s.chambres >= +F.chambres)) return false;
    if (F.equip && !([].concat(s.equip || [], s.services_h || []).includes(F.equip))) return false;
    if (F.dispo && p.stock === 0) return false;
    if (F.genre && s.genre !== F.genre) return false;
    if (F.tmode && s.tmode !== F.tmode) return false;
    return true;
  });
  if (F.tri === "asc") r = r.slice().sort((a, b) => a.price - b.price);
  if (F.tri === "desc") r = r.slice().sort((a, b) => b.price - a.price);
  return r;
}
function FilterBar({ cat, items }) {
  const F = UI.jf || (UI.jf = {});
  const [open, setOpen] = useState(false);
  const set = (k, v) => { UI.jf = Object.assign({}, F, { [k]: v }); rerender(); };
  const uniq = arr => Array.from(new Set(arr.filter(Boolean))).sort((a, b) => String(a).localeCompare(String(b), "fr"));
  const spec = catSpec(cat), has = k => spec.f.includes(k);
  const marques = uniq(items.map(p => (p.specs || {}).marque));
  const tailles = cat === "Mode" ? uniq([].concat.apply([], items.map(p => p.sizes || []))) : [];
  const communes = cat === "Immobilier" || IMMO_SUBS.includes(cat) ? uniq(items.map(p => (p.specs || {}).commune)) : [];
  const n = Object.keys(F).filter(k => F[k] && k !== "tri").length;
  const sel = (k, label, opts) => html`<label class="jf-f"><span>${label}</span><select class="input" value=${F[k] || ""} onChange=${e => set(k, e.target.value)}><option value="">Tous</option>${opts.map(o => html`<option key=${o} value=${o}>${o}</option>`)}</select></label>`;
  return html`<div class="jf">
    <div class="row" style="gap:8px;flex-wrap:wrap">
      <button class=${"chip" + (open || n ? " on" : "")} onClick=${() => setOpen(!open)}><${Icon} n="search" s=${15} />Filtrer${n ? " (" + n + ")" : ""}</button>
      ${cat === "Immobilier" && ["Vente", "Location"].map(t => html`<button key=${t} class=${"chip" + (F.transaction === t ? " on" : "")} onClick=${() => set("transaction", F.transaction === t ? "" : t)}>${t === "Vente" ? "À vendre" : "À louer"}</button>`)}
      <select class="input jf-tri" value=${F.tri || ""} onChange=${e => set("tri", e.target.value)} aria-label="Trier"><option value="">Plus récents</option><option value="asc">Prix croissant</option><option value="desc">Prix décroissant</option></select>
    </div>
    ${open && html`<div class="jf-panel">
      <label class="jf-f"><span>Prix min (FCFA)</span><input class="input" inputmode="numeric" value=${F.min || ""} onInput=${e => set("min", e.target.value.replace(/\D/g, ""))} placeholder="0" /></label>
      <label class="jf-f"><span>Prix max (FCFA)</span><input class="input" inputmode="numeric" value=${F.max || ""} onInput=${e => set("max", e.target.value.replace(/\D/g, ""))} placeholder="Illimité" /></label>
      ${has("marque") && marques.length > 0 && sel("marque", "Marque", marques)}
      ${has("etat") && sel("etat", "État", ETAT)}
      ${tailles.length > 0 && sel("taille", "Taille", tailles)}
      ${cat === "Immobilier" && sel("type", "Type de bien", SPEC_F.type.o)}
      ${communes.length > 0 && sel("commune", "Commune", communes)}
      ${cat === "Auto & Moto" && sel("carburant", "Carburant", SPEC_F.carburant.o)}
      ${has("itype") && sel("itype", "Type de bien", SPEC_F.itype.o)}
      ${has("pieces") && sel("pieces", "Pièces (minimum)", ["1", "2", "3", "4", "5", "6"])}
      ${has("chambres") && sel("chambres", "Chambres (minimum)", ["1", "2", "3", "4", "5"])}
      ${has("etoiles") && sel("etoiles", "Classement", SPEC_F.etoiles.o)}
      ${has("papiers") && sel("papiers", "Papiers", SPEC_F.papiers.o)}
      ${has("lotissement") && sel("lotissement", "Lotissement", SPEC_F.lotissement.o)}
      ${has("equip") && sel("equip", "Équipement", SPEC_F.equip.o)}
      ${has("services_h") && sel("equip", "Service", SPEC_F.services_h.o)}
      <label class="jf-f jf-check"><input type="checkbox" checked=${!!F.dispo} onChange=${e => set("dispo", e.target.checked)} /><span>Disponible uniquement</span></label>
      ${n > 0 && html`<button class="link" style="align-self:end;padding:10px 0" onClick=${() => { UI.jf = { tri: F.tri }; rerender(); }}>Effacer les filtres</button>`}
    </div>`}
  </div>`;
}

/* ===== Formulaire produit (adapté à la catégorie) ===== */
function ProductForm({ shop, edit }) {
  if (shop && shop.kind === "services") return html`<${ServiceForm} shop=${shop} edit=${edit} />`;
  const e0 = edit || {};
  const immo = shop && shop.kind === "immobilier", maxX = immo ? 9 : 4;
  const [f, setF] = useState({ name: e0.name || "", cat: e0.cat && e0.cat !== "Services" ? e0.cat : immo ? IMMO_SUBS[0] : "Mode", price: e0.price ? String(e0.price) : "", description: e0.description || "", opts: (e0.opts || []).join(", "), sizes: (e0.sizes || []).join(", "), stock: e0.stock === null || e0.stock === undefined ? "" : String(e0.stock) });
  const [sp, setSp] = useState(Object.assign({}, e0.specs || {}));
  const [photo, setPhoto] = useState(null); const [prev, setPrev] = useState(e0.photo_url || "");
  const [extra, setExtra] = useState((e0.photos || []).map(u => ({ url: u })));
  const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const set = k => e => setF(Object.assign({}, f, { [k]: e.target.value }));
  const setS = k => e => setSp(Object.assign({}, sp, { [k]: e.target.value }));
  const togS = (k, o) => { const a = Array.isArray(sp[k]) ? sp[k] : []; setSp(Object.assign({}, sp, { [k]: a.includes(o) ? a.filter(x => x !== o) : a.concat([o]) })); };
  const split = s => s.split(",").map(x => x.trim()).filter(Boolean);
  const C = catSpec(f.cat);
  const loc = f.cat === "Immobilier" && sp.transaction === "Location";
  const submit = async () => {
    const price = parseInt(String(f.price).replace(/\D/g, ""), 10);
    if (!f.name.trim() || isNaN(price) || price < 0 || (!photo && !prev)) { setErr("Ajoutez une photo, un nom et un prix."); return; }
    if (f.cat === "Immobilier" && !sp.transaction) { setErr("Indiquez s'il s'agit d'une vente ou d'une location."); return; }
    if (f.cat === "Mode" && (!sp.genre || !sp.tmode)) { setErr("Mode : choisissez le genre (Femme, Homme ou Enfant) et le type d'article."); return; }
    setBusy(true);
    try {
      const photo_url = photo ? publicUrl("products", await uploadFile("products", photo, "produit")) : e0.photo_url;
      const photos = [];
      for (const x of extra) photos.push(x.blob ? publicUrl("products", await uploadFile("products", x.blob, "produit")) : x.url);
      const specs = {}; C.f.forEach(k => { if (SPEC_F[k].multi) { if (Array.isArray(sp[k]) && sp[k].length) specs[k] = sp[k]; return; } const v = String(sp[k] || "").trim(); if (v) specs[k] = SPEC_F[k].num ? (v.match(/\d[\d\s.]*/) || [""])[0].replace(/[\s.]/g, "") : v; if (specs[k] === "") delete specs[k]; });
      const opts = C.o1 ? split(f.opts) : [], sizes = C.o2 ? split(f.sizes) : [];
      const stock = C.one ? (f.stock === "0" ? 0 : null) : (String(f.stock).trim() === "" ? null : Math.max(0, parseInt(String(f.stock).replace(/\D/g, ""), 10) || 0));
      const row = { name: f.name.trim(), cat: f.cat, price, description: f.description.trim(), photo_url, photos, specs, stock, opt_label: opts.length ? C.o1 : "", opts, size_label: sizes.length ? C.o2 : "", sizes };
      if (edit) await q(sb.from("products").update(row).eq("id", edit.id));
      else await q(sb.from("products").insert(Object.assign({ shop_id: shop.id, owner: uid() }, row)));
      back(); refresh(); toast(edit ? "Annonce mise à jour." : shop.status && shop.status !== "active" ? "Annonce enregistrée : elle sera visible dès la validation de votre " + (immo ? "espace immobilier." : "boutique.") : "Annonce en ligne sur Joyau.");
    } catch (x) { fail(x); }
    setBusy(false);
  };
  const pick = (k, o) => { const nx = Object.assign({}, sp, { [k]: sp[k] === o ? "" : o }); if (k === "genre" && !modeTypes(nx.genre).includes(nx.tmode)) nx.tmode = ""; setSp(nx); };
  const field = k => { const d = SPEC_F[k];
    if (k === "genre" || k === "tmode") { const opts = k === "tmode" ? modeTypes(sp.genre) : d.o; return html`<div key=${k} class="field pf-wide"><label>${d.l} <span style="color:#D62839">*</span></label>${k === "tmode" && !sp.genre ? html`<span class="small" style="color:var(--j-muted)">Choisissez d'abord le genre.</span>` : html`<div class="row" style="gap:8px;flex-wrap:wrap">${opts.map(o => html`<button type="button" id=${"sp-" + k + "-" + o.replace(/\W+/g, "")} key=${o} class=${"opt" + (sp[k] === o ? " on" : "")} onClick=${() => pick(k, o)}>${o}</button>`)}</div>`}</div>`; }
    if (d.multi) return html`<div key=${k} class="field pf-wide"><label>${d.l}</label><div class="row" style="gap:8px;flex-wrap:wrap">${d.o.map(o => html`<button type="button" key=${o} class=${"opt" + ((sp[k] || []).includes(o) ? " on" : "")} onClick=${() => togS(k, o)}>${o}</button>`)}</div></div>`; return html`<${Field} key=${k} label=${d.l} req=${k === "transaction"}>${d.o ? html`<select id=${"sp-" + k} class="input" value=${sp[k] || ""} onChange=${setS(k)}><option value="">Choisir…</option>${d.o.map(o => html`<option key=${o} value=${o}>${o}</option>`)}</select>` : html`<input id=${"sp-" + k} class="input" inputmode=${d.num ? "numeric" : "text"} value=${sp[k] || ""} onInput=${setS(k)} placeholder=${d.ph || ""} />`}<//>`; };
  return html`<div class="overlay j-scope"><${OvHead} title=${edit ? "Modifier l'annonce" : "Nouvelle annonce"} />
    <div class="ov-body col" style="gap:14px">
      <${Field} label=${immo ? "Type d'annonce" : "Catégorie"} req><select id="pp-cat" class="input" value=${f.cat} onChange=${set("cat")}>${(immo ? IMMO_SUBS : CATS.slice(1).filter(c => c !== "Services" && (c !== "Immobilier" || f.cat === "Immobilier"))).map(c => html`<option key=${c} value=${c}>${c}</option>`)}</select><//>
      <${Field} label="Photo principale" req><${Upload} id="pf-photo" icon="photo" label="Ajouter une photo" sub="Lumière naturelle, fond simple" preview=${prev} max=${1200} onFile=${(b, u) => { setPhoto(b); setPrev(u); }} /><//>
      <${Field} label="Autres photos" hint=${immo ? "Jusqu'à 9 photos de plus : chaque pièce, l'extérieur, la vue, le terrain…" : "Jusqu'à 4 photos de plus : autres angles, détails, intérieur…"}>
        <div class="sv-thumbs">${extra.map((x, i) => html`<span key=${i} class="sv-thumb"><img src=${x.blob ? x.prev : x.url} alt=${"Photo " + (i + 2)} /><button type="button" aria-label="Retirer cette photo" onClick=${() => setExtra(extra.filter((_, j) => j !== i))}><${Icon} n="close" s=${14} /></button></span>`)}
        ${extra.length < maxX && html`<${Upload} key=${"up" + extra.length} id=${"pf-extra-" + extra.length} icon="plus" label="Ajouter une photo" sub=${extra.length + " / " + maxX} max=${1200} onFile=${(b, u) => setExtra(extra.concat([{ blob: b, prev: u }]))} />`}</div><//>
      <${Field} label="Nom de l'annonce" req><input id="pp-name" class="input" value=${f.name} onInput=${set("name")} placeholder=${C.ph ? C.ph : f.cat === "Immobilier" ? "Ex. Villa 4 pièces avec piscine" : f.cat === "Auto & Moto" ? "Ex. Toyota Corolla 2018" : f.cat === "Téléphones" ? "Ex. Samsung Galaxy A54" : f.cat === "Gastronomie" ? "Ex. Poulet braisé + attiéké" : "Ex. Robe wax cintrée"} /><//>
      <${Field} label=${C.priceL || (loc ? "Loyer par mois (FCFA)" : "Prix (FCFA)")} req><input id="pp-price" class="input" inputmode="numeric" value=${f.price} onInput=${set("price")} placeholder=${loc ? "Ex. 350000" : "Ex. 5000"} /><//>
      <div class="card col" style="gap:12px;border-color:var(--j-line);background:var(--j-soft)">
        <b>${immo ? "Caractéristiques · " : "Fiche technique · "}${f.cat}</b>
        <div class="pf-grid">${C.f.map(field)}</div>
      </div>
      ${(C.o1 || C.o2) && html`<div class="card col" style="gap:12px;border-color:var(--j-line)">
        <b>Choix proposés à l'acheteur <span class="small" style="color:var(--j-muted);font-weight:500">(facultatif)</span></b>
        ${C.o1 && html`<${Field} label=${C.o1}><input id="pp-opts" class="input" value=${f.opts} onInput=${set("opts")} placeholder=${C.ph1} /><//>`}
        ${C.o2 && html`<${Field} label=${C.o2}><input id="pp-sizes" class="input" value=${f.sizes} onInput=${set("sizes")} placeholder=${f.cat === "Mode" ? modeSizes(sp.genre, sp.tmode).slice(0, 4).join(", ") : C.ph2} />
          ${f.cat === "Mode" && sp.tmode && html`<div class="row" style="gap:6px;flex-wrap:wrap;margin-top:8px">${modeSizes(sp.genre, sp.tmode).map(z => { const cur = split(f.sizes), on = cur.includes(z); return html`<button type="button" key=${z} class=${"opt" + (on ? " on" : "")} style="padding:6px 11px;font-size:13px" onClick=${() => setF(Object.assign({}, f, { sizes: (on ? cur.filter(x => x !== z) : cur.concat([z])).join(", ") }))}>${z}</button>`; })}</div>`}<//>`}
        <span class="tiny" style="color:var(--j-muted)">Séparez les valeurs par des virgules. L'acheteur choisit et son choix part dans le message WhatsApp.</span>
      </div>`}
      ${C.one ? html`<${Field} label="Disponibilité"><div class="seg"><button type="button" class=${f.stock !== "0" ? "on" : ""} onClick=${() => setF(Object.assign({}, f, { stock: "" }))}>Disponible</button><button type="button" class=${f.stock === "0" ? "on" : ""} onClick=${() => setF(Object.assign({}, f, { stock: "0" }))}>${C.out || (loc ? "Déjà loué" : "Vendu")}</button></div><//>`
        : html`<${Field} label="Quantité en stock" hint="Facultatif. À 0, l'annonce affiche « Rupture de stock ». Laissez vide si vous ne suivez pas le stock."><input id="pp-stock" class="input" inputmode="numeric" value=${f.stock} onInput=${set("stock")} placeholder="Ex. 10" /><//>`}
      <${Field} label="Description"><textarea id="pp-desc" class="input" value=${f.description} onInput=${set("description")} placeholder="Tous les détails utiles à l'acheteur…"></textarea><//>
      ${err && html`<span class="err-msg">${err}</span>`}
      <${Busy} on=${busy} cls="btn btn-j btn-block" onClick=${submit}>${edit ? "Enregistrer" : "Mettre en ligne"}<//>
    </div></div>`;
}
