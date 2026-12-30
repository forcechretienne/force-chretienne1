/* ===== Version ordinateur (écrans de 1024 px et plus) =====
   Ces composants ne s'affichent que sur ordinateur (isDesk()). Sur téléphone et tablette, rien ne change. */
const DESK_TABS = [["home", "Accueil", "home"], ["network", "Réseau", "users"], ["joyau", "Joyau", ""], ["messages", "Messages", "chat"], ["opps", "Opportunités", "brief"]];
const JOIN_WHAT = { home: "Le fil d'actualité", network: "Le réseau", messages: "La messagerie", opps: "L'espace Opportunités" };
function deskGo(k) { if (k !== "joyau" && !isMember()) { openSheet("join", { what: JOIN_WHAT[k] }); return; } go(k); }

/* Barre du haut Force Chrétienne */
function DeskBar() {
  const u = useUnread();
  const [qq, setQ] = useState("");
  const search = e => { e.preventDefault(); if (!isMember()) { openSheet("join", { what: "Le réseau" }); return; } UI.net = "all"; UI.netq = qq; setQ(""); go("network"); };
  return html`<header class="dk-bar"><div class="dk-in">
    <button class="dk-brand" onClick=${() => deskGo("home")} aria-label="Accueil Force Chrétienne"><${Shield} s=${40} /><span class="brand-name">FORCE CHRÉTIENNE<small>RAYONNER ENSEMBLE</small></span></button>
    <form class="search dk-search" onSubmit=${search}><${Icon} n="search" s=${18} c="#63666F" /><input id="dk-q" class="input" value=${qq} onInput=${e => setQ(e.target.value)} placeholder="Rechercher un membre, un métier, une église…" /></form>
    <nav class="dk-nav" aria-label="Navigation principale">
      ${DESK_TABS.map(([k, label, ic]) => html`<button key=${k} class=${(k === "joyau" ? "dk-joyau " : "") + (UI.tab === k ? "on" : "")} aria-current=${UI.tab === k ? "page" : null} onClick=${() => deskGo(k)}>
        ${k === "joyau" ? html`<span class="jt"><${Bag} s=${22} /></span>` : html`<${Icon} n=${ic} s=${22} w=${UI.tab === k ? 2.3 : 1.9} />`}<span>${label}</span>${k === "messages" && u.msgs ? html`<span class="dot">${u.msgs}</span>` : ""}</button>`)}
      ${isMember() && html`<button onClick=${() => push("notifs")}><${Icon} n="bell" s=${22} /><span>Notifications</span>${u.notifs ? html`<span class="dot">${u.notifs}</span>` : ""}</button>`}
    </nav>
    ${S.me ? html`<button class="dk-me" onClick=${() => isMember() ? push("profile", { id: uid() }) : openShop()} aria-label="Mon compte"><${Avatar} p=${S.me} size=${38} /><span>Moi</span></button>`
      : html`<span class="row" style="gap:8px"><button class="btn btn-line btn-sm" onClick=${() => { S.guest = false; UI.start = "login"; rerender(); }}>Se connecter</button><button class="btn btn-gold btn-sm" onClick=${() => { S.guest = false; UI.start = "signup"; rerender(); }}>Rejoindre</button></span>`}
  </div></header>`;
}

/* Colonne de gauche : ma carte et mes raccourcis */
function DeskMe() {
  const me = S.me;
  const st = useData("dk-stats", async () => {
    const [c, p] = await Promise.all([
      sb.from("connections").select("id", { count: "exact", head: true }).eq("status", "accepted").or("requester.eq." + uid() + ",addressee.eq." + uid()),
      sb.from("posts").select("id", { count: "exact", head: true }).eq("author", uid())
    ]);
    return { conns: c.count || 0, posts: p.count || 0 };
  }).data || { conns: 0, posts: 0 };
  const links = [["user", "Mon profil", () => push("profile", { id: uid() })], ["store", "Ma boutique Joyau", openShop], ["bell", "Notifications", () => push("notifs")], ["brief", "Mes opportunités", () => { UI.opp = "jobs"; go("opps"); }]];
  if (isAdmin()) links.push(["shield", "Espace administrateur", () => push("admin")]);
  return html`<div class="col" style="gap:14px">
    <div class="dk-card dk-mecard">
      <${Cover} p=${me} h=${72} />
      <button class="col" style="align-items:center;gap:6px;border:0;background:none;padding:0 16px 16px;margin-top:-38px;position:relative;width:100%" onClick=${() => push("profile", { id: uid() })}>
        <span style="border:4px solid #fff;border-radius:999px;display:inline-flex"><${Avatar} p=${me} size=${76} /></span>
        <b style="font-size:16.5px;text-align:center">${fullName(me)}<${Verified} s=${15} /></b>
        <span class="small muted center" style="line-height:1.4">${jobLine(me)}</span>
        <span class="tiny muted center">${me.eglise}${me.ville ? " · " + me.ville : ""}</span>
      </button>
      <div class="row" style="border-top:1px solid var(--line);gap:0">
        <button class="dk-num" onClick=${() => { UI.net = "mine"; go("network"); }}><b>${st.conns}</b><span>relations</span></button>
        <button class="dk-num" style="border-left:1px solid var(--line)" onClick=${() => push("profile", { id: uid() })}><b>${st.posts}</b><span>publications</span></button>
      </div>
    </div>
    <div class="dk-card" style="padding:6px 8px">${links.map(([ic, l, fn]) => html`<button key=${l} class="dk-link" onClick=${fn}><span class="ic"><${Icon} n=${ic} s=${18} c="#8E6A1C" /></span>${l}</button>`)}</div>
    <p class="tiny muted" style="padding:0 6px;line-height:1.6">Force Chrétienne · Le réseau des professionnels chrétiens<br />© ${new Date().getFullYear()} · Réalisé par ZEMA Technologies</p>
  </div>`;
}

/* Colonne de droite : suggestions, offres et Joyau */
function DeskRail({ hide }) {
  const conns = useData("conns", fetchConns);
  const mem = useData("members", fetchMembers);
  const jobs = useData("dk-jobs", () => q(sb.from("jobs").select("*").eq("status", "online").order("created_at", { ascending: false }).limit(3)));
  const prods = useData("joyau-strip", () => q(sb.from("products").select("id,name,price,photo_url,kind,price_mode,cat").eq("status", "online").order("created_at", { ascending: false }).limit(8)));
  const evs = useData("ev-rail", () => q(sb.from("events").select("id,title,kind,starts_at,ends_at,mode,place,city").gte("starts_at", new Date(Date.now() - 6 * 3600e3).toISOString()).order("starts_at").limit(3)));
  const sugg = (mem.data || []).filter(m => m.id !== uid() && connState(conns.data, m.id).st === "none").slice(0, 4);
  return html`<div class="col" style="gap:14px">
    ${hide !== "people" && sugg.length > 0 && html`<div class="dk-card"><div class="dk-h"><h3>Membres à découvrir</h3><button class="link" onClick=${() => { UI.net = "all"; go("network"); }}>Voir tout</button></div>
      ${sugg.map(m => html`<div key=${m.id} class="row" style="padding:9px 0;align-items:flex-start">
        <button style="border:0;background:none;padding:0" onClick=${() => push("profile", { id: m.id })}><${Avatar} p=${m} size=${44} /></button>
        <span class="grow col" style="gap:6px;min-width:0"><button style="border:0;background:none;padding:0;text-align:left" onClick=${() => push("profile", { id: m.id })}><b class="small">${fullName(m)}</b><${Verified} s=${13} /><br /><span class="tiny muted">${jobLine(m)}</span></button>
          <button class="btn btn-line btn-sm" style="height:32px;align-self:flex-start;font-size:13px" onClick=${() => connect(m.id)}><${Icon} n="plus" s=${15} w=${2.4} />Se connecter</button></span></div>`)}</div>`}
    ${hide !== "events" && (evs.data || []).length > 0 && html`<div class="dk-card"><div class="dk-h"><h3>Prochains événements</h3><button class="link" onClick=${() => { UI.opp = "events"; go("opps"); }}>Agenda</button></div>
      ${evs.data.map(x => html`<button key=${x.id} class="row" style="gap:10px;padding:8px 0;border:0;background:none;width:100%;text-align:left" onClick=${() => push("event", { id: x.id })}><${EvDate} d=${x.starts_at} /><span class="grow col" style="gap:2px;min-width:0"><b class="small" style="line-height:1.3">${x.title}</b><span class="tiny muted">${hm(x.starts_at)} · ${evPlace(x) || x.kind}</span></span></button>`)}</div>`}
    ${hide !== "jobs" && (jobs.data || []).length > 0 && html`<div class="dk-card"><div class="dk-h"><h3>Offres d'emploi</h3><button class="link" onClick=${() => { UI.opp = "jobs"; go("opps"); }}>Toutes</button></div>
      ${jobs.data.map(j => html`<button key=${j.id} class="dk-job" onClick=${() => openSheet("job", { j })}><span class="logo-sq" style="width:40px;height:40px;background:var(--ink);font-size:14px">${initials(j.company)}</span><span class="grow" style="min-width:0"><b class="small">${j.title}</b><br /><span class="tiny muted">${j.company} · ${j.place}</span><br /><span class="pill pill-gold" style="margin-top:4px;height:20px;font-size:11px">${j.contract}</span></span></button>`)}</div>`}
    ${(prods.data || []).length > 0 && html`<div class="dk-card j-scope"><div class="dk-h"><${JoyauLogo} slogan=${false} /><button class="link" onClick=${() => go("joyau")}>La boutique</button></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">${prods.data.slice(0, 4).map(p => html`<button key=${p.id} class="pcard" style="padding:5px;gap:4px" onClick=${() => push("product", { id: p.id })}><span class="ph" style="height:96px">${p.photo_url ? html`<img class="photo" src=${p.photo_url} alt=${p.name} loading="lazy" />` : html`<${ServiceVisual} p=${p} />`}</span><span class="nm" style="font-size:12.5px;min-height:0;-webkit-line-clamp:1">${p.name}</span><span class="pr" style="font-size:14px">${priceLabel(p)}</span></button>`)}</div></div>`}
  </div>`;
}

/* Page Force Chrétienne sur ordinateur : 3 colonnes */
function DeskPage({ tab }) {
  if (tab === "messages") return html`<div class="dk-wrap"><${DeskMessages} /></div>`;
  const center = tab === "home" ? html`<${HomeTab} />` : tab === "network" ? html`<${NetworkTab} />` : html`<${OppsTab} />`;
  return html`<div class="dk-wrap dk-3">
    <aside class="dk-side"><${DeskMe} /></aside>
    <section class=${"dk-center" + (tab === "home" ? " dk-feed" : " dk-card")}>${tab !== "home" && html`<h1 class="dk-title">${tab === "network" ? "Mon réseau" : "Opportunités"}</h1>`}${center}</section>
    <aside class="dk-side"><${DeskRail} hide=${tab === "network" ? "people" : tab === "opps" ? "jobs" : ""} /></aside>
  </div>`;
}

/* Messagerie : liste à gauche, conversation à droite */
function DeskMessages() {
  return html`<div class="dk-card dk-msgs">
    <div class="dk-msgs-list"><h1 class="dk-title">Messagerie</h1><${MessagesTab} /></div>
    <div class="dk-msgs-chat">${UI.dkChat ? html`<${Chat} key=${UI.dkChat} id=${UI.dkChat} inline />` : html`<div class="empty" style="height:100%;justify-content:center"><span style="width:84px;height:84px;border-radius:26px;background:var(--gold-soft);display:flex;align-items:center;justify-content:center"><${Icon} n="chat" s=${40} c="#8E6A1C" /></span><b style="color:var(--ink);font-size:18px">Vos conversations</b><span class="small">Choisissez une conversation à gauche, ou écrivez à un membre.</span><button class="btn btn-ink btn-sm" onClick=${() => openSheet("newMsg")}>Nouveau message</button></div>`}</div>
  </div>`;
}

/* Joyau : flèches des bannières et pied de page */
function JoyauFooter() {
  return html`<footer class="j-foot"><div class="j-foot-in">
    <div class="col" style="gap:12px;max-width:320px"><button class="j-home" aria-label="Accueil Joyau" onClick=${joyauHome}><span class="j-logo"><span class="sq"><${Bag} s=${28} /></span><span><b style="color:#fff">joyau</b><small style="color:var(--j-yellow)">ICI, ON VEND TOUT</small></span></span></button><span class="small" style="color:#C7D4F0;line-height:1.6">${JOYAU_MODE ? "Achetez auprès de vendeurs de confiance et commandez directement sur WhatsApp." : "La boutique de Force Chrétienne : achetez auprès de vendeurs de confiance et commandez directement sur WhatsApp."}</span></div>
    <div class="col" style="gap:9px"><b>Acheter</b>${["Immobilier", "Gastronomie", "Mode", "Services"].map(c => html`<button key=${c} class="j-foot-l" onClick=${() => { UI.jcat = c; rerender(); try { window.scrollTo(0, 0); } catch (e) {} }}>${c === "Services" ? "Prestations de services" : c}</button>`)}</div>
    <div class="col" style="gap:9px"><b>Vendre</b><button class="j-foot-l" onClick=${openShop}>Ouvrir ma boutique</button><button class="j-foot-l" onClick=${openShop}>Espace vendeur</button><span class="small" style="color:#C7D4F0">Gratuit et sans commission</span></div>
    ${JOYAU_MODE ? html`<div class="col" style="gap:9px"><b>Mon espace</b><button class="j-foot-l" onClick=${() => push("favs")}>Mes favoris</button><button class="j-foot-l" onClick=${installJoyau}>Installer l'application</button></div>`
      : html`<div class="col" style="gap:9px"><b>Force Chrétienne</b><button class="j-foot-l" onClick=${() => deskGo("home")}>Le réseau des professionnels chrétiens</button><button class="j-foot-l" onClick=${() => push("favs")}>Mes favoris</button></div>`}
  </div><div class="j-foot-b">© ${new Date().getFullYear()} Joyau${JOYAU_MODE ? "" : " · Force Chrétienne"} · Paiement et livraison à convenir directement avec le vendeur.</div></footer>`;
}
