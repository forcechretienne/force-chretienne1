/* ===== Profil, installation, administration, navigation ===== */
function MyProfile() {
  const me = S.me;
  const stats = useData("my-stats", async () => {
    const [c, p, pr] = await Promise.all([
      sb.from("connections").select("id", { count: "exact", head: true }).eq("status", "accepted").or("requester.eq." + uid() + ",addressee.eq." + uid()),
      sb.from("posts").select("id", { count: "exact", head: true }).eq("author", uid()),
      sb.from("products").select("id", { count: "exact", head: true }).eq("owner", uid())
    ]);
    return { conns: c.count || 0, posts: p.count || 0, prods: pr.count || 0 };
  });
  const posts = useData("posts-of:" + uid(), () => q(sb.from("posts").select(POST_SEL).eq("author", uid()).order("created_at", { ascending: false }).limit(20)));
  const st = stats.data || { conns: 0, posts: 0, prods: 0 };
  const [busy, setBusy] = useState(false);
  const changePhoto = async e => {
    const f = e.target.files[0]; if (!f) return;
    setBusy(true);
    try { const b = await compress(f, 500); const url = publicUrl("avatars", await uploadFile("avatars", b, "photo")); await q(sb.from("profiles").update({ photo_url: url }).eq("id", uid())); await loadMe(); refresh(); toast("Photo de profil mise à jour."); }
    catch (x) { fail(x); }
    setBusy(false);
  };
  const age = me.naissance ? Math.floor((Date.now() - new Date(me.naissance).getTime()) / 31557600000) : null;
  return html`<div class="overlay">
    <${OvHead} title="Mon profil" />
    <${Cover} p=${me} edit />
    <div style="padding:0 16px;margin-top:-50px;position:relative" class="col">
      <label for="me-photo" style="position:relative;align-self:flex-start;cursor:pointer;border:4px solid #fff;border-radius:999px" aria-label="Changer ma photo">
        <${Avatar} p=${me} size=${96} />
        <span style="position:absolute;right:-2px;bottom:-2px;width:34px;height:34px;border-radius:999px;background:var(--ink);border:3px solid #fff;display:flex;align-items:center;justify-content:center">${busy ? html`<span class="spin sm" style="border-color:#fff;border-top-color:transparent"></span>` : html`<${Icon} n="camera" s=${16} c="#fff" />`}</span>
        <input id="me-photo" type="file" accept="image/*" class="sr" onChange=${changePhoto} />
      </label>
      <h2 style="font-size:24px">${fullName(me)}<${Verified} s=${18} />${isAdmin() && html` <span class="pill pill-gold" style="vertical-align:4px">Admin</span>`}</h2>
      <p class="muted">${me.profession}${me.secteur ? " · " + me.secteur : ""}</p>
      ${me.bio && html`<p style="line-height:1.55;font-size:14.5px">${me.bio}</p>`}
      <div class="col small" style="gap:7px;margin-top:2px">
        ${me.entreprise && html`<span class="row" style="gap:8px"><${Icon} n="brief" s=${17} c="#8E6A1C" />${me.entreprise}</span>`}
        <span class="row" style="gap:8px"><${Icon} n="church" s=${17} c="#8E6A1C" />${me.eglise}, ${me.assemblee}</span>
        ${me.ville && html`<span class="row" style="gap:8px"><${Icon} n="pin" s=${17} c="#8E6A1C" />${me.ville}</span>`}
        ${(me.whatsapp || me.tel) && html`<span class="row" style="gap:8px"><${Icon} n="phone" s=${17} c="#8E6A1C" />${me.whatsapp || me.tel}</span>`}
        <span class="row" style="gap:8px"><${Icon} n="mail" s=${17} c="#8E6A1C" />${S.session.user.email}</span>
      </div>
      <div class="row" style="gap:8px;margin-top:10px"><div class="stat"><b>${st.conns}</b><span>relations</span></div><div class="stat"><b>${st.posts}</b><span>publications</span></div><div class="stat"><b>${st.prods}</b><span>annonces Joyau</span></div></div>
      <button class="btn btn-ink btn-block" style="margin-top:6px" onClick=${() => push("editProfile")}><${Icon} n="edit" s=${18} />Modifier mon profil</button>
    </div>
    <div class="ov-body" style="padding-top:12px">
      <button class="menu-row" onClick=${openShop}><span class="ic" style="background:#FFC93C"><${Bag} s=${24} /></span><span class="grow">Ma boutique Joyau<br /><span class="tiny muted" style="font-weight:500">Vendre aux acheteurs de Joyau</span></span><${Icon} n="arrow" s=${18} c="#63666F" /></button>
      <button class="menu-row" onClick=${() => push("favs")}><span class="ic"><${Icon} n="heart" s=${19} /></span><span class="grow">Mes favoris Joyau</span><${Icon} n="arrow" s=${18} c="#63666F" /></button>
      <button class="menu-row" onClick=${() => push("pushSettings")}><span class="ic"><${Icon} n="bell" s=${19} /></span><span class="grow">Notifications sur ce téléphone</span><${Icon} n="arrow" s=${18} c="#63666F" /></button>
      <button class="menu-row" onClick=${() => push("install")}><span class="ic"><${Icon} n="download" s=${19} /></span><span class="grow">Installer l'application</span><${Icon} n="arrow" s=${18} c="#63666F" /></button>
      ${isAdmin() && html`<button class="menu-row" onClick=${() => push("admin")}><span class="ic" style="background:var(--gold-soft)"><${Icon} n="shield" s=${19} c="#8E6A1C" /></span><span class="grow">Espace administrateur<br /><span class="tiny muted" style="font-weight:500">Adhésions, offres d'emploi, annonces</span></span><${Icon} n="arrow" s=${18} c="#63666F" /></button>`}
      <button class="menu-row" onClick=${() => push("password")}><span class="ic"><${Icon} n="lock" s=${19} /></span><span class="grow">Changer mon mot de passe</span><${Icon} n="arrow" s=${18} c="#63666F" /></button>
      <button class="menu-row" onClick=${signOut}><span class="ic"><${Icon} n="logout" s=${19} /></span><span class="grow">Se déconnecter</span></button>
      <button class="menu-row" style="color:#B91C1C" onClick=${() => openSheet("confirm", { title: "Supprimer votre compte ?", text: "Votre profil, vos publications, vos messages et votre boutique Joyau seront effacés. Cette action est définitive.", ok: "Supprimer mon compte", fn: async () => { await q(sb.rpc("delete_my_account")); await signOut(); toast("Votre compte a été supprimé."); } })}><span class="ic" style="background:var(--danger-soft)"><${Icon} n="trash" s=${19} c="#B91C1C" /></span><span class="grow">Supprimer mon compte</span></button>
      ${(posts.data || []).length > 0 && html`<div class="section-title"><h2>Mes publications</h2></div>${posts.data.map(p => html`<${PostCard} key=${p.id} p=${p} />`)}`}
    </div>
  </div>`;
}

function EditProfile() {
  const me = S.me;
  const [f, setF] = useState({ nom: me.nom, prenoms: me.prenoms, profession: me.profession, secteur: me.secteur || "", entreprise: me.entreprise || "", bio: me.bio || "", eglise: me.eglise, assemblee: me.assemblee, ville: me.ville || "", tel: me.tel || "", whatsapp: me.whatsapp || "" });
  const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const set = k => e => setF(Object.assign({}, f, { [k]: e.target.value }));
  const saveP = async () => {
    if (!f.nom.trim() || !f.prenoms.trim() || !f.profession.trim() || !f.secteur.trim() || !f.eglise.trim() || !f.assemblee.trim() || !f.tel.trim()) { setErr("Nom, prénoms, profession, domaine d'activité, église, assemblée et téléphone sont obligatoires."); return; }
    if (f.tel.replace(/\D/g, "").length < 8) { setErr("Numéro de téléphone incomplet."); return; }
    setBusy(true);
    try { const row = {}; for (const k in f) row[k] = f[k].trim(); row.nom = row.nom.toUpperCase(); await q(sb.from("profiles").update(row).eq("id", uid())); await loadMe(); back(); refresh(); toast("Profil enregistré."); }
    catch (e) { fail(e); }
    setBusy(false);
  };
  return html`<div class="overlay"><${OvHead} title="Modifier mon profil" />
    <div class="ov-body col" style="gap:14px">
      <div class="row" style="gap:10px;align-items:flex-start"><div class="grow"><${Field} label="Nom" req><input id="ep-nom" class="input" value=${f.nom} onInput=${set("nom")} /><//></div><div class="grow"><${Field} label="Prénoms" req><input id="ep-prenoms" class="input" value=${f.prenoms} onInput=${set("prenoms")} /><//></div></div>
      <${Field} label="Profession" req><input id="ep-prof" class="input" value=${f.profession} onInput=${set("profession")} placeholder="Ex. Entrepreneur, Comptable, Médecin" /><//>
      <${Field} label="Domaine d'activité" req hint="Précisez votre domaine : un entrepreneur dans quoi ? Choisissez dans la liste ou écrivez-le."><${SecteurInput} id="ep-secteur" value=${f.secteur} onInput=${set("secteur")} /><//>
      <${Field} label="Entreprise / Administration"><input id="ep-ent" class="input" value=${f.entreprise} onInput=${set("entreprise")} /><//>
      <${Field} label="Présentation"><textarea id="ep-bio" class="input" value=${f.bio} onInput=${set("bio")} placeholder="Quelques mots sur vous et votre métier"></textarea><//>
      <${Field} label="Église" req><input id="ep-eglise" class="input" value=${f.eglise} onInput=${set("eglise")} /><//>
      <${Field} label="Assemblée" req><input id="ep-ass" class="input" value=${f.assemblee} onInput=${set("assemblee")} /><//>
      <${Field} label="Ville"><input id="ep-ville" class="input" value=${f.ville} onInput=${set("ville")} /><//>
      <${Field} label="Téléphone" req><input id="ep-tel" class="input" inputmode="tel" value=${f.tel} onInput=${set("tel")} /><//>
      <${Field} label="WhatsApp" hint="Visible par vos relations uniquement."><input id="ep-wa" class="input" inputmode="tel" value=${f.whatsapp} onInput=${set("whatsapp")} /><//>
      ${err && html`<span class="err-msg">${err}</span>`}
      <${Busy} on=${busy} onClick=${saveP}>Enregistrer<//>
    </div></div>`;
}
function ChangePassword() {
  const [pw, setPw] = useState(""); const [pw2, setPw2] = useState(""); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const submit = async () => {
    if (pw.length < 8) { setErr("8 caractères minimum."); return; }
    if (pw !== pw2) { setErr("Les deux mots de passe ne correspondent pas."); return; }
    setBusy(true);
    try { await q(sb.auth.updateUser({ password: pw })); back(); toast("Mot de passe modifié."); } catch (e) { setErr(errText(e)); }
    setBusy(false);
  };
  return html`<div class="overlay"><${OvHead} title="Changer mon mot de passe" /><div class="ov-body col" style="gap:14px">
    <${Field} label="Nouveau mot de passe" hint="8 caractères minimum"><input id="cp-1" class="input" type="password" autocomplete="new-password" value=${pw} onInput=${e => setPw(e.target.value)} /><//>
    <${Field} label="Confirmer"><input id="cp-2" class="input" type="password" autocomplete="new-password" value=${pw2} onInput=${e => setPw2(e.target.value)} /><//>
    ${err && html`<span class="err-msg">${err}</span>`}
    <${Busy} on=${busy} onClick=${submit}>Enregistrer<//>
  </div></div>`;
}

function PushSettings() {
  const [st, setSt] = useState("…"); const [busy, setBusy] = useState(false);
  const reload = () => pushState().then(setSt);
  useEffect(() => { reload(); }, []);
  const off = async () => { setBusy(true); try { await disablePush(); toast("Notifications désactivées sur ce téléphone."); } catch (e) { fail(e); } setBusy(false); reload(); };
  const test = async () => { try { const reg = await navigator.serviceWorker.ready; await reg.showNotification("Force Chrétienne", { body: "Les notifications fonctionnent sur ce téléphone.", icon: "/icon-192.png" }); } catch (e) { toast("Impossible d'afficher la notification de test."); } };
  return html`<div class="overlay"><${OvHead} title="Notifications" />
    <div class="ov-body col" style="gap:14px">
      <p class="muted" style="line-height:1.55">Vous êtes prévenu sur ce téléphone pour : les nouveaux messages, les invitations et nouvelles relations, les commentaires et j'aime sur vos publications, les candidatures à vos offres, la validation de vos offres et de votre adhésion${isAdmin() ? ", et (administrateur) les adhésions et offres à valider" : ""}.</p>
      ${st === "on" ? html`<div class="feature" style="background:var(--ok-soft)"><span class="ic"><${Icon} n="check" c="#15803D" /></span><span><b style="color:#15803D">Activées sur ce téléphone</b><br /><span class="small muted">Chaque appareil s'active séparément.</span></span></div>
        <button class="btn btn-line btn-block" onClick=${test}>Envoyer une notification de test</button>
        <${Busy} on=${busy} cls="btn btn-ghost btn-block" onClick=${off}>Désactiver sur ce téléphone<//>`
        : html`<${PushCard} onDone=${reload} />`}
    </div></div>`;
}

/* ---------- Installation (PWA) ---------- */
let INSTALL_EVT = null;
addEventListener("beforeinstallprompt", e => { e.preventDefault(); INSTALL_EVT = e; rerender(); });
function Install() {
  const [os, setOs] = useState(/iPhone|iPad|iPod/.test(navigator.userAgent) ? "ios" : "android");
  const step = (n, t) => html`<div class="row" style="align-items:flex-start;gap:12px"><span class="logo-sq" style="width:34px;height:34px;border-radius:11px;background:var(--gold);color:var(--ink);font-size:15px">${n}</span><span style="line-height:1.5;padding-top:6px">${t}</span></div>`;
  const host = location.host;
  return html`<div class="overlay"><${OvHead} title="Installer l'application" />
    <div class="ov-body col" style="gap:16px">
      <div class="row card" style="background:var(--soft);border:0"><span style="width:64px;height:64px;border-radius:18px;background:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 16px rgba(35,38,45,.1)"><${Shield} s=${46} /></span><span class="grow"><b style="font-family:var(--f-brand);letter-spacing:1px">FORCE CHRÉTIENNE</b><br /><span class="small muted">Gratuite · s'installe en 10 secondes, sans passer par un store</span></span></div>
      ${isStandalone() ? html`<div class="demo-note" style="background:var(--ok-soft);color:var(--ok)"><b>L'application est déjà installée</b> sur cet appareil.</div>`
        : INSTALL_EVT && html`<button class="btn btn-gold btn-block" style="height:54px" onClick=${async () => { INSTALL_EVT.prompt(); try { await INSTALL_EVT.userChoice; } catch (e) {} INSTALL_EVT = null; rerender(); }}><${Icon} n="download" s=${20} />Installer maintenant</button>`}
      <div class="seg"><button class=${os === "android" ? "on" : ""} onClick=${() => setOs("android")}>Android</button><button class=${os === "ios" ? "on" : ""} onClick=${() => setOs("ios")}>iPhone</button></div>
      ${os === "android" ? html`<div class="col" style="gap:14px">${step(1, html`Ouvrez <b>${host}</b> dans <b>Chrome</b>.`)}${step(2, html`Touchez <b>Installer</b> en bas de l'écran, ou le menu <b>⋮</b> puis <b>Installer l'application</b>.`)}${step(3, html`L'icône Force Chrétienne apparaît sur votre écran d'accueil.`)}</div>`
        : html`<div class="col" style="gap:14px">${step(1, html`Ouvrez <b>${host}</b> dans <b>Safari</b>.`)}${step(2, html`Touchez le bouton <b>Partager</b> (le carré avec une flèche vers le haut).`)}${step(3, html`Choisissez <b>Sur l'écran d'accueil</b>, puis <b>Ajouter</b>.`)}${step(4, html`Ouvrez ensuite l'application depuis son icône.`)}</div>`}
    </div></div>`;
}

/* ---------- Administration ---------- */
function Admin() {
  const [t, setT0] = useState(UI.adminTab || "members"); const setT = k => { UI.adminTab = k; setT0(k); };
  const stats = useData("admin-stats", () => q(sb.rpc("admin_stats")));
  const st = stats.data || {};
  return html`<div class="overlay wide"><${OvHead} title="Espace administrateur" />
    <div class="ov-body col" style="gap:14px">
      <div class="row" style="gap:8px"><div class="stat"><b>${st.members || 0}</b><span>membres</span></div><div class="stat"><b>${st.pending || 0}</b><span>adhésions</span></div><div class="stat"><b>${st.jobs_pending || 0}</b><span>offres à valider</span></div></div>
      <div class="row" style="gap:8px"><div class="stat"><b>${st.shops || 0}</b><span>boutiques</span></div><div class="stat"><b>${st.shops_pending || 0}</b><span>boutiques à valider</span></div><div class="stat"><b>${st.products || 0}</b><span>annonces Joyau</span></div></div>
      <div class="row" style="gap:8px"><div class="stat"><b>${st.sellers || 0}</b><span>vendeurs Joyau</span></div><div class="stat"><b>${st.reports || 0}</b><span>signalements</span></div></div>
      <div class="seg seg-wrap">${[["members", "Adhésions"], ["jobs", "Emplois"], ["shops", "Boutiques" + (st.shops_pending || st.reports ? " •" : "")], ["joyau", "Annonces"], ["feat", "Bannières"], ["all", "Comptes"]].map(([k, l]) => html`<button key=${k} class=${t === k ? "on" : ""} onClick=${() => setT(k)}>${l}</button>`)}</div>
      ${t === "members" ? html`<${AdminMembers} />` : t === "jobs" ? html`<${AdminJobs} />` : t === "shops" ? html`<${AdminShops} />` : t === "joyau" ? html`<${AdminJoyau} />` : t === "feat" ? html`<${AdminFeatured} />` : html`<${AdminAll} />`}
    </div></div>`;
}
function Candidate({ k }) {
  const [carte, setCarte] = useState(null); const [busy, setBusy] = useState("");
  const isPdf = /\.pdf$/i.test(k.carte_path || "");
  const view = async () => {
    if (carte) { setCarte(null); return; }
    if (!k.carte_path) { toast("Aucune carte envoyée."); return; }
    try { setCarte({ recto: await signedUrl("cards", k.carte_path), verso: k.carte_verso_path ? await signedUrl("cards", k.carte_verso_path) : "" }); } catch (e) { fail(e); }
  };
  const decide = async st => { setBusy(st); try { await q(sb.from("profiles").update({ status: st }).eq("id", k.id)); toast(st === "active" ? fullName(k) + " est maintenant membre." : "Adhésion refusée. Le demandeur est prévenu."); refresh(); } catch (e) { fail(e); } setBusy(""); };
  return html`<div class="card col" style="gap:10px">
    <span class="row"><${Avatar} p=${k} size=${48} /><span class="grow"><b>${fullName(k)}</b><br /><span class="small muted">${jobLine(k)}${k.ville ? " · " + k.ville : ""}</span></span><span class="tiny muted">${ago(k.created_at)}</span></span>
    <span class="small" style="line-height:1.6"><b>Église :</b> ${k.eglise}<br /><b>Assemblée :</b> ${k.assemblee}${k.naissance ? html`<br /><b>Né(e) le :</b> ${k.naissance.split("-").reverse().join("/")}` : ""}<br /><b>E-mail :</b> ${k.mail}${k.whatsapp ? html`<br /><b>WhatsApp :</b> ${k.whatsapp}` : ""}</span>
    <button class="btn btn-line btn-sm" onClick=${view}><${Icon} n=${isPdf ? "file" : "card"} s=${17} />${carte ? "Masquer" : "Voir"} la carte de membre${isPdf ? " (PDF)" : ""}</button>
    ${carte && isPdf && html`<a class="btn btn-ink btn-sm" href=${carte.recto} target="_blank" rel="noopener"><${Icon} n="file" s=${16} />Ouvrir le PDF de la carte</a><span class="tiny muted center">Le PDF doit contenir le recto et le verso.</span>`}
    ${carte && !isPdf && html`<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px">
      ${[["Recto", carte.recto], ["Verso", carte.verso]].map(([l, u]) => html`<div key=${l} class="col" style="gap:4px"><span class="tiny bold muted">${l}</span>${u ? html`<a href=${u} target="_blank" rel="noopener" title="Agrandir"><img src=${u} alt=${l + " de la carte de " + fullName(k)} style="width:100%;aspect-ratio:3/2;object-fit:cover;border-radius:12px;border:1px solid var(--line);display:block" /></a>` : html`<span class="small muted" style="aspect-ratio:3/2;border-radius:12px;background:var(--soft);display:flex;align-items:center;justify-content:center;text-align:center;padding:8px">Non fourni (ancienne inscription)</span>`}</div>`)}
    </div><span class="tiny muted center">Touchez une photo pour l'agrandir.</span>`}
    <span class="row" style="gap:8px"><${Busy} on=${busy === "active"} cls="btn btn-gold btn-sm grow" onClick=${() => decide("active")}><${Icon} n="check" s=${17} w=${2.6} />Valider<//><${Busy} on=${busy === "refused"} cls="btn btn-danger btn-sm grow" onClick=${() => decide("refused")}>Refuser<//></span>
  </div>`;
}
function AdminMembers() {
  const c = useData("admin-pending", () => q(sb.from("profiles").select("*").eq("status", "pending").order("created_at")));
  return html`<div class="col">${c.loading && !c.data && html`<${Loading} />`}${(c.data || []).map(k => html`<${Candidate} key=${k.id} k=${k} />`)}${!c.loading && !(c.data || []).length && html`<${Empty} icon="shield" title="Aucune adhésion en attente" />`}</div>`;
}
function AdminJobs() {
  const j = useData("admin-jobs", () => q(sb.from("jobs").select("*, a:profiles!jobs_author_fkey(" + PROFILE_COLS + ")").eq("status", "pending").order("created_at")));
  const decide = async (x, st) => { try { await q(sb.from("jobs").update({ status: st }).eq("id", x.id)); toast(st === "online" ? "Offre publiée." : "Offre refusée."); refresh(); } catch (e) { fail(e); } };
  return html`<div class="col">${j.loading && !j.data && html`<${Loading} />`}
    ${(j.data || []).map(x => html`<div key=${x.id} class="card col" style="gap:8px"><b>${x.title}</b><span class="small muted">${x.company} · ${x.place} · ${x.contract} · ${x.salary}</span><p class="small" style="line-height:1.5;white-space:pre-wrap">${x.description}</p><span class="tiny muted">Proposée par ${fullName(x.a)} · ${ago(x.created_at)}</span>
      <span class="row" style="gap:8px"><button class="btn btn-gold btn-sm grow" onClick=${() => decide(x, "online")}>Publier</button><button class="btn btn-danger btn-sm grow" onClick=${() => decide(x, "refused")}>Refuser</button></span></div>`)}
    ${!j.loading && !(j.data || []).length && html`<${Empty} icon="brief" title="Aucune offre à valider" />`}</div>`;
}
/* Bannières de la page d'accueil Joyau : principale et publicitaire */
function AdminBanners({ slot, label, where }) {
  const bd = useData("banners", fetchBanners);
  const list = (bd.data || []).filter(b => b.slot === slot), today = new Date().toISOString().slice(0, 10), nLive = list.filter(b => b.active && !(b.ends_at && b.ends_at < today)).length;
  const upd = async (b, row, msg) => { try { await q(sb.from("banners").update(row).eq("id", b.id)); if (msg) toast(msg); refresh(); } catch (e) { fail(e); } };
  const move = async (i, dir) => { const j = i + dir; if (j < 0 || j >= list.length) return; try { await q(sb.from("banners").update({ position: j }).eq("id", list[i].id)); await q(sb.from("banners").update({ position: i }).eq("id", list[j].id)); refresh(); } catch (e) { fail(e); } };
  return html`<div class="card col" style="gap:10px">
    <div class="row" style="justify-content:space-between"><b style="font-family:var(--f-head);font-size:17px">${label}</b><span class="pill pill-grey">${nLive} diapositive${nLive > 1 ? "s" : ""} en ligne</span></div>
    <span class="small muted" style="margin-top:-6px">${where}</span>
    ${list.map((b, i) => { const th = THEMES[b.theme] || THEMES.nuit, exp = b.ends_at && b.ends_at < today;
      return html`<div key=${b.id} class="list-row" style="align-items:flex-start">
        <span style=${"width:84px;height:56px;border-radius:12px;overflow:hidden;flex:none;display:flex;align-items:center;justify-content:center;background:" + th.bg}>${b.image_url ? html`<img src=${b.image_url} alt="" style="width:100%;height:100%;object-fit:cover;opacity:.9" />` : ""}</span>
        <span class="grow col" style="gap:4px;min-width:0"><span class="tiny bold" style="color:var(--gold-ink)">${b.tag}</span><b class="small">${i + 1}. ${b.title}</b><span class="tiny muted">${b.text}</span>
          <span class="row" style="gap:6px;flex-wrap:wrap">${!b.active && html`<span class="pill pill-grey">Masquée</span>`}${exp && html`<span class="pill pill-warn">Période terminée</span>`}${b.ends_at && !exp && html`<span class="pill pill-j">Jusqu'au ${b.ends_at.split("-").reverse().join("/")}</span>`}</span>
          <span class="row" style="gap:12px;flex-wrap:wrap;margin-top:2px"><button class="link" style="font-size:13px" onClick=${() => push("bannerForm", { slot, edit: b })}>Modifier</button><button class="link" style="font-size:13px" onClick=${() => upd(b, { active: !b.active }, b.active ? "Diapositive masquée." : "Diapositive remise en ligne.")}>${b.active ? "Masquer" : "Remettre en ligne"}</button><button class="link" style="font-size:13px;color:#B91C1C" onClick=${() => openSheet("confirm", { title: "Supprimer cette diapositive ?", text: "« " + b.title + " » sera retirée définitivement de la bannière.", ok: "Supprimer", fn: async () => { await q(sb.from("banners").delete().eq("id", b.id)); toast("Diapositive supprimée."); } })}>Supprimer</button></span></span>
        <span class="col" style="gap:4px"><button class="icon-btn" style="width:32px;height:32px" aria-label="Monter" disabled=${i === 0} onClick=${() => move(i, -1)}><span style="display:inline-flex;transform:rotate(90deg)"><${Icon} n="back" s=${16} /></span></button><button class="icon-btn" style="width:32px;height:32px" aria-label="Descendre" disabled=${i === list.length - 1} onClick=${() => move(i, 1)}><span style="display:inline-flex;transform:rotate(-90deg)"><${Icon} n="back" s=${16} /></span></button></span>
      </div>`; })}
    ${!bd.loading && !list.length && html`<span class="small muted">Aucune diapositive : la bannière est masquée sur Joyau.</span>`}
    <button class="btn btn-line btn-sm" style="align-self:flex-start" onClick=${() => push("bannerForm", { slot })}><${Icon} n="plus" s=${16} w=${2.4} />Ajouter une diapositive</button>
  </div>`;
}
function BannerForm({ slot, edit }) {
  const e0 = edit || {};
  const [f, setF] = useState({ layout: e0.layout || "full", focus: e0.focus || "center", tag: e0.tag || "", title: e0.title || "", text: e0.text || "", theme: e0.theme || "nuit", btn_label: e0.btn_label || "Voir", action_type: e0.action_type || "cat", action_value: e0.action_value || "Tout", ends_at: e0.ends_at || "" });
  const [img, setImg] = useState(null); const [prev, setPrev] = useState(e0.image_url || "");
  const [pq, setPq] = useState(""); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const prods = useData("admin-feat-products", () => q(sb.from("products").select("id,name,price,photo_url,kind,price_mode,cat,specs,stock,status,views,clicks,shops(name,city)").eq("status", "online").order("created_at", { ascending: false }).limit(500)));
  const set = k => e => setF(Object.assign({}, f, { [k]: e.target.value }));
  const chosen = f.action_type === "product" ? (prods.data || []).find(p => p.id === f.action_value) : null;
  const found = pq.trim().length >= 2 ? (prods.data || []).filter(p => [p.name, p.cat, (p.shops || {}).name].join(" ").toLowerCase().includes(pq.toLowerCase().trim())).slice(0, 6) : [];
  const save = async () => {
    if (!f.title.trim()) { setErr("Indiquez un titre."); return; }
    if (!img && !prev) { setErr("Ajoutez une image."); return; }
    if (f.action_type === "product" && !f.action_value) { setErr("Choisissez l'article vers lequel le bouton mène."); return; }
    setBusy(true);
    try {
      const image_url = img ? publicUrl("products", await uploadFile("products", img, "banniere")) : e0.image_url;
      const row = { slot, layout: f.layout, focus: f.focus, tag: f.tag.trim().toUpperCase(), title: f.title.trim(), text: f.text.trim(), theme: f.theme, btn_label: f.btn_label.trim() || "Voir", action_type: f.action_type, action_value: f.action_type === "cat" || f.action_type === "product" ? f.action_value : "", ends_at: f.ends_at || null, image_url };
      if (edit) await q(sb.from("banners").update(row).eq("id", edit.id));
      else await q(sb.from("banners").insert(Object.assign({ position: ((CACHE.banners || []).filter(b => b.slot === slot).length) }, row)));
      back(); refresh(); toast(edit ? "Diapositive modifiée." : "Diapositive ajoutée à la bannière.");
    } catch (x) { fail(x); }
    setBusy(false);
  };
  const preview = bannerSlide(Object.assign({}, f, { image_url: prev }));
  return html`<div class="overlay j-scope"><${OvHead} title=${(edit ? "Modifier" : "Nouvelle") + " diapositive · " + (slot === "hero" ? "Bannière principale" : "Bannière publicitaire")} />
    <div class="ov-body col" style="gap:14px">
      <span class="small bold">Aperçu</span>
      <${Slider} key=${JSON.stringify(f) + prev} slides=${[preview]} />
      <${Field} label="Image" req hint="Utilisez une photo horizontale (paysage), idéalement 1600 × 700 pixels, avec le sujet bien visible."><${Upload} id="bn-img" icon="photo" label="Choisir une image" sub="Photo du produit ou de la thématique" preview=${prev} max=${1800} onFile=${(b, u) => { setImg(b); setPrev(u); }} /><//>
      <${Field} label="Affichage de l'image"><div class="seg">${[["full", "Plein écran"], ["cadre", "Encadrée"]].map(([k, l]) => html`<button type="button" key=${k} class=${f.layout === k ? "on" : ""} onClick=${() => setF(Object.assign({}, f, { layout: k }))}>${l}</button>`)}</div><//>
      ${f.layout === "full" && html`<${Field} label="Partie de la photo à garder visible" hint="Sur téléphone, la bannière est plus étroite : la photo est recadrée autour de cette partie."><div class="seg">${[["left", "Gauche"], ["center", "Centre"], ["right", "Droite"]].map(([k, l]) => html`<button type="button" key=${k} class=${f.focus === k ? "on" : ""} onClick=${() => setF(Object.assign({}, f, { focus: k }))}>${l}</button>`)}</div><//>`}
      <${Field} label="Étiquette" hint="Petit mot en haut, ex. NOUVEAU, PROMO, MODE."><input id="bn-tag" class="input" value=${f.tag} onInput=${set("tag")} placeholder="NOUVEAU" /><//>
      <${Field} label="Titre" req><input id="bn-title" class="input" value=${f.title} onInput=${set("title")} placeholder="Ex. Le goût du pays, commandé en un message." /><//>
      <${Field} label="Texte"><input id="bn-text" class="input" value=${f.text} onInput=${set("text")} placeholder="Ex. Attiéké, bissap, gâteaux maison" /><//>
      <${Field} label="Couleur"><div class="row" style="gap:8px;flex-wrap:wrap">${Object.keys(THEMES).map(k => html`<button type="button" key=${k} class=${"opt" + (f.theme === k ? " on" : "")} style="display:inline-flex;gap:8px;align-items:center" onClick=${() => setF(Object.assign({}, f, { theme: k }))}><span style=${"width:18px;height:18px;border-radius:6px;border:1px solid #0001;background:" + THEMES[k].bg}></span>${THEMES[k].n}</button>`)}</div><//>
      <${Field} label="Le bouton mène vers"><select id="bn-act" class="input" value=${f.action_type} onChange=${e => setF(Object.assign({}, f, { action_type: e.target.value, action_value: e.target.value === "cat" ? "Tout" : "" }))}><option value="cat">Une catégorie de Joyau</option><option value="product">Un article précis</option><option value="shop">« Ouvrir ma boutique » (vendeurs)</option><option value="none">Pas de bouton</option></select><//>
      ${f.action_type === "cat" && html`<${Field} label="Catégorie"><select id="bn-cat" class="input" value=${f.action_value} onChange=${set("action_value")}>${CATS.map(c => html`<option key=${c} value=${c}>${c === "Tout" ? "Toutes les annonces" : c === "Services" ? "Prestations de services" : c}</option>`)}</select><//>`}
      ${f.action_type === "product" && html`<div class="col" style="gap:8px">${chosen && html`<span class="pill pill-j" style="align-self:flex-start">Article choisi : ${chosen.name}</span>`}
        <div class="search"><${Icon} n="search" s=${18} c="#63666F" /><input id="bn-prod" class="input" value=${pq} onInput=${e => setPq(e.target.value)} placeholder="Chercher l'article…" /></div>
        ${found.map(p => html`<button key=${p.id} class="list-row" style="width:100%;border-left:0;border-right:0;border-top:0;background:none;text-align:left" onClick=${() => { setF(Object.assign({}, f, { action_value: p.id })); setPq(""); }}><b class="small grow">${p.name}</b><span class="tiny muted">${priceLabel(p)}</span></button>`)}</div>`}
      ${f.action_type !== "none" && html`<${Field} label="Texte du bouton"><input id="bn-btn" class="input" value=${f.btn_label} onInput=${set("btn_label")} placeholder="Voir" /><//>`}
      <${Field} label="Afficher jusqu'au" hint="Facultatif : après cette date, la diapositive disparaît automatiquement."><input id="bn-end" class="input" type="date" value=${f.ends_at} onInput=${set("ends_at")} /><//>
      ${err && html`<span class="err-msg">${err}</span>`}
      <${Busy} on=${busy} cls="btn btn-j btn-block" onClick=${save}>${edit ? "Enregistrer" : "Ajouter à la bannière"}<//>
    </div></div>`;
}
/* Mises en avant payantes : « Le top des ventes » et « Recommandé pour vous » (5 articles chacune) */
function AdminFeatured() {
  const fd = useData("featured", fetchFeatured);
  const all = useData("admin-feat-products", () => q(sb.from("products").select("id,name,price,photo_url,kind,price_mode,cat,specs,stock,status,views,clicks,shops(name,city)").eq("status", "online").order("created_at", { ascending: false }).limit(500)));
  const [qq, setQ] = useState({ top: "", reco: "" }); const [end, setEnd] = useState({ top: "", reco: "" });
  const rows = fd.data || [], today = new Date().toISOString().slice(0, 10);
  const stat = id => (all.data || []).find(p => p.id === id) || {};
  const add = async (slot, p) => { try { const n = rows.filter(r => r.slot === slot).length; await q(sb.from("featured").insert({ slot, product_id: p.id, position: n, ends_at: end[slot] || null })); setQ(Object.assign({}, qq, { [slot]: "" })); toast("« " + p.name + " » ajouté."); refresh(); } catch (e) { fail(e); } };
  const del = async r => { try { await q(sb.from("featured").delete().eq("id", r.id)); toast("Article retiré de la bannière."); refresh(); } catch (e) { fail(e); } };
  const setDate = async (r, d) => { try { await q(sb.from("featured").update({ ends_at: d || null }).eq("id", r.id)); refresh(); } catch (e) { fail(e); } };
  const move = async (list, i, dir) => { const j = i + dir; if (j < 0 || j >= list.length) return; try { await q(sb.from("featured").update({ position: j }).eq("id", list[i].id)); await q(sb.from("featured").update({ position: i }).eq("id", list[j].id)); refresh(); } catch (e) { fail(e); } };
  const box = (slot, label, where) => {
    const list = rows.filter(r => r.slot === slot);
    const ql = qq[slot].toLowerCase().trim();
    const found = ql.length >= 2 ? (all.data || []).filter(p => !list.some(r => r.product_id === p.id) && [p.name, p.cat, p.shops && p.shops.name].join(" ").toLowerCase().includes(ql)).slice(0, 8) : [];
    return html`<div class="card col" style="gap:10px">
      <div class="row" style="justify-content:space-between"><b style="font-family:var(--f-head);font-size:17px">${label}</b><span class=${"pill " + (list.length >= 5 ? "pill-warn" : "pill-grey")}>${list.length} / 5</span></div>
      <span class="small muted" style="margin-top:-6px">${where}</span>
      ${list.map((r, i) => { const p = r.products || {}, s = stat(r.product_id), exp = r.ends_at && r.ends_at < today, off = !r.products || p.status !== "online" || p.stock === 0;
        return html`<div key=${r.id} class="list-row" style="align-items:flex-start">
          <span style="width:52px;height:52px;border-radius:12px;background:var(--j-soft);overflow:hidden;flex:none;display:flex">${p.photo_url ? html`<img src=${p.photo_url} alt="" style="width:100%;height:100%;object-fit:cover" />` : p.kind === "service" ? html`<${ServiceVisual} p=${p} />` : ""}</span>
          <span class="grow col" style="gap:4px;min-width:0"><b class="small">${i + 1}. ${p.name || "Article supprimé"}</b><span class="tiny muted">${p.name ? priceLabel(p) + " · " + ((p.shops || {}).name || "") : ""}${s.views !== undefined ? " · " + s.views + " vues · " + s.clicks + " clics WhatsApp" : ""}</span>
            ${(exp || off) && html`<span class="pill pill-warn" style="align-self:flex-start">${exp ? "Période terminée : n'apparaît plus" : "Article indisponible : n'apparaît pas"}</span>`}
            <label class="row tiny muted" style="gap:6px">Jusqu'au <input type="date" class="input" style="height:34px;width:auto;font-size:13px;padding:0 8px" value=${r.ends_at || ""} onChange=${e => setDate(r, e.target.value)} /></label></span>
          <span class="col" style="gap:4px"><button class="icon-btn" style="width:32px;height:32px" aria-label="Monter" disabled=${i === 0} onClick=${() => move(list, i, -1)}><span style="display:inline-flex;transform:rotate(90deg)"><${Icon} n="back" s=${16} /></span></button><button class="icon-btn" style="width:32px;height:32px" aria-label="Descendre" disabled=${i === list.length - 1} onClick=${() => move(list, i, 1)}><span style="display:inline-flex;transform:rotate(-90deg)"><${Icon} n="back" s=${16} /></span></button></span>
          <button class="btn btn-danger btn-sm" onClick=${() => del(r)}>Retirer</button>
        </div>`; })}
      ${!list.length && html`<span class="small muted">Aucun article choisi : la bannière affiche les annonces les plus récentes de Joyau.</span>`}
      ${list.length < 5 && html`<div class="col" style="gap:8px;margin-top:4px">
        <div class="row" style="gap:8px;flex-wrap:wrap"><div class="search grow" style="min-width:200px"><${Icon} n="search" s=${18} c="#63666F" /><input id=${"ft-q-" + slot} class="input" value=${qq[slot]} onInput=${e => setQ(Object.assign({}, qq, { [slot]: e.target.value }))} placeholder="Chercher un article à ajouter…" /></div>
          <label class="row small muted" style="gap:6px">Jusqu'au <input id=${"ft-end-" + slot} type="date" class="input" style="height:44px;width:auto" value=${end[slot]} onChange=${e => setEnd(Object.assign({}, end, { [slot]: e.target.value }))} /></label></div>
        ${found.map(p => html`<button key=${p.id} class="list-row" style="width:100%;border-left:0;border-right:0;border-top:0;background:none;text-align:left" onClick=${() => add(slot, p)}>
          <span style="width:40px;height:40px;border-radius:10px;background:var(--j-soft);overflow:hidden;flex:none;display:flex">${p.photo_url ? html`<img src=${p.photo_url} alt="" style="width:100%;height:100%;object-fit:cover" />` : ""}</span>
          <span class="grow" style="min-width:0"><b class="small">${p.name}</b><br /><span class="tiny muted">${priceLabel(p)} · ${(p.shops || {}).name || ""}</span></span><span class="pill pill-j">+ Ajouter</span></button>`)}
        ${ql.length >= 2 && !found.length && html`<span class="small muted">Aucun article trouvé.</span>`}
      </div>`}
    </div>`;
  };
  return html`<div class="col" style="gap:14px">
    <p class="small muted">Toutes les bannières de la page d'accueil de Joyau, dans l'ordre où elles apparaissent.</p>
    <${AdminBanners} slot="hero" label="Bannière principale" where="Tout en haut de la page d'accueil." />
    <p class="small muted" style="margin-top:6px">Pour « Le top des ventes » et « Recommandé pour vous », choisissez les articles mis en avant (5 au maximum par bannière). Indiquez la date de fin de la période payée : l'article sort automatiquement de la bannière après cette date. Tant qu'aucun article n'est choisi, la bannière montre les annonces les plus récentes.</p>
    ${box("top", "Le top des ventes", "Grande bannière après « Explorer les univers ».")}
    <${AdminBanners} slot="promo" label="Bannière publicitaire" where="Après « Dernières annonces » (« Le goût du pays… »)." />
    ${box("reco", "Recommandé pour vous", "Bannière juste avant « Acheter en 3 gestes ».")}
  </div>`;
}
function AdminJoyau() {
  const p = useData("admin-products", () => q(sb.from("products").select("*, shops(name)").order("created_at", { ascending: false }).limit(300)));
  const toggle = async x => { try { await q(sb.from("products").update({ status: x.status === "hidden_admin" ? "online" : "hidden_admin" }).eq("id", x.id)); refresh(); } catch (e) { fail(e); } };
  return html`<div class="col"><p class="small muted">Masquez une annonce qui ne respecte pas la charte. Le vendeur ne pourra pas la remettre en ligne lui-même.</p>
    ${(p.data || []).map(x => html`<div key=${x.id} class="list-row"><span style="width:46px;height:46px;border-radius:12px;background:var(--j-soft);overflow:hidden;flex:none;display:flex">${x.photo_url ? html`<img src=${x.photo_url} alt="" style="width:100%;height:100%;object-fit:cover" loading="lazy" />` : html`<${ServiceVisual} p=${x} />`}</span><span class="grow" style="min-width:0"><b class="small" style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${x.name}</b><span class="tiny muted">${x.shops ? x.shops.name : ""} · ${fmt(x.price)}${x.status !== "online" ? " · masquée" : ""}</span></span>
      <button class=${"btn btn-sm " + (x.status === "hidden_admin" ? "btn-ghost" : "btn-line")} onClick=${() => toggle(x)}>${x.status === "hidden_admin" ? "Rétablir" : "Masquer"}</button></div>`)}
    ${!p.loading && !(p.data || []).length && html`<${Empty} icon="store" title="Aucune annonce pour l'instant" />`}</div>`;
}
function AdminShops() {
  const sh = useData("admin-shops", () => q(sb.from("shops").select("*, profiles(nom,prenoms,mail,tel,account_type,status)").order("created_at", { ascending: false }).limit(500)));
  const rp = useData("admin-reports", () => q(sb.from("reports").select("*, products(name), shops(name)").eq("status", "open").order("created_at", { ascending: false }).limit(200)));
  const [busy, setBusy] = useState("");
  const setStatus = async (x, st) => { setBusy(x.id + st); try { await q(sb.from("shops").update({ status: st }).eq("id", x.id)); toast(st === "active" ? "Boutique « " + x.name + " » validée. Le vendeur est prévenu." : "Boutique suspendue. Le vendeur est prévenu."); refresh(); } catch (e) { fail(e); } setBusy(""); };
  const done = async r => { try { await q(sb.from("reports").update({ status: "done" }).eq("id", r.id)); toast("Signalement traité."); refresh(); } catch (e) { fail(e); } };
  const all = sh.data || [], pend = all.filter(x => x.status === "pending"), others = all.filter(x => x.status !== "pending"), reps = rp.data || [];
  const who = x => { const p = x.profiles || {}; return html`<span class="tiny muted" style="line-height:1.5">${p.nom ? fullName(p) + " · " : ""}${p.account_type === "seller" ? "Vendeur Joyau" : "Membre Force Chrétienne"}${x.verified ? " (vérifié)" : ""}<br />WhatsApp ${x.whatsapp}${p.mail ? " · " + p.mail : ""}</span>`; };
  const head = x => html`<span class="row"><span class="logo-sq" style="width:44px;height:44px;background:#1D4ED8">${initials(x.name)}</span><span class="grow" style="min-width:0"><b>${x.name}</b> <span class="pill pill-j">${x.kind === "services" ? "Prestataire" + (x.metier ? " · " + x.metier : "") : x.kind === "immobilier" ? "Immobilier" : "Boutique"}</span><br /><span class="small muted">${x.kind === "services" ? (x.zone || x.city || "") : (x.city || "")} · ${ago(x.created_at)}</span></span></span>`;
  return html`<div class="col" style="gap:10px">
    <div class="section-title" style="margin:4px 0 0"><h2 style="font-size:17px">À valider (${pend.length})</h2></div>
    <p class="small muted" style="margin-top:-4px">Une boutique validée publie ensuite ses produits instantanément.</p>
    ${pend.map(x => html`<div key=${x.id} class="card col" style="gap:8px">${head(x)}${who(x)}${x.description && html`<span class="small" style="line-height:1.5">${x.description}</span>`}
      <span class="row" style="gap:8px"><${Busy} on=${busy === x.id + "active"} cls="btn btn-gold btn-sm grow" onClick=${() => setStatus(x, "active")}><${Icon} n="check" s=${17} w=${2.6} />Valider<//><${Busy} on=${busy === x.id + "suspended"} cls="btn btn-danger btn-sm grow" onClick=${() => setStatus(x, "suspended")}>Refuser<//></span></div>`)}
    ${!sh.loading && !pend.length && html`<span class="small muted">Aucune boutique en attente.</span>`}
    <div class="section-title" style="margin:14px 0 0"><h2 style="font-size:17px">Signalements (${reps.length})</h2></div>
    ${reps.map(r => html`<div key=${r.id} class="card col" style="gap:8px;border-color:#F3C4C4">
      <span class="small"><b>${r.products ? "Annonce « " + r.products.name + " »" : r.shops ? "Boutique « " + r.shops.name + " »" : "Joyau"}</b> · <span class="muted">${ago(r.created_at)}</span></span>
      <span class="small" style="line-height:1.5">${r.reason}</span>
      <span class="row" style="gap:8px">${(r.product_id || r.shop_id) && html`<button class="btn btn-line btn-sm grow" onClick=${() => r.product_id ? push("product", { id: r.product_id }) : push("seller", { id: r.shop_id })}>Voir</button>`}<button class="btn btn-ghost btn-sm grow" onClick=${() => done(r)}>Marquer traité</button></span></div>`)}
    ${!rp.loading && !reps.length && html`<span class="small muted">Aucun signalement ouvert.</span>`}
    <div class="section-title" style="margin:14px 0 0"><h2 style="font-size:17px">Toutes les boutiques (${others.length})</h2></div>
    ${others.map(x => html`<div key=${x.id} class="list-row"><span class="grow col" style="min-width:0;gap:2px"><b class="small">${x.name} <span class="pill pill-j">${x.kind === "services" ? "Prestataire" : x.kind === "immobilier" ? "Immobilier" : "Boutique"}</span> <span class=${"pill " + (x.status === "active" ? "pill-ok" : "pill-grey")}>${x.status === "active" ? "En ligne" : "Suspendue"}</span></b>${who(x)}</span>
      ${x.status === "active" ? html`<button class="btn btn-line btn-sm" onClick=${() => openSheet("confirm", { title: "Suspendre « " + x.name + " » ?", text: "La boutique et tous ses produits disparaissent de Joyau jusqu'à sa réactivation. Le vendeur est prévenu.", ok: "Suspendre", fn: () => setStatus(x, "suspended") })}>Suspendre</button>` : html`<button class="btn btn-ghost btn-sm" onClick=${() => setStatus(x, "active")}>Réactiver</button>`}</div>`)}
  </div>`;
}
function AdminAll() {
  const [qq, setQ] = useState("");
  const m = useData("admin-all", () => q(sb.from("profiles").select("*").neq("status", "pending").order("created_at", { ascending: false }).limit(1000)));
  const [kind, setKind] = useState("all");
  const list = (m.data || []).filter(x => (kind === "all" || (x.account_type || "member") === kind) && (!qq || [fullName(x), x.mail, x.eglise, x.tel, x.whatsapp].join(" ").toLowerCase().includes(qq.toLowerCase())));
  const setStatus = async (x, st) => { try { await q(sb.from("profiles").update({ status: st }).eq("id", x.id)); refresh(); toast(st === "active" ? "Membre réactivé." : "Membre suspendu."); } catch (e) { fail(e); } };
  return html`<div class="col">
    <div class="search"><${Icon} n="search" s=${19} c="#63666F" /><input id="adm-q" class="input" value=${qq} onInput=${e => setQ(e.target.value)} placeholder="Nom, e-mail, église…" /></div>
    <div class="chips" style="margin:2px 0 6px">${[["all", "Tous"], ["member", "Membres Force Chrétienne"], ["seller", "Vendeurs Joyau"]].map(([k, l]) => html`<button key=${k} class=${"chip" + (kind === k ? " on" : "")} onClick=${() => setKind(k)}>${l}</button>`)}</div>
    ${list.map(x => html`<div key=${x.id} class="list-row"><${Avatar} p=${x} size=${42} /><span class="grow" style="min-width:0"><b class="small">${fullName(x)}</b>${x.role === "admin" && html` <span class="pill pill-gold">Admin</span>`}<br /><span class="tiny muted">${x.mail || (x.whatsapp ? "WhatsApp " + x.whatsapp : "")} · ${x.account_type === "seller" ? "vendeur Joyau" : "membre"}${x.status === "active" ? "" : " · refusé / suspendu"}</span></span>
      ${x.account_type === "seller" && !x.mail && html`<button class="btn btn-ghost btn-sm" onClick=${() => openSheet("tmpPw", { p: x })}>Nouveau mot de passe</button>`}
      ${x.role !== "admin" && (x.status === "active" ? html`<button class="btn btn-line btn-sm" onClick=${() => openSheet("confirm", { title: "Suspendre " + fullName(x) + " ?", text: x.account_type === "seller" ? "Il ne pourra plus ouvrir de boutique ni ajouter de produits tant que vous ne l'aurez pas réactivé." : "Il n'aura plus accès au réseau tant que vous ne l'aurez pas réactivé.", ok: "Suspendre", fn: () => setStatus(x, "refused") })}>Suspendre</button>` : html`<button class="btn btn-ghost btn-sm" onClick=${() => setStatus(x, "active")}>Réactiver</button>`)}</div>`)}
  </div>`;
}

/* Vendeur inscrit sans e-mail : mot de passe provisoire remis par l'administrateur */
function TmpPwSheet({ p }) {
  const [pw, setPw] = useState(""); const [busy, setBusy] = useState(false); const [err, setErr] = useState("");
  const gen = async () => { setBusy(true); setErr(""); try { const d = await joyauAuth({ action: "reset", user_id: p.id }); setPw(d.password); } catch (e) { setErr(e.message || String(e)); } setBusy(false); };
  const msg = "Bonjour " + (p.prenoms || "") + ", voici votre mot de passe provisoire Joyau : " + pw + "\nConnectez-vous avec votre numéro WhatsApp et ce mot de passe.";
  return html`<${Sheet}><div class="col" style="gap:12px;padding-bottom:4px">
    <h2 style="font-size:20px">Nouveau mot de passe</h2>
    <p class="muted" style="line-height:1.55">${fullName(p)} s'est inscrit(e) sans e-mail${p.whatsapp ? " (WhatsApp " + p.whatsapp + ")" : ""}. Générez un mot de passe provisoire et envoyez-le sur son WhatsApp. L'ancien mot de passe ne fonctionnera plus.</p>
    ${err && html`<span class="err-msg">${err}</span>`}
    ${pw ? html`<div class="card center" style="font-family:var(--f-head);font-size:24px;letter-spacing:.5px;user-select:all">${pw}</div>
        <a class="btn btn-block" style="background:#25D366;color:#fff" href=${"https://wa.me/" + waNumber(p.whatsapp || p.tel) + "?text=" + encodeURIComponent(msg)} target="_blank" rel="noopener"><${Icon} n="wa" s=${20} />Envoyer sur WhatsApp</a>`
      : html`<${Busy} on=${busy} cls="btn btn-ink btn-block" onClick=${gen}>Générer un mot de passe provisoire<//>`}
    <button class="btn btn-ghost btn-block" onClick=${closeSheet}>Fermer</button></div><//>`;
}
function ConfirmSheet({ title, text, ok, fn }) {
  const [busy, setBusy] = useState(false);
  return html`<${Sheet}><div class="col" style="gap:12px;padding-bottom:4px"><h2 style="font-size:20px">${title}</h2><p class="muted" style="line-height:1.55">${text}</p>
    <${Busy} on=${busy} cls="btn btn-block" style="background:#B91C1C;color:#fff" onClick=${async () => { setBusy(true); try { await fn(); UI.sheet = null; refresh(); } catch (e) { fail(e); } setBusy(false); }}>${ok}<//><button class="btn btn-ghost btn-block" onClick=${closeSheet}>Annuler</button></div><//>`;
}

/* ---------- Navigation ---------- */
function Nav() {
  const tabs = [["home", "Accueil", "home"], ["network", "Réseau", "users"], ["compose", "Publier", ""], ["messages", "Messages", "chat"], ["opps", "Opportunités", "brief"]];
  const u = useUnread();
  return html`<nav class="nav" aria-label="Navigation principale">
    ${tabs.map(([k, label, ic]) => k === "compose"
      ? html`<button key=${k} class="joyau-tab pub-tab" aria-label="Nouvelle publication" onClick=${() => { if (!isMember()) { openSheet("join", { what: "La publication" }); return; } push("compose"); }}><span class="jt-icon"><${Icon} n="plus" s=${28} c="#23262D" w=${2.4} /></span>${label}</button>`
      : html`<button key=${k} class=${UI.tab === k ? "on" : ""} aria-current=${UI.tab === k ? "page" : null} onClick=${() => { if (!isMember()) { openSheet("join", { what: label === "Messages" ? "La messagerie" : label === "Réseau" ? "Le réseau" : label === "Accueil" ? "Le fil d'actualité" : "L'espace Opportunités" }); return; } go(k); }}><${Icon} n=${ic} s=${23} w=${UI.tab === k ? 2.3 : 1.9} />${label}${k === "messages" && u.msgs ? html`<span class="dot">${u.msgs}</span>` : ""}</button>`)}
  </nav>`;
}

function OverlayView({ o }) {
  switch (o.type) {
    case "profile": return html`<${Profile} id=${o.id} />`;
    case "compose": return html`<${Compose} kind=${o.kind} edit=${o.edit} />`;
    case "chat": return html`<${Chat} id=${o.id} />`;
    case "notifs": return html`<${Notifs} />`;
    case "jobForm": return html`<${JobForm} edit=${o.edit} />`;
    case "servForm": return html`<${ServForm} edit=${o.edit} />`;
    case "event": return isMember() || isAdmin() ? html`<${EventView} id=${o.id} />` : null;
    case "eventForm": return isMember() ? html`<${EventForm} edit=${o.edit} />` : null;
    case "dealForm": return html`<${DealForm} edit=${o.edit} cat=${o.cat} />`;
    case "seekerForm": return isMember() ? html`<${SeekerForm} edit=${o.edit} />` : null;
    case "applyForm": return isMember() ? html`<${ApplyForm} j=${o.j} />` : null;
    case "product": return html`<${Product} id=${o.id} />`;
    case "seller": return html`<${Seller} id=${o.id} />`;
    case "favs": return html`<${Favs} />`;
    case "shop": return html`<${Shop} kind=${o.kind} />`;
    case "shopEdit": return html`<${ShopForm} edit kind=${o.kind} />`;
    case "shopNew": return html`<${ShopForm} kind=${o.kind} />`;
    case "productForm": return html`<${ProductForm} shop=${o.shop} edit=${o.edit} />`;
    case "bannerForm": return isAdmin() ? html`<${BannerForm} slot=${o.slot} edit=${o.edit} />` : null;
    case "sellerAuth": return html`<${SellerAuth} mode=${o.mode} />`;
    case "editProfile": return html`<${EditProfile} />`;
    case "password": return html`<${ChangePassword} />`;
    case "install": return html`<${Install} />`;
    case "pushSettings": return html`<${PushSettings} />`;
    case "admin": return isAdmin() ? html`<${Admin} />` : null;
  }
  return null;
}
function SheetView({ s }) {
  switch (s.type) {
    case "join": return html`<${JoinPrompt} what=${s.what} />`;
    case "job": return html`<${JobSheet} j=${s.j} />`;
    case "wa": return html`<${WaSheet} msg=${s.msg} num=${s.num} seller=${s.seller} title=${s.title} />`;
    case "newMsg": return html`<${NewMsgSheet} />`;
    case "confirm": return html`<${ConfirmSheet} ...${s} />`;
    case "servView": return html`<${ServSheet} x=${s.x} />`;
    case "seekView": return html`<${SeekerSheet} x=${s.x} />`;
    case "dealView": return html`<${DealSheet} x=${s.x} />`;
    case "tmpPw": return isAdmin() ? html`<${TmpPwSheet} p=${s.p} />` : null;
    case "installJoyau": return html`<${InstallJoyauSheet} />`;
    case "report": return html`<${ReportSheet} product_id=${s.product_id} shop_id=${s.shop_id} name=${s.name} />`;
    case "copy": return html`<${Sheet}><div class="col" style="gap:12px"><h2 style="font-size:19px">Copiez ce lien</h2><input id="copy-url" class="input" readonly value=${s.url} onFocus=${e => e.target.select()} /><button class="btn btn-ink btn-block" onClick=${closeSheet}>Fermer</button></div><//>`;
  }
  return null;
}

function App() {
  const [, setTick] = useState(0);
  useEffect(() => { rerender = () => setTick(t => t + 1); boot(); }, []);
  useEffect(() => { if (!DESK_MQ) return; const f = () => rerender(); try { DESK_MQ.addEventListener("change", f); } catch (e) { DESK_MQ.addListener(f); } }, []);
  const desk = isDesk();
  useEffect(() => {
    const onKey = e => { if (e.key === "Escape") { if (UI.sheet) closeSheet(); else if (UI.stack.length) back(); } };
    addEventListener("keydown", onKey); return () => removeEventListener("keydown", onKey);
  }, []);
  const top = UI.stack[UI.stack.length - 1];
  let screen;
  if (!S.booted) screen = html`<div class="welcome" style="align-items:center;justify-content:center;gap:18px"><${Shield} s=${84} /><span class="spin"></span></div>`;
  else if (JOYAU_MODE) screen = S.recovery && S.session ? html`<div class="j-scope"><${NewPassword} /></div>` : html`<main><${JoyauTab} /></main>`;
  else if (S.recovery && S.session) screen = html`<${NewPassword} />`;
  else if (UI.start === "login" && !S.session) screen = html`<${Login} />`;
  else if (UI.start === "signup" && !S.session) screen = html`<${Signup} />`;
  else if (UI.start === "upgrade" && isSeller()) screen = html`<${ProfileSetup} upgrade />`;
  else if (isMember() || S.guest || isSeller()) {
    if (!isMember() && UI.tab !== "joyau") UI.tab = "joyau";
    const tab = UI.tab;
    if (desk) screen = html`<div class="dk">
      <${DeskBar} />
      <main>${tab === "joyau" ? html`<${JoyauTab} />` : html`<${DeskPage} tab=${tab} />`}</main>
    </div>`;
    else screen = html`<div>
      ${tab !== "joyau" && html`<${TopBar} />`}
      <main>${tab === "home" ? html`<${HomeTab} />` : tab === "network" ? html`<${NetworkTab} />` : tab === "messages" ? html`<${MessagesTab} />` : tab === "opps" ? html`<${OppsTab} />` : html`<${JoyauTab} />`}</main>
      ${tab !== "joyau" && isMember() && html`<button class="fab fab-joyau" aria-label="Ouvrir Joyau" onClick=${() => go("joyau")}><${Bag} s=${34} /></button>`}
      <${Nav} />
    </div>`;
  }
  else if (S.session && !S.me) screen = html`<${ProfileSetup} />`;
  else if (S.me && S.me.status === "refused") screen = html`<${ProfileSetup} redo />`;
  else if (S.me && S.me.status === "pending") screen = html`<${Pending} />`;
  else screen = html`<${Welcome} />`;
  return html`<div class=${desk ? "shell desk" : "shell"}>
    ${screen}
    ${desk && S.booted && top && html`<div class="ov-bg" onClick=${back}></div>`}
    ${S.booted && top && html`<${OverlayView} key=${UI.stack.length + top.type} o=${top} />`}
    ${UI.sheet && html`<${SheetView} s=${UI.sheet} />`}
    ${UI.toast && html`<div class="toast" role="status">${UI.toast}</div>`}
  </div>`;
}

render(html`<${App} />`, document.getElementById("app"));
if ("serviceWorker" in navigator && location.protocol === "https:") addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => {}));
