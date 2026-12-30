/* ===== Opportunités : emplois, candidatures, services, affaires ===== */
const CO_COLORS = ["#23262D", "#8E6A1C", "#3A3D45", "#5B4612", "#63666F"];
function coColor(s) { let n = 0; for (const c of String(s)) n += c.charCodeAt(0); return CO_COLORS[n % CO_COLORS.length]; }
const fetchMyApps = () => q(sb.from("applications").select("job_id").eq("applicant", uid()));

function JobCard({ j }) {
  const apps = useData("my-apps", fetchMyApps);
  const applied = (apps.data || []).some(a => a.job_id === j.id);
  return html`<button class="card job" style="width:100%;text-align:left" onClick=${() => openSheet("job", { j })}>
    <span class="row" style="align-items:flex-start"><span class="logo-sq" style=${"background:" + coColor(j.company)}>${initials(j.company)}</span>
      <span class="grow"><b style="font-size:15.5px;line-height:1.3">${j.title}</b><br /><span class="small muted">${j.company} · ${j.place}</span></span></span>
    <span class="row" style="gap:6px;flex-wrap:wrap"><span class="pill pill-gold">${j.contract}</span><span class="pill pill-grey">${j.salary}</span>
      ${(j.details || {}).temps && html`<span class="pill pill-grey">${j.details.temps}</span>`}
      ${j.status === "pending" ? html`<span class="pill pill-warn">En attente de validation</span>` : jobClosed(j) ? html`<span class="pill pill-grey">Candidatures closes</span>` : j.status === "refused" ? html`<span class="pill pill-grey">Non validée</span>` : applied ? html`<span class="pill pill-ok"><${Icon} n="check" s=${13} w=${3} />Candidature envoyée</span>` : html`<span class="tiny muted" style="margin-left:auto">${ago(j.created_at)}</span>`}</span>
  </button>`;
}

function OppsTab() {
  const [seg, setSeg] = useState(UI.opp || "jobs");
  const set = v => { UI.opp = v; setSeg(v); };
  return html`<div class="page">
    <div style="padding-top:14px"><div class="seg"><button class=${seg === "jobs" ? "on" : ""} onClick=${() => set("jobs")}>Emplois</button><button class=${seg === "services" ? "on" : ""} onClick=${() => set("services")}>Services</button><button class=${seg === "deals" ? "on" : ""} onClick=${() => set("deals")}>Affaires</button><button class=${seg === "events" ? "on" : ""} onClick=${() => set("events")}>Événements</button></div></div>
    ${seg === "jobs" ? html`<${Jobs} />` : seg === "services" ? html`<${Services} />` : seg === "events" ? html`<${Events} />` : html`<${Deals} />`}
  </div>`;
}

const fetchSeekers = () => q(sb.from("seekers").select("*, a:profiles!seekers_author_fkey(" + PROFILE_COLS + ")").order("created_at", { ascending: false }).limit(200));
function Jobs() {
  const [seg, setSeg0] = useState(UI.jobSeg || "annonces");
  const setSeg = v => { UI.jobSeg = v; setSeg0(v); };
  useEffect(() => { if (UI.jobSeg && UI.jobSeg !== seg) setSeg0(UI.jobSeg); });
  const [kind, setKind] = useState("tout"); const [c, setC] = useState("Tous");
  const jobs = useData("jobs", () => q(sb.from("jobs").select("*").or("status.eq.online,author.eq." + uid()).order("created_at", { ascending: false }).limit(200)));
  const seek = useData("seekers", fetchSeekers);
  const allJ = jobs.data || [], allS = seek.data || [];
  const offres = allJ.filter(j => j.status === "online" && (c === "Tous" || j.contract === c)).map(j => ({ t: "job", at: j.created_at, j }));
  const cands = allS.filter(x => c === "Tous" || ((x.details || {}).contrats || []).includes(c)).map(x => ({ t: "seek", at: x.created_at, x }));
  const list = (kind === "offres" ? offres : kind === "candidats" ? cands : offres.concat(cands)).sort((a, b) => (b.at || "").localeCompare(a.at || ""));
  const loading = (jobs.loading && !jobs.data) || (seek.loading && !seek.data);
  return html`<div>
    <div class="seg" style="margin-top:14px">${[["annonces", "Annonces"], ["recruteurs", "Recruteurs"], ["candidats", "Candidats"]].map(([k, l]) => html`<button key=${k} class=${seg === k ? "on" : ""} onClick=${() => setSeg(k)}>${l}</button>`)}</div>
    ${seg === "annonces" ? html`<div key="annonces">
      <div style="margin:16px 0 8px"><h2 style="font-size:20px">Annonces emploi</h2><span class="tiny muted">Offres des recruteurs et candidats disponibles</span></div>
      <div class="chips">${[["tout", "Tout"], ["offres", "Offres d'emploi"], ["candidats", "Candidats disponibles"]].map(([k, l]) => html`<button key=${k} class=${"chip" + (k === kind ? " on" : "")} onClick=${() => setKind(k)}>${l}</button>`)}</div>
      <div class="chips" style="margin-top:4px">${["Tous", "CDI", "CDD", "Stage", "Freelance", "Intérim"].map(x => html`<button key=${x} class=${"chip" + (x === c ? " on" : "")} style="font-size:13px" onClick=${() => setC(x)}>${x}</button>`)}</div>
      ${loading && html`<${Loading} />`}
      <div class="col" style="margin-top:8px">${list.map(e => e.t === "job" ? html`<${JobCard} key=${"j" + e.j.id} j=${e.j} />` : html`<${SeekerCard} key=${"s" + e.x.id} x=${e.x} />`)}</div>
      ${!loading && !list.length && html`<${Empty} icon="brief" title="Aucune annonce pour l'instant" text="Recruteur ? Publiez une offre. Vous cherchez un emploi ? Publiez votre candidature." />`}</div>`
    : seg === "recruteurs" ? html`<div key="recruteurs">
      <div class="card col" style="gap:4px;margin-top:16px;background:var(--gold-soft);border:0"><b>Vous recrutez ?</b><span class="small" style="color:#5B4612;line-height:1.5">Publiez votre offre : elle apparaît tout de suite dans les annonces, et vous recevez les candidatures ici.</span></div>
      ${allJ.filter(j => j.author === uid()).length > 0 && html`<p class="kind-tag" style="margin:16px 0 8px">Mes offres</p><div class="col">${allJ.filter(j => j.author === uid()).map(j => html`<${JobCard} key=${j.id} j=${j} />`)}</div>`}
      <p class="kind-tag" style="margin:18px 0 10px">Publier une offre d'emploi</p>
      <${JobForm} inline /></div>`
    : html`<div key="candidats">
      <div class="card col" style="gap:4px;margin-top:16px;background:var(--gold-soft);border:0"><b>Vous cherchez un emploi ?</b><span class="small" style="color:#5B4612;line-height:1.5">Publiez votre candidature : les recruteurs du réseau la voient dans les annonces et peuvent vous écrire. Pour répondre à une offre précise, ouvrez-la dans « Annonces » et touchez « Postuler ».</span></div>
      ${allS.filter(x => x.author === uid()).length > 0 && html`<p class="kind-tag" style="margin:16px 0 8px">Mes annonces de candidature</p><div class="col">${allS.filter(x => x.author === uid()).map(x => html`<${SeekerCard} key=${x.id} x=${x} />`)}</div>`}
      <p class="kind-tag" style="margin:18px 0 10px">Publier ma candidature</p>
      <${SeekerForm} inline /></div>`}
  </div>`;
}
/* ===== Annonces des candidats ===== */
function SeekerCard({ x }) {
  const d = x.details || {};
  return html`<button class="card job" style="width:100%;text-align:left" onClick=${() => openSheet("seekView", { x })}>
    <span class="row" style="align-items:flex-start"><${Avatar} p=${x.a} size=${46} /><span class="grow" style="min-width:0"><span class="tiny bold" style="color:var(--gold-ink)">CANDIDAT DISPONIBLE</span><br /><b style="font-size:15.5px;line-height:1.3">${x.title}</b><br /><span class="small muted">${fullName(x.a)}${d.commune ? " · " + d.commune : ""}</span></span></span>
    <span class="row" style="gap:6px;flex-wrap:wrap">${d.domaine && html`<span class="pill pill-gold">${d.domaine}</span>`}${d.exp && html`<span class="pill pill-grey">${d.exp}</span>`}${d.diplome && html`<span class="pill pill-grey">${d.diplome}</span>`}${(d.contrats || []).length > 0 && html`<span class="pill pill-grey">${d.contrats.join(", ")}</span>`}<span class="tiny muted" style="margin-left:auto">${ago(x.created_at)}</span></span>
  </button>`;
}
function SeekerSheet({ x }) {
  const d = x.details || {}, mine = x.author === uid(), cv = x.cv_path;
  const rows = [["Domaine", d.domaine], ["Expérience", d.exp], ["Diplôme", [d.diplome, d.intitule].filter(Boolean).join(" · ")], ["Compétences", d.competences], ["Langues", (d.langues || []).join(", ")], ["Contrat souhaité", (d.contrats || []).join(", ")], ["Disponibilité", d.dispo], ["Commune", d.commune], ["Permis", d.permis]].filter(r => r[1]);
  return html`<${Sheet}><div class="col" style="gap:12px">
    <span class="row"><${Avatar} p=${x.a} size=${50} /><span class="grow"><b>${fullName(x.a)}</b><${Verified} s=${14} /><br /><span class="tiny muted">${jobLine(x.a)}</span></span></span>
    <span class="tiny bold" style="color:var(--gold-ink)">CANDIDAT DISPONIBLE · ${ago(x.created_at)}</span>
    <h2 style="font-size:20px;line-height:1.25;margin-top:-6px">${x.title}</h2>
    ${rows.length > 0 && html`<div class="specs" style="margin:0;border-color:var(--line)"><dl>${rows.map(([l, v]) => html`<div key=${l}><dt>${l}</dt><dd>${v}</dd></div>`)}</dl></div>`}
    ${d.message && html`<p style="line-height:1.6;white-space:pre-wrap">${d.message}</p>`}
    ${cv && html`<button class="btn btn-line btn-block" onClick=${() => openCvFile(cv)}><${Icon} n="file" s=${17} />Voir le CV</button>`}
    ${!mine ? html`<span class="row" style="gap:8px"><button class="btn btn-ink grow" onClick=${() => { UI.sheet = null; openChat(x.author); }}><${Icon} n="chat" s=${17} />Contacter</button><button class="btn btn-ghost grow" onClick=${() => { UI.sheet = null; push("profile", { id: x.author }); }}>Voir le profil</button></span>
        ${isAdmin() && html`<button class="link" style="align-self:center;color:#B91C1C;font-size:13.5px" onClick=${() => openSheet("confirm", { title: "Retirer cette annonce ?", text: "L'annonce de " + fullName(x.a) + " ne sera plus visible.", ok: "Retirer", fn: async () => { await q(sb.from("seekers").delete().eq("id", x.id)); toast("Annonce retirée."); } })}>Retirer (administrateur)</button>`}`
      : html`<span class="row" style="gap:8px"><button class="btn btn-line grow" onClick=${() => { UI.sheet = null; push("seekerForm", { edit: x }); }}><${Icon} n="edit" s=${16} />Modifier</button><button class="btn btn-danger grow" onClick=${() => openSheet("confirm", { title: "Retirer votre annonce ?", text: "Elle ne sera plus visible par les recruteurs.", ok: "Retirer", fn: async () => { await q(sb.from("seekers").delete().eq("id", x.id)); toast("Annonce retirée."); } })}>Retirer</button></span>`}
  </div><//>`;
}
function SeekerForm({ edit, inline }) {
  const me = S.me || {}, e0 = edit || {}, d0 = e0.details || {};
  const [title, setTitle] = useState(e0.title || "");
  const [d, setD] = useState(Object.assign({ domaine: me.secteur || "", commune: me.ville || "", exp: "", diplome: "", intitule: "", competences: "", langues: ["Français"], contrats: [], dispo: "", permis: "", message: "" }, d0));
  const [cv, setCv] = useState(null);
  const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const set = k => e => setD(Object.assign({}, d, { [k]: e.target.value }));
  const pick = (k, v) => setD(Object.assign({}, d, { [k]: d[k] === v ? "" : v }));
  const tog = (k, v) => setD(Object.assign({}, d, { [k]: (d[k] || []).includes(v) ? d[k].filter(x => x !== v) : (d[k] || []).concat([v]) }));
  const chips = (k, opts, multi) => html`<div class="row" style="gap:8px;flex-wrap:wrap">${opts.map(o => html`<button type="button" key=${o} id=${"sk-" + k + "-" + o.replace(/\W+/g, "")} class=${"chip" + ((multi ? (d[k] || []).includes(o) : d[k] === o) ? " on" : "")} style="margin:0" onClick=${() => multi ? tog(k, o) : pick(k, o)}>${o}</button>`)}</div>`;
  const submit = async () => {
    if (!title.trim() || !d.domaine.trim() || !d.exp || !d.diplome || !d.dispo) { setErr("Indiquez le poste recherché, votre domaine, votre expérience, votre diplôme et votre disponibilité."); return; }
    if (!cv && !e0.cv_path) { setErr("Joignez votre CV (Word, PDF ou photo)."); return; }
    setBusy(true);
    try {
      const cv_path = cv ? await uploadDoc("cvs", cv, "cv-annonce") : e0.cv_path || "";
      const details = {}; Object.keys(d).forEach(k => { const v = d[k]; if (Array.isArray(v) ? v.length : String(v || "").trim()) details[k] = Array.isArray(v) ? v : String(v).trim(); });
      const row = { title: title.trim(), details, cv_path };
      if (edit) await q(sb.from("seekers").update(row).eq("id", edit.id)); else await q(sb.from("seekers").insert(Object.assign({ author: uid() }, row)));
      UI.stack = []; UI.opp = "jobs"; UI.jobSeg = "annonces"; UI.tab = "opps"; refresh(); toast(edit ? "Annonce modifiée." : "Votre candidature est publiée dans les annonces.");
    } catch (e) { fail(e); }
    setBusy(false);
  };
  const body = html`<div class="col" style="gap:14px">
    <div class="row card"><${Avatar} p=${me} size=${42} /><span class="grow"><b>${fullName(me)}</b><br /><span class="small muted">Votre profil est joint à l'annonce</span></span></div>
    <${Field} label="Poste recherché" req><input id="sk-title" class="input" value=${title} onInput=${e => setTitle(e.target.value)} placeholder="Ex. Comptable, Chauffeur, Assistante de direction" /><//>
    <${Field} label="Domaine d'activité" req><${SecteurInput} id="sk-domaine" value=${d.domaine} onInput=${set("domaine")} /><//>
    <${Field} label="Années d'expérience" req>${chips("exp", AF_EXP)}<//>
    <${Field} label="Plus haut diplôme" req>${chips("diplome", OF.niveau.o)}<//>
    <${Field} label="Intitulé du diplôme"><input id="sk-intitule" class="input" value=${d.intitule} onInput=${set("intitule")} placeholder="Ex. BTS Finance-Comptabilité" /><//>
    <${Field} label="Compétences principales"><input id="sk-comp" class="input" value=${d.competences} onInput=${set("competences")} placeholder="Ex. Excel, Sage, fiscalité" /><//>
    <${Field} label="Langues parlées">${chips("langues", AF_LANG, true)}<//>
    <${Field} label="Type de contrat souhaité">${chips("contrats", ["CDI", "CDD", "Stage", "Freelance", "Intérim"], true)}<//>
    <${Field} label="Disponibilité" req>${chips("dispo", ["Immédiate", "Sous 1 mois", "Sous 3 mois"])}<//>
    <div class="pf-grid"><${Field} label="Commune"><input id="sk-commune" class="input" value=${d.commune} onInput=${set("commune")} placeholder="Ex. Yopougon" /><//><${Field} label="Permis de conduire">${chips("permis", ["Oui", "Non"])}<//></div>
    <${Field} label="Présentation" hint="Quelques lignes : ce que vous savez faire et ce que vous cherchez."><textarea id="sk-msg" class="input" value=${d.message} onInput=${set("message")}></textarea><//>
    <${Field} label="CV" req hint=${e0.cv_path && !cv ? "Un CV est déjà joint à cette annonce : ajoutez-en un autre pour le remplacer." : ""}>${e0.cv_path && !cv ? html`<div class="row card" style="gap:10px;margin-bottom:8px"><${Icon} n="file" s=${20} c="#8E6A1C" /><span class="grow small"><b>CV actuel</b></span><button type="button" class="link" style="font-size:13px" onClick=${() => openCvFile(e0.cv_path)}>Voir</button></div>` : ""}<${DocUpload} id="sk-cv" label=${e0.cv_path ? "Remplacer le CV" : "Joindre mon CV"} file=${cv} onFile=${setCv} /><//>
    ${err && html`<span class="err-msg">${err}</span>`}
    <${Busy} on=${busy} onClick=${submit}>${edit ? "Enregistrer les modifications" : "Publier ma candidature"}<//>
  </div>`;
  return inline ? body : html`<div class="overlay"><${OvHead} title=${edit ? "Modifier mon annonce" : "Publier ma candidature"} /><div class="ov-body">${body}</div></div>`;
}

function JobSheet({ j }) {
  const apps = useData("my-apps", fetchMyApps);
  const received = useData("apps-of:" + j.id, () => j.author === uid() ? q(sb.from("applications").select("*, a:profiles!applications_applicant_fkey(" + PROFILE_COLS + ")").eq("job_id", j.id).order("created_at", { ascending: false })) : Promise.resolve([]));
  const poster = useData("profile:" + j.author, () => q(sb.from("profiles").select(PROFILE_COLS).eq("id", j.author).maybeSingle()));
  const [apply, setApply] = useState(false);
  const [msg, setMsg] = useState(""); const [cv, setCv] = useState(null); const [cvPrev, setCvPrev] = useState("");
  const [busy, setBusy] = useState(false);
  const applied = (apps.data || []).some(a => a.job_id === j.id);
  const send = async () => {
    setBusy(true);
    try {
      const cv_path = cv ? await uploadFile("cvs", cv, "cv") : "";
      await q(sb.from("applications").insert({ job_id: j.id, applicant: uid(), message: msg.trim(), cv_path }));
      UI.sheet = null; refresh(); toast("Candidature envoyée à " + j.company + ".");
    } catch (e) { fail(e); }
    setBusy(false);
  };
  const openCv = async path => { try { window.open(await signedUrl("cvs", path), "_blank", "noopener"); } catch (e) { fail(e); } };
  return html`<${Sheet}>
    ${!apply ? html`<div class="col" style="gap:12px">
      <span class="row"><span class="logo-sq" style=${"width:54px;height:54px;background:" + coColor(j.company)}>${initials(j.company)}</span><span class="grow"><h2 style="font-size:19px;line-height:1.25">${j.title}</h2><span class="small muted">${j.company}</span></span></span>
      <div class="row" style="gap:6px;flex-wrap:wrap"><span class="pill pill-gold">${j.contract}</span><span class="pill pill-grey"><${Icon} n="pin" s=${13} />${j.place}</span><span class="pill pill-grey">${j.salary}</span></div>
      ${(j.details || {}).limite && html`<div class="demo-note" style=${jobClosed(j) ? "" : "background:var(--gold-soft);color:#5B4612"}>${jobClosed(j) ? "Candidatures closes depuis le " : "Date limite de candidature : "}<b>${ofVal("limite", j.details.limite)}</b></div>`}
      <b class="small">Missions</b>
      <p style="line-height:1.6;white-space:pre-wrap;margin-top:-6px">${j.description}</p>
      ${(j.details || {}).profil && html`<b class="small">Profil recherché</b><p style="line-height:1.6;white-space:pre-wrap;margin-top:-6px">${j.details.profil}</p>`}
      <${Rows} rows=${ofRows(["secteur", "temps", "niveau", "exp", "postes"], j.details || {})} />
      ${poster.data && j.author !== uid() && html`<div class="row small muted"><${Avatar} p=${poster.data} size=${30} />Publiée par ${fullName(poster.data)} · ${ago(j.created_at)}</div>`}
      ${j.author === uid() ? html`
        <div class="demo-note">${j.status === "refused" ? "Cette offre a été retirée par l'administrateur." : "Votre offre est en ligne."}</div>
        <b style="margin-top:4px">Candidatures reçues (${(received.data || []).length})</b>
        ${(received.data || []).map(a => html`<${AppCard} key=${a.id} a=${a} j=${j} />`)}
        <button class="btn btn-line btn-block" onClick=${() => { UI.sheet = null; push("jobForm", { edit: j }); }}><${Icon} n="edit" s=${17} />Modifier l'offre</button>
        <button class="btn btn-danger btn-block" onClick=${() => openSheet("confirm", { title: "Supprimer cette offre ?", text: "L'offre et ses candidatures seront supprimées.", ok: "Supprimer", fn: async () => { await q(sb.from("jobs").delete().eq("id", j.id)); toast("Offre supprimée."); } })}>Supprimer l'offre</button>`
        : jobClosed(j) ? html`<button class="btn btn-ghost btn-block" disabled>Candidatures closes</button>`
        : (j.details || {}).postuler === "email" && j.details.contact ? html`<a class="btn btn-gold btn-block" href=${"mailto:" + j.details.contact.trim() + "?subject=" + encodeURIComponent("Candidature : " + j.title) + "&body=" + encodeURIComponent("Bonjour,\n\nJe vous adresse ma candidature au poste de « " + j.title + " » vu sur Force Chrétienne.\n\n" + fullName(S.me))}><${Icon} n="mail" s=${18} />Postuler par e-mail</a><span class="tiny muted center">${j.details.contact}</span>`
        : (j.details || {}).postuler === "tel" && j.details.contact ? html`<span class="row" style="gap:8px"><a class="btn btn-gold grow" href=${"tel:+" + waNumber(j.details.contact)}><${Icon} n="phone" s=${18} />Appeler</a><a class="btn btn-line grow" href=${"https://wa.me/" + waNumber(j.details.contact) + "?text=" + encodeURIComponent("Bonjour, je suis intéressé(e) par votre offre « " + j.title + " » vue sur Force Chrétienne.")} target="_blank" rel="noopener"><${Icon} n="wa" s=${18} />WhatsApp</a></span>`
        : applied ? html`<div class="col" style="gap:8px"><button class="btn btn-ghost btn-block" disabled><${Icon} n="check" s=${18} />Candidature déjà envoyée</button>
            <button class="link" style="align-self:center;color:#B91C1C;font-size:13.5px" onClick=${() => openSheet("confirm", { title: "Retirer votre candidature ?", text: "Votre candidature à « " + j.title + " » sera retirée. Vous pourrez postuler de nouveau tant que l'offre est en ligne.", ok: "Retirer ma candidature", fn: async () => { await q(sb.from("applications").delete().eq("job_id", j.id).eq("applicant", uid())); delete CACHE["my-apps"]; toast("Candidature retirée."); } })}>Retirer ma candidature</button></div>`
        : html`<button class="btn btn-gold btn-block" onClick=${() => { UI.sheet = null; push("applyForm", { j }); }}>Postuler</button>`}
    </div>` : ""}
  <//>`;
}

/* ===== Champs propres à chaque type d'opportunité ===== */
const OF = {
  /* Emplois */
  secteur: { l: "Secteur d'activité", ph: "Ex. Banque, BTP, Santé" },
  temps: { l: "Temps de travail", o: ["Temps plein", "Temps partiel"] },
  niveau: { l: "Niveau d'études", o: ["Sans diplôme", "BEPC", "BAC", "BAC+2", "BAC+3 (Licence)", "BAC+5 (Master)", "Doctorat"] },
  exp: { l: "Expérience demandée", o: ["Débutant accepté", "1 à 2 ans", "3 à 5 ans", "Plus de 5 ans"] },
  postes: { l: "Nombre de postes", ph: "Ex. 2", num: 1 },
  limite: { l: "Date limite de candidature", date: 1 },
  profil: { l: "Profil recherché", area: 1, ph: "Diplômes, compétences, qualités…" },
  /* Services */
  mode: { l: "Intervention", o: ["Sur place", "À distance", "Sur place et à distance"] },
  dispo: { l: "Disponibilité", ph: "Ex. Du lundi au samedi, 8 h - 18 h" },
  annees: { l: "Années d'expérience", ph: "Ex. 8", num: 1, u: " ans" },
  /* Affaires · Immobilier */
  transaction: { l: "Vente ou location", o: ["Vente", "Location"], req: 1 },
  bien: { l: "Type de bien", o: ["Maison / Villa", "Appartement", "Terrain", "Bureau / Magasin"], req: 1 },
  quartier: { l: "Quartier", ph: "Ex. Riviera 3" },
  superficie: { l: "Superficie (m²)", ph: "Ex. 500", num: 1, u: " m²" },
  pieces: { l: "Nombre de pièces", ph: "Ex. 4", num: 1 },
  chambres: { l: "Chambres", ph: "Ex. 3", num: 1 },
  papiers: { l: "Papiers", o: ["ACD", "Titre foncier", "Lettre d'attribution", "Attestation villageoise", "Autre"] },
  /* Affaires · Véhicule et matériel */
  marque: { l: "Marque", ph: "Ex. Toyota" }, modele: { l: "Modèle", ph: "Ex. Corolla" },
  annee: { l: "Année", ph: "Ex. 2018", num: 1 }, km: { l: "Kilométrage", ph: "Ex. 85000", num: 1, u: " km" },
  carburant: { l: "Carburant", o: ["Essence", "Diesel", "Hybride", "Électrique"] }, boite: { l: "Boîte de vitesses", o: ["Manuelle", "Automatique"] },
  etat: { l: "État", o: ["Neuf", "Comme neuf", "Occasion"] },
  mtype: { l: "Type de matériel", o: ["Informatique", "BTP", "Médical", "Bureau", "Agricole", "Industriel", "Autre"], req: 1 },
  qte: { l: "Quantité disponible", ph: "Ex. 10", num: 1 },
  /* Affaires · Partenariat */
  recherche: { l: "Vous recherchez", o: ["Associé", "Investisseur", "Distributeur", "Sous-traitant", "Franchisé", "Autre"], req: 1 },
  psecteur: { l: "Secteur", ph: "Ex. Agroalimentaire" },
  apport: { l: "Apport ou montant recherché", ph: "Ex. 20 000 000 F" },
  offre: { l: "Ce que vous offrez en retour", area: 1, ph: "Parts dans la société, rémunération, exclusivité…" }
};
const DEAL_CATS = ["Immobilier", "Véhicule", "Matériel", "Partenariat"];
const DEAL_F = { Immobilier: ["transaction", "bien", "quartier", "superficie", "pieces", "chambres", "papiers"], "Véhicule": ["marque", "modele", "annee", "km", "carburant", "boite", "etat"], "Matériel": ["mtype", "marque", "etat", "qte"], Partenariat: ["recherche", "psecteur", "apport", "offre"] };
const SERV_CATS = ["Comptabilité & Finance", "Juridique", "BTP & Architecture", "Informatique & Digital", "Santé", "Éducation & Formation", "Communication & Marketing", "Conseil & Gestion", "Transport & Logistique", "Événementiel", "Autre"];
const ofVal = (k, v) => { const d = OF[k] || {}; if (v === undefined || v === null || v === "") return ""; if (d.date) return String(v).split("-").reverse().join("/"); return d.num ? String(v).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + (d.u || "") : String(v); };
const ofRows = (keys, d) => keys.filter(k => d[k] !== undefined && d[k] !== "" && OF[k]).map(k => [OF[k].l.replace(/ \(m²\)/, ""), ofVal(k, d[k])]);
const today = () => new Date().toISOString().slice(0, 10);
const jobClosed = j => !!((j.details || {}).limite && j.details.limite < today());
const numOnly = v => (String(v || "").match(/\d[\d\s.]*/) || [""])[0].replace(/[\s.]/g, "");
/* Un champ de formulaire, selon sa définition */
function OppField({ k, d, set, wide }) {
  const f = OF[k], v = d[k] || "";
  const ch = e => set(k, f.num ? numOnly(e.target.value) : e.target.value);
  return html`<div class=${"field" + (wide || f.area || f.o ? " pf-wide" : "")}><label>${f.l}${f.req ? html` <span style="color:#B91C1C">*</span>` : ""}</label>
    ${f.o ? html`<div class="row" style="gap:8px;flex-wrap:wrap">${f.o.map(o => html`<button type="button" key=${o} id=${"of-" + k + "-" + o.replace(/\W+/g, "")} class=${"chip" + (v === o ? " on" : "")} style="margin:0" onClick=${() => set(k, v === o ? "" : o)}>${o}</button>`)}</div>`
      : f.area ? html`<textarea id=${"of-" + k} class="input" style="min-height:80px" value=${v} onInput=${ch} placeholder=${f.ph || ""}></textarea>`
      : html`<input id=${"of-" + k} class="input" type=${f.date ? "date" : "text"} inputmode=${f.num ? "numeric" : "text"} value=${v} onInput=${ch} placeholder=${f.ph || ""} />`}
  </div>`;
}
/* Jusqu'à 5 photos */
function PhotoPicker({ id, pics, setPics, max = 5, hint }) {
  return html`<${Field} label=${"Photos (jusqu'à " + max + ")"} hint=${hint}>
    <div class="sv-thumbs">${pics.map((x, i) => html`<span key=${i} class="sv-thumb"><img src=${x.blob ? x.prev : x.url} alt=${"Photo " + (i + 1)} /><button type="button" aria-label="Retirer cette photo" onClick=${() => setPics(pics.filter((_, j) => j !== i))}><${Icon} n="close" s=${14} /></button></span>`)}
    ${pics.length < max && html`<${Upload} key=${"up" + pics.length} id=${id + "-" + pics.length} icon=${pics.length ? "plus" : "photo"} label="Ajouter une photo" sub=${pics.length + " / " + max} max=${1400} onFile=${(b, u) => setPics(pics.concat([{ blob: b, prev: u }]))} />`}</div><//>`;
}
async function savePics(bucket, pics, tag) { const out = []; for (const x of pics) out.push(x.blob ? publicUrl(bucket, await uploadFile(bucket, x.blob, tag)) : x.url); return out; }
function Gallery({ pics, fallback }) {
  const [i, setI] = useState(0);
  if (!pics.length) return fallback ? html`<div style="border-radius:16px;overflow:hidden;background:var(--soft);aspect-ratio:16/10"><img src=${fallback} alt="" style="width:100%;height:100%;object-fit:cover" /></div>` : null;
  return html`<div class="col" style="gap:8px"><div style="border-radius:16px;overflow:hidden;background:var(--soft);aspect-ratio:16/10"><img src=${pics[i] || pics[0]} alt="" style="width:100%;height:100%;object-fit:cover" /></div>
    ${pics.length > 1 && html`<div class="sv-gal" style="margin:0">${pics.map((u, k) => html`<button key=${k} class=${k === i ? "on" : ""} aria-label=${"Photo " + (k + 1)} onClick=${() => setI(k)}><img src=${u} alt="" /></button>`)}</div>`}</div>`;
}
function Rows({ rows }) { return rows.length ? html`<div class="specs" style="margin:0"><dl>${rows.map(([l, v]) => html`<div key=${l}><dt>${l}</dt><dd>${v}</dd></div>`)}</dl></div>` : null; }

/* ===== Offre d'emploi ===== */
function JobForm({ edit, inline }) {
  const e0 = edit || {}, d0 = e0.details || {};
  const [f, setF] = useState({ title: e0.title || "", company: e0.company || (S.me && S.me.entreprise) || "", place: e0.place || "", contract: e0.contract || "CDI", salary: e0.salary && e0.salary !== "Selon profil" ? e0.salary : "", description: e0.description || "" });
  const [d, setD] = useState(Object.assign({ postuler: "app" }, d0));
  const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const set = k => e => setF(Object.assign({}, f, { [k]: e.target.value }));
  const setd = (k, v) => setD(Object.assign({}, d, { [k]: v }));
  const submit = async () => {
    if (!f.title.trim() || !f.company.trim() || !f.place.trim() || !f.description.trim()) { setErr("Renseignez le poste, l'entreprise, le lieu et les missions."); return; }
    if (d.postuler === "email" && !/^\S+@\S+\.\S+$/.test((d.contact || "").trim())) { setErr("Indiquez l'adresse e-mail où envoyer les candidatures."); return; }
    if (d.postuler === "tel" && (d.contact || "").replace(/\D/g, "").length < 8) { setErr("Indiquez le numéro à appeler pour postuler."); return; }
    setBusy(true);
    try {
      const row = { title: f.title.trim(), company: f.company.trim(), place: f.place.trim(), contract: f.contract, salary: f.salary.trim() || "Selon profil", description: f.description.trim(), details: d };
      if (edit) await q(sb.from("jobs").update(row).eq("id", edit.id));
      else await q(sb.from("jobs").insert(Object.assign({ author: uid() }, row)));
      UI.stack = []; UI.opp = "jobs"; UI.jobSeg = "annonces"; UI.tab = "opps"; refresh();
      toast(edit ? "Offre modifiée." : "Offre publiée : elle est visible dans les annonces.");
    } catch (e) { fail(e); }
    setBusy(false);
  };
  const body = html`<div class="col" style="gap:14px">
      <b class="kind-tag">Le poste</b>
      <${Field} label="Intitulé du poste" req><input id="jf-title" class="input" value=${f.title} onInput=${set("title")} placeholder="Assistant(e) commercial(e)" /><//>
      <${Field} label="Type de contrat"><div class="chips" style="margin:0;padding:0;flex-wrap:wrap">${["CDI", "CDD", "Stage", "Freelance", "Intérim"].map(x => html`<button key=${x} class=${"chip" + (f.contract === x ? " on" : "")} onClick=${() => setF(Object.assign({}, f, { contract: x }))}>${x}</button>`)}</div><//>
      <${OppField} k="temps" d=${d} set=${setd} />
      <div class="pf-grid"><${Field} label="Salaire"><input id="jf-salary" class="input" value=${f.salary} onInput=${set("salary")} placeholder="Ex. 350 000 F ou Selon profil" /><//><${OppField} k="postes" d=${d} set=${setd} /></div>
      <${Field} label="Missions du poste" req><textarea id="jf-desc" class="input" value=${f.description} onInput=${set("description")} placeholder="Ce que la personne fera au quotidien…"></textarea><//>
      <b class="kind-tag" style="margin-top:6px">L'entreprise</b>
      <div class="pf-grid"><${Field} label="Entreprise" req><input id="jf-company" class="input" value=${f.company} onInput=${set("company")} /><//><${OppField} k="secteur" d=${d} set=${setd} /></div>
      <${Field} label="Lieu de travail" req><input id="jf-place" class="input" value=${f.place} onInput=${set("place")} placeholder="Abidjan, Cocody" /><//>
      <b class="kind-tag" style="margin-top:6px">Le profil</b>
      <${OppField} k="niveau" d=${d} set=${setd} />
      <${OppField} k="exp" d=${d} set=${setd} />
      <${OppField} k="profil" d=${d} set=${setd} />
      <b class="kind-tag" style="margin-top:6px">Candidatures</b>
      <${OppField} k="limite" d=${d} set=${setd} />
      <${Field} label="Comment postuler"><div class="chips" style="margin:0;padding:0;flex-wrap:wrap">${[["app", "Dans l'application"], ["email", "Par e-mail"], ["tel", "Par téléphone"]].map(([k, l]) => html`<button key=${k} class=${"chip" + (d.postuler === k ? " on" : "")} onClick=${() => setd("postuler", k)}>${l}</button>`)}</div><//>
      ${d.postuler === "email" && html`<${Field} label="E-mail de réception" req><input id="jf-contact" class="input" type="email" value=${d.contact || ""} onInput=${e => setd("contact", e.target.value)} placeholder="recrutement@entreprise.ci" /><//>`}
      ${d.postuler === "tel" && html`<${Field} label="Numéro à appeler" req><input id="jf-contact" class="input" inputmode="tel" value=${d.contact || ""} onInput=${e => setd("contact", e.target.value)} placeholder="07 00 00 00 00" /><//>`}
      ${d.postuler === "app" && html`<span class="tiny muted" style="margin-top:-6px">Les candidats envoient leur profil, un message et leur CV ; vous les retrouvez dans votre offre.</span>`}
      ${err && html`<span class="err-msg">${err}</span>`}
      <${Busy} on=${busy} onClick=${submit}>${edit ? "Enregistrer les modifications" : "Publier l'offre"}<//>
    </div>`;
  return inline ? body : html`<div class="overlay"><${OvHead} title=${edit ? "Modifier l'offre d'emploi" : "Publier une offre d'emploi"} /><div class="ov-body">${body}</div></div>`;
}

/* ===== Services entre membres ===== */
const SERV_SEL = "*, a:profiles!services_author_fkey(" + PROFILE_COLS + ")";
function servPics(x) { return (x.photos || []).filter(Boolean); }
function Services() {
  const [qq, setQ] = useState(""); const [c, setC] = useState("Tous");
  const s = useData("services", () => q(sb.from("services").select(SERV_SEL).order("created_at", { ascending: false }).limit(200)));
  const all = s.data || [];
  const cats = SERV_CATS.filter(x => all.some(y => y.cat === x));
  const list = all.filter(x => (c === "Tous" || x.cat === c) && (!qq || [x.title, x.cat, fullName(x.a), x.description, x.zone].join(" ").toLowerCase().includes(qq.toLowerCase())));
  return html`<div>
    <div class="row" style="justify-content:space-between;margin:18px 0 10px"><span><h2 style="font-size:20px">Services entre membres</h2><span class="tiny muted">Des compétences de confiance</span></span><button class="btn btn-gold btn-sm" onClick=${() => push("servForm")}><${Icon} n="plus" s=${17} w=${2.6} />Proposer</button></div>
    <div class="search"><${Icon} n="search" s=${19} c="#63666F" /><input id="serv-q" class="input" value=${qq} onInput=${e => setQ(e.target.value)} placeholder="Comptable, avocat, architecte…" /></div>
    ${cats.length > 1 && html`<div class="chips" style="margin-top:10px">${["Tous"].concat(cats).map(x => html`<button key=${x} class=${"chip" + (x === c ? " on" : "")} onClick=${() => setC(x)}>${x}</button>`)}</div>`}
    ${s.loading && !s.data && html`<${Loading} />`}
    <div class="col" style="margin-top:12px">
      ${list.map(x => { const d = x.details || {}, pics = servPics(x); return html`<button key=${x.id} class="card col" style="gap:10px;text-align:left;width:100%" onClick=${() => openSheet("servView", { x })}>
        <span class="row"><${Avatar} p=${x.a} size=${42} /><span class="grow" style="min-width:0"><b>${fullName(x.a)}</b><${Verified} s=${14} /><br /><span class="tiny muted">${jobLine(x.a)}</span></span><span class="pill pill-gold">${x.cat}</span></span>
        <b style="font-size:15.5px;line-height:1.35">${x.title}</b>
        ${pics.length > 0 && html`<span class="row" style="gap:6px">${pics.slice(0, 3).map(u => html`<span key=${u} style="flex:1;height:78px;border-radius:12px;overflow:hidden;background:var(--soft)"><img src=${u} alt="" style="width:100%;height:100%;object-fit:cover" loading="lazy" /></span>`)}</span>`}
        <span class="small muted" style="line-height:1.55;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">${x.description}</span>
        <span class="row small" style="justify-content:space-between;gap:8px"><span class="row" style="gap:5px"><${Icon} n="pin" s=${15} c="#8E6A1C" />${[x.zone, d.mode].filter(Boolean).join(" · ")}</span><b>${x.price}</b></span>
      </button>`; })}
    </div>
    ${!s.loading && !list.length && html`<${Empty} icon="tool" title="Aucun service pour l'instant" text="Comptable, avocat, architecte, développeur… proposez vos compétences aux membres." />`}
  </div>`;
}
function ServSheet({ x }) {
  const d = x.details || {}, mine = x.author === uid();
  return html`<${Sheet}><div class="col" style="gap:12px">
    <span class="row"><${Avatar} p=${x.a} size=${44} /><span class="grow"><b>${fullName(x.a)}</b><${Verified} s=${14} /><br /><span class="tiny muted">${jobLine(x.a)}</span></span></span>
    <span class="pill pill-gold" style="align-self:flex-start">${x.cat}</span>
    <h2 style="font-size:20px;line-height:1.25">${x.title}</h2>
    <b style="font-family:var(--f-head);font-size:20px">${x.price}</b>
    <${Gallery} pics=${servPics(x)} />
    <p style="line-height:1.6;white-space:pre-wrap">${x.description}</p>
    <${Rows} rows=${[["Zone", x.zone]].concat(ofRows(["mode", "dispo", "annees"], d)).filter(r => r[1])} />
    ${!mine ? html`<button class="btn btn-ink btn-block" onClick=${() => { UI.sheet = null; openChat(x.author); }}><${Icon} n="chat" s=${17} />Contacter</button>`
      : html`<span class="row" style="gap:8px"><button class="btn btn-line grow" onClick=${() => { UI.sheet = null; push("servForm", { edit: x }); }}><${Icon} n="edit" s=${16} />Modifier</button><button class="btn btn-danger grow" onClick=${() => openSheet("confirm", { title: "Retirer ce service ?", text: "Il ne sera plus visible par les membres.", ok: "Retirer", fn: async () => { await q(sb.from("services").delete().eq("id", x.id)); } })}>Retirer</button></span>`}
  </div><//>`;
}
function ServForm({ edit }) {
  const e0 = edit || {}, d0 = e0.details || {};
  const pm0 = d0.pmode || (/devis/i.test(e0.price || "Sur devis") ? "devis" : /partir/i.test(e0.price || "") ? "des" : e0.price ? "fixe" : "devis");
  const [f, setF] = useState({ cat: e0.cat || "", title: e0.title || "", description: e0.description || "", zone: e0.zone || "", pnum: d0.pnum || numOnly(e0.price) });
  const [d, setD] = useState(Object.assign({}, d0, { pmode: pm0 }));
  const [pics, setPics] = useState(servPics(e0).map(u => ({ url: u })));
  const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const set = k => e => setF(Object.assign({}, f, { [k]: e.target.value }));
  const setd = (k, v) => setD(Object.assign({}, d, { [k]: v }));
  const submit = async () => {
    if (!f.title.trim() || !f.cat.trim() || !f.description.trim()) { setErr("Choisissez le domaine, puis renseignez le titre et la description."); return; }
    if (d.pmode !== "devis" && !(+f.pnum > 0)) { setErr("Indiquez votre tarif, ou choisissez « Sur devis »."); return; }
    setBusy(true);
    try {
      const photos = await savePics("deals", pics, "service");
      const price = d.pmode === "devis" ? "Sur devis" : (d.pmode === "des" ? "À partir de " : "") + fmt(+f.pnum);
      const row = { cat: f.cat.trim(), title: f.title.trim(), description: f.description.trim(), zone: f.zone.trim() || "À préciser", price, photos, details: Object.assign({}, d, { pnum: f.pnum }) };
      if (edit) await q(sb.from("services").update(row).eq("id", edit.id)); else await q(sb.from("services").insert(Object.assign({ author: uid() }, row)));
      UI.stack = []; UI.opp = "services"; UI.tab = "opps"; refresh(); toast(edit ? "Service modifié." : "Votre service est en ligne.");
    } catch (e) { fail(e); }
    setBusy(false);
  };
  return html`<div class="overlay"><${OvHead} title=${edit ? "Modifier mon service" : "Proposer un service"} />
    <div class="ov-body col" style="gap:14px">
      <${Field} label="Domaine" req><select id="sf-cat" class="input" value=${f.cat} onChange=${set("cat")}><option value="">Choisir…</option>${SERV_CATS.concat(f.cat && !SERV_CATS.includes(f.cat) ? [f.cat] : []).map(c => html`<option key=${c} value=${c}>${c}</option>`)}</select><//>
      <${Field} label="Titre du service" req><input id="sf-title" class="input" value=${f.title} onInput=${set("title")} placeholder="Ex. Tenue de comptabilité pour PME" /><//>
      <${Field} label="Description" req><textarea id="sf-desc" class="input" value=${f.description} onInput=${set("description")} placeholder="Ce que vous proposez, pour qui, comment vous travaillez…"></textarea><//>
      <${Field} label="Tarif" req><div class="seg">${[["des", "À partir de"], ["fixe", "Prix fixe"], ["devis", "Sur devis"]].map(([k, l]) => html`<button type="button" key=${k} class=${d.pmode === k ? "on" : ""} onClick=${() => setd("pmode", k)}>${l}</button>`)}</div>
        ${d.pmode !== "devis" && html`<input id="sf-price" class="input" style="margin-top:8px" inputmode="numeric" value=${f.pnum} onInput=${e => setF(Object.assign({}, f, { pnum: numOnly(e.target.value) }))} placeholder="Montant en FCFA, ex. 50000" />`}<//>
      <${OppField} k="mode" d=${d} set=${setd} />
      <div class="pf-grid"><${Field} label="Zone d'intervention"><input id="sf-zone" class="input" value=${f.zone} onInput=${set("zone")} placeholder="Abidjan et environs" /><//><${OppField} k="annees" d=${d} set=${setd} /></div>
      <${OppField} k="dispo" d=${d} set=${setd} wide />
      <${PhotoPicker} id="sf-photo" pics=${pics} setPics=${setPics} hint="Facultatif : vos réalisations, votre équipe, votre local." />
      ${err && html`<span class="err-msg">${err}</span>`}
      <${Busy} on=${busy} onClick=${submit}>${edit ? "Enregistrer les modifications" : "Publier mon service"}<//>
    </div></div>`;
}

/* ===== Affaires : immobilier, véhicules, matériel, partenariats ===== */
const DEAL_IMG = { Immobilier: "immo", "Véhicule": "voiture", "Matériel": "ordinateur", Partenariat: "outils" };
const dealPics = x => [x.photo_url].concat(x.photos || []).filter(Boolean);
function dealLine(x) {
  const d = x.details || {}, n = (v, s, p) => v ? v + " " + (+v > 1 ? p : s) : "";
  const parts = x.cat === "Immobilier" ? [d.bien, n(d.pieces, "pièce", "pièces"), d.superficie && ofVal("superficie", d.superficie)]
    : x.cat === "Véhicule" ? [d.annee, d.km && ofVal("km", d.km), d.carburant, d.boite]
    : x.cat === "Matériel" ? [d.mtype, d.etat, d.qte && "Qté " + d.qte]
    : [d.recherche && "Recherche : " + d.recherche.toLowerCase(), d.psecteur];
  return parts.filter(Boolean).join(" · ");
}
function dealTag(x) { const d = x.details || {}; return x.cat === "Immobilier" && d.transaction ? (d.transaction === "Location" ? "À louer" : "À vendre") : x.cat; }
function Deals() {
  const [c, setC] = useState("Tout"); const [t, setT] = useState("");
  const d = useData("deals", () => q(sb.from("deals").select("*, a:profiles!deals_author_fkey(" + PROFILE_COLS + ")").order("created_at", { ascending: false }).limit(200)));
  const sub = c === "Immobilier" ? ["Vente", "Location"] : c === "Partenariat" ? OF.recherche.o : c === "Véhicule" || c === "Matériel" ? OF.etat.o : [];
  const key = c === "Immobilier" ? "transaction" : c === "Partenariat" ? "recherche" : "etat";
  const list = (d.data || []).filter(x => (c === "Tout" || x.cat === c) && (!t || (x.details || {})[key] === t));
  return html`<div>
    <div class="row" style="justify-content:space-between;margin:18px 0 10px"><span><h2 style="font-size:20px">Affaires</h2><span class="tiny muted">Biens, véhicules, matériel, partenariats</span></span><button class="btn btn-gold btn-sm" onClick=${() => push("dealForm", { cat: c !== "Tout" ? c : "" })}><${Icon} n="plus" s=${17} w=${2.6} />Publier</button></div>
    <div class="chips">${["Tout"].concat(DEAL_CATS).map(x => html`<button key=${x} class=${"chip" + (x === c ? " on" : "")} onClick=${() => { setC(x); setT(""); }}>${x}</button>`)}</div>
    ${sub.length > 0 && html`<div class="chips" style="margin-top:6px">${sub.map(x => html`<button key=${x} class=${"chip" + (x === t ? " on" : "")} style="font-size:13px" onClick=${() => setT(t === x ? "" : x)}>${c === "Immobilier" ? (x === "Vente" ? "À vendre" : "À louer") : x}</button>`)}</div>`}
    ${d.loading && !d.data && html`<${Loading} />`}
    <div class="pgrid" style="margin-top:10px">
      ${list.map(x => { const pics = dealPics(x); return html`<button key=${x.id} class="card col" style="padding:8px;gap:7px;text-align:left" onClick=${() => openSheet("dealView", { x })}>
        <span class="deal-img" style=${pics.length ? "padding:0" : ""}>${pics.length ? html`<img src=${pics[0]} alt="" style="width:100%;height:100%;object-fit:cover" loading="lazy" />` : html`<img src=${IMG[DEAL_IMG[x.cat]] || IMG.immo} alt="" />`}</span>
        <span class="row" style="gap:6px;flex-wrap:wrap"><span class="pill pill-grey">${dealTag(x)}</span>${pics.length > 1 && html`<span class="tiny muted">${pics.length} photos</span>`}</span>
        <b style="font-size:13.5px;line-height:1.3;padding:0 2px">${x.title}</b>
        ${dealLine(x) && html`<span class="tiny" style="padding:0 2px;color:#5B4612;line-height:1.4">${dealLine(x)}</span>`}
        <span class="tiny muted" style="padding:0 2px">${x.place} · ${fullName(x.a)}</span>
        ${x.price && html`<b style="font-family:var(--f-head);padding:0 2px">${x.price}</b>`}
      </button>`; })}
    </div>
    ${!d.loading && !list.length && html`<${Empty} icon="brief" title="Aucune affaire dans cette catégorie" text="Terrain, véhicule, matériel ou partenariat : publiez la première annonce." />`}
  </div>`;
}
function DealSheet({ x }) {
  const d = x.details || {}, mine = x.author === uid();
  return html`<${Sheet}><div class="col" style="gap:12px">
    <${Gallery} pics=${dealPics(x)} fallback=${IMG[DEAL_IMG[x.cat]] || IMG.immo} />
    <span class="row" style="gap:6px"><span class="pill pill-gold">${x.cat}</span>${x.cat === "Immobilier" && d.transaction && html`<span class="pill pill-grey">${dealTag(x)}</span>`}</span>
    <h2 style="font-size:20px;line-height:1.25">${x.title}</h2>
    ${x.price && html`<b style="font-family:var(--f-head);font-size:21px">${x.price}</b>`}
    <span class="row small muted" style="gap:5px"><${Icon} n="pin" s=${15} c="#8E6A1C" />${[d.quartier, x.place].filter(Boolean).join(", ")}</span>
    <${Rows} rows=${ofRows((DEAL_F[x.cat] || []).filter(k => !["quartier", "offre"].includes(k)), d)} />
    ${d.desc && html`<p style="line-height:1.6;white-space:pre-wrap">${d.desc}</p>`}
    ${d.offre && html`<div class="card" style="background:var(--gold-soft);border:0"><b class="small">Ce qui est offert en retour</b><p class="small" style="line-height:1.55;margin-top:4px;white-space:pre-wrap">${d.offre}</p></div>`}
    <div class="row small muted"><${Avatar} p=${x.a} size=${30} />Publiée par ${fullName(x.a)} · ${ago(x.created_at)}</div>
    ${!mine ? html`<button class="btn btn-ink btn-block" onClick=${() => { UI.sheet = null; openChat(x.author); }}><${Icon} n="chat" s=${17} />Contacter</button>`
      : html`<span class="row" style="gap:8px"><button class="btn btn-line grow" onClick=${() => { UI.sheet = null; push("dealForm", { edit: x }); }}><${Icon} n="edit" s=${16} />Modifier</button><button class="btn btn-danger grow" onClick=${() => openSheet("confirm", { title: "Retirer cette annonce ?", text: "Elle ne sera plus visible.", ok: "Retirer", fn: async () => { await q(sb.from("deals").delete().eq("id", x.id)); } })}>Retirer</button></span>`}
  </div><//>`;
}
function DealForm({ edit, cat }) {
  const e0 = edit || {}, d0 = e0.details || {};
  const [c, setC] = useState(e0.cat || cat || "Immobilier");
  const [f, setF] = useState({ title: e0.title || "", place: e0.place || "", pnum: d0.pnum || numOnly(e0.price), desc: d0.desc || "" });
  const [d, setD] = useState(Object.assign({}, d0));
  const [pics, setPics] = useState(dealPics(e0).map(u => ({ url: u })));
  const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const set = k => e => setF(Object.assign({}, f, { [k]: e.target.value }));
  const setd = (k, v) => setD(Object.assign({}, d, { [k]: v }));
  const keys = DEAL_F[c], part = c === "Partenariat", loc = c === "Immobilier" && d.transaction === "Location";
  const submit = async () => {
    if (!f.title.trim() || !f.place.trim()) { setErr("Renseignez le titre et le lieu."); return; }
    const miss = keys.find(k => OF[k].req && !d[k]); if (miss) { setErr("Choisissez : " + OF[miss].l.toLowerCase() + "."); return; }
    if (part && !f.desc.trim()) { setErr("Présentez votre projet en quelques lignes."); return; }
    setBusy(true);
    try {
      const urls = await savePics("deals", pics, "affaire");
      const details = { desc: f.desc.trim(), pnum: f.pnum }; keys.forEach(k => { if (d[k] !== undefined && d[k] !== "") details[k] = d[k]; });
      const price = part ? (d.apport ? "Apport : " + d.apport : "") : +f.pnum > 0 ? fmt(+f.pnum) + (loc ? " / mois" : "") : "Prix à débattre";
      const row = { cat: c, title: f.title.trim(), price, place: f.place.trim(), photo_url: urls[0] || "", photos: urls.slice(1), details };
      if (edit) await q(sb.from("deals").update(row).eq("id", edit.id)); else await q(sb.from("deals").insert(Object.assign({ author: uid() }, row)));
      UI.stack = []; UI.opp = "deals"; UI.tab = "opps"; refresh(); toast(edit ? "Annonce modifiée." : "Votre annonce est en ligne.");
    } catch (e) { fail(e); }
    setBusy(false);
  };
  const ph = { Immobilier: "Ex. Villa 5 pièces avec jardin à Cocody", "Véhicule": "Ex. Toyota Corolla 2018 très propre", "Matériel": "Ex. Lot de 10 ordinateurs portables HP", Partenariat: "Ex. Recherche investisseur pour unité de transformation de manioc" }[c];
  return html`<div class="overlay"><${OvHead} title=${edit ? "Modifier l'annonce" : "Publier une affaire"} />
    <div class="ov-body col" style="gap:14px">
      <${Field} label="Catégorie"><div class="chips" style="margin:0;padding:0;flex-wrap:wrap">${DEAL_CATS.map(x => html`<button key=${x} class=${"chip" + (c === x ? " on" : "")} onClick=${() => setC(x)}>${x}</button>`)}</div><//>
      <${Field} label="Titre" req><input id="df-title" class="input" value=${f.title} onInput=${set("title")} placeholder=${ph} /><//>
      <div class="card col" style="gap:12px;background:var(--soft);border:0">
        <b>${part ? "Le partenariat" : c === "Immobilier" ? "Le bien" : c === "Véhicule" ? "Le véhicule" : "Le matériel"}</b>
        <div class="pf-grid">${keys.map(k => html`<${OppField} key=${c + k} k=${k} d=${d} set=${setd} />`)}</div>
      </div>
      ${!part && html`<${Field} label=${loc ? "Loyer par mois (FCFA)" : "Prix (FCFA)"} hint="Laissez vide pour « Prix à débattre »."><input id="df-price" class="input" inputmode="numeric" value=${f.pnum} onInput=${e => setF(Object.assign({}, f, { pnum: numOnly(e.target.value) }))} placeholder=${loc ? "Ex. 350000" : "Ex. 7500000"} /><//>`}
      <${Field} label=${c === "Immobilier" ? "Commune" : "Lieu"} req><input id="df-place" class="input" value=${f.place} onInput=${set("place")} placeholder="Ex. Bingerville" /><//>
      <${Field} label=${part ? "Présentation du projet" : "Description"} req=${part}><textarea id="df-desc" class="input" value=${f.desc} onInput=${set("desc")} placeholder=${part ? "Votre activité, où vous en êtes, ce que vous voulez réaliser…" : "Tous les détails utiles…"}></textarea><//>
      ${!part ? html`<${PhotoPicker} id="df-photo" pics=${pics} setPics=${setPics} hint="La première photo sert de photo principale." />` : html`<${PhotoPicker} id="df-photo" pics=${pics} setPics=${setPics} max=${3} hint="Facultatif : logo, produits, local." />`}
      ${err && html`<span class="err-msg">${err}</span>`}
      <${Busy} on=${busy} onClick=${submit}>${edit ? "Enregistrer les modifications" : "Publier l'annonce"}<//>
    </div></div>`;
}

/* ===== Candidature détaillée ===== */
const AF_SITU = ["En poste", "En recherche d'emploi", "Étudiant(e)", "Indépendant(e)"];
const AF_EXP = ["Moins d'1 an", "1 à 2 ans", "3 à 5 ans", "6 à 10 ans", "Plus de 10 ans"];
const AF_DISPO = ["Immédiate", "Sous 1 mois", "Sous 3 mois", "À une date précise"];
const AF_LANG = ["Français", "Anglais", "Espagnol", "Arabe", "Autre"];
/* Le candidat atteint-il le niveau et l'expérience demandés ? */
function appMatch(d, jd) {
  if (!jd || (!jd.niveau && !jd.exp)) return null;
  const nOk = !jd.niveau || OF.niveau.o.indexOf(d.diplome) >= OF.niveau.o.indexOf(jd.niveau);
  const need = { "Débutant accepté": 0, "1 à 2 ans": 1, "3 à 5 ans": 2, "Plus de 5 ans": 3 }[jd.exp] || 0;
  const eOk = !jd.exp || AF_EXP.indexOf(d.exp) >= need;
  return nOk && eOk;
}
function ApplyForm({ j }) {
  const me = S.me || {};
  const [d, setD] = useState({ tel: me.tel || me.whatsapp || "", mail: me.mail || "", commune: me.ville || "", situation: "", poste: [me.profession, me.entreprise].filter(Boolean).join(" · "), exp: "", diplome: "", intitule: "", ecole: "", competences: "", langues: ["Français"], permis: "", dispo: "", dispo_date: "", pretentions: "" });
  const [msg, setMsg] = useState("");
  const [cv, setCv] = useState(null);
  const [lt, setLt] = useState(null);
  const [ph, setPh] = useState(null); const [phPrev, setPhPrev] = useState("");
  const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const set = k => e => setD(Object.assign({}, d, { [k]: e.target.value }));
  const pick = (k, v) => setD(Object.assign({}, d, { [k]: d[k] === v ? "" : v }));
  const togL = v => setD(Object.assign({}, d, { langues: d.langues.includes(v) ? d.langues.filter(x => x !== v) : d.langues.concat([v]) }));
  const chips = (k, opts) => html`<div class="row" style="gap:8px;flex-wrap:wrap">${opts.map(o => html`<button type="button" key=${o} id=${"af-" + k + "-" + o.replace(/\W+/g, "")} class=${"chip" + (d[k] === o ? " on" : "")} style="margin:0" onClick=${() => pick(k, o)}>${o}</button>`)}</div>`;
  const send = async () => {
    if (!d.situation || !d.exp || !d.diplome || !d.dispo) { setErr("Indiquez votre situation, vos années d'expérience, votre plus haut diplôme et votre disponibilité."); return; }
    if (d.dispo === "À une date précise" && !d.dispo_date) { setErr("Indiquez la date à laquelle vous êtes disponible."); return; }
    if (!cv) { setErr("Joignez votre CV (Word, PDF ou photo)."); return; }
    setBusy(true);
    try {
      const cv_path = await uploadDoc("cvs", cv, "cv");
      const letter_path = lt ? await uploadDoc("cvs", lt, "lettre") : "";
      const photo_path = ph ? await uploadFile("cvs", ph, "photo") : "";
      const details = {}; Object.keys(d).forEach(k => { const v = d[k]; if (Array.isArray(v) ? v.length : String(v).trim()) details[k] = Array.isArray(v) ? v : String(v).trim(); });
      await q(sb.from("applications").insert({ job_id: j.id, applicant: uid(), message: msg.trim(), cv_path, letter_path, photo_path, details }));
      delete CACHE["my-apps"]; back(); refresh(); toast("Candidature envoyée à " + j.company + ".");
    } catch (e) { fail(e); }
    setBusy(false);
  };
  const jd = j.details || {};
  return html`<div class="overlay"><${OvHead} title=${"Postuler · " + j.company} />
    <div class="ov-body col" style="gap:14px">
      <div class="card col" style="gap:6px;background:var(--gold-soft);border:0"><b>${j.title}</b><span class="small" style="color:#5B4612">${[j.contract, j.place, jd.niveau && "Niveau : " + jd.niveau, jd.exp && "Expérience : " + jd.exp].filter(Boolean).join(" · ")}</span></div>
      <div class="row card"><${Avatar} p=${me} size=${42} /><span class="grow"><b>${fullName(me)}</b><br /><span class="small muted">Votre profil et votre photo de profil sont joints à la candidature</span></span></div>
      <b class="kind-tag">Vos coordonnées</b>
      <div class="pf-grid"><${Field} label="Téléphone"><input id="af-tel" class="input" inputmode="tel" value=${d.tel} onInput=${set("tel")} /><//><${Field} label="E-mail"><input id="af-mail" class="input" type="email" value=${d.mail} onInput=${set("mail")} /><//></div>
      <${Field} label="Commune de résidence"><input id="af-commune" class="input" value=${d.commune} onInput=${set("commune")} placeholder="Ex. Yopougon" /><//>
      <b class="kind-tag" style="margin-top:6px">Situation et expérience</b>
      <${Field} label="Situation actuelle" req>${chips("situation", AF_SITU)}<//>
      <${Field} label="Poste actuel ou dernier poste"><input id="af-poste" class="input" value=${d.poste} onInput=${set("poste")} placeholder="Ex. Comptable · Cabinet KPMG" /><//>
      <${Field} label="Années d'expérience" req>${chips("exp", AF_EXP)}<//>
      <b class="kind-tag" style="margin-top:6px">Formation</b>
      <${Field} label="Plus haut diplôme" req>${chips("diplome", OF.niveau.o)}<//>
      <div class="pf-grid"><${Field} label="Intitulé du diplôme"><input id="af-intitule" class="input" value=${d.intitule} onInput=${set("intitule")} placeholder="Ex. Licence en comptabilité" /><//><${Field} label="Établissement"><input id="af-ecole" class="input" value=${d.ecole} onInput=${set("ecole")} placeholder="Facultatif" /><//></div>
      <b class="kind-tag" style="margin-top:6px">Compétences</b>
      <${Field} label="Compétences principales"><input id="af-comp" class="input" value=${d.competences} onInput=${set("competences")} placeholder="Ex. Excel, Sage, fiscalité" /><//>
      <${Field} label="Langues parlées"><div class="row" style="gap:8px;flex-wrap:wrap">${AF_LANG.map(o => html`<button type="button" key=${o} class=${"chip" + (d.langues.includes(o) ? " on" : "")} style="margin:0" onClick=${() => togL(o)}>${o}</button>`)}</div><//>
      <${Field} label="Permis de conduire">${chips("permis", ["Oui", "Non"])}<//>
      <b class="kind-tag" style="margin-top:6px">Disponibilité</b>
      <${Field} label="Disponible" req>${chips("dispo", AF_DISPO)}<//>
      ${d.dispo === "À une date précise" && html`<${Field} label="À partir du"><input id="af-date" class="input" type="date" value=${d.dispo_date} onInput=${set("dispo_date")} /><//>`}
      <${Field} label="Prétentions salariales" hint="Facultatif."><input id="af-pret" class="input" value=${d.pretentions} onInput=${set("pretentions")} placeholder="Ex. 400 000 F par mois" /><//>
      <b class="kind-tag" style="margin-top:6px">Documents</b>
      <${Field} label="CV" req><${DocUpload} id="af-cv" label="Joindre mon CV" file=${cv} onFile=${setCv} /><//>
      <${Field} label="Lettre de motivation" hint="Facultatif."><${DocUpload} id="af-lt" label="Joindre ma lettre" file=${lt} onFile=${setLt} /><//>
      <${Field} label="Photo professionnelle" hint="Facultatif : photo de type identité, en buste, sur fond neutre."><${Upload} id="af-photo" icon="camera" label="Ajouter une photo" sub="Sinon, votre photo de profil est utilisée" preview=${phPrev} max=${900} onFile=${(b, u) => { setPh(b); setPhPrev(u); }} /><//>
      <${Field} label="Message de motivation"><textarea id="apply-msg" class="input" value=${msg} onInput=${e => setMsg(e.target.value)} placeholder="Pourquoi ce poste vous intéresse et ce que vous apporterez…"></textarea><//>
      ${err && html`<span class="err-msg">${err}</span>`}
      <${Busy} on=${busy} onClick=${send}>Envoyer ma candidature<//>
    </div></div>`;
}
/* Fiche d'une candidature reçue (recruteur) */
function AppCard({ a, j }) {
  const d = a.details || {}, m = appMatch(d, j.details);
  const [ph, setPh] = useState("");
  useEffect(() => { if (a.photo_path) signedUrl("cvs", a.photo_path).then(setPh, () => {}); }, [a.photo_path]);
  const open = async path => { try { window.open(await signedUrl("cvs", path), "_blank", "noopener"); } catch (e) { fail(e); } };
  const rows = [["Situation", d.situation], ["Poste actuel / dernier poste", d.poste], ["Expérience", d.exp], ["Diplôme", [d.diplome, d.intitule].filter(Boolean).join(" · ")], ["Établissement", d.ecole], ["Compétences", d.competences], ["Langues", (d.langues || []).join(", ")], ["Permis", d.permis], ["Disponibilité", d.dispo === "À une date précise" && d.dispo_date ? "À partir du " + d.dispo_date.split("-").reverse().join("/") : d.dispo], ["Prétentions", d.pretentions], ["Commune", d.commune], ["Téléphone", d.tel], ["E-mail", d.mail]].filter(r => r[1]);
  return html`<div class="card col" style="gap:10px">
    <span class="row">${ph ? html`<img src=${ph} alt="" style="width:46px;height:46px;border-radius:14px;object-fit:cover" />` : html`<${Avatar} p=${a.a} size=${46} />`}<span class="grow" style="min-width:0"><b>${fullName(a.a)}</b><br /><span class="tiny muted">${jobLine(a.a)} · ${ago(a.created_at)}</span></span></span>
    ${m !== null && html`<span class=${"pill " + (m ? "pill-ok" : "pill-grey")} style="align-self:flex-start">${m ? html`<${Icon} n="check" s=${13} w=${3} />Correspond au niveau demandé` : "En dessous du niveau demandé"}</span>`}
    ${rows.length > 0 && html`<div class="specs" style="margin:0;border-color:var(--line)"><dl>${rows.map(([l, v]) => html`<div key=${l}><dt>${l}</dt><dd>${v}</dd></div>`)}</dl></div>`}
    ${a.message && html`<p class="small" style="line-height:1.5;white-space:pre-wrap">${a.message}</p>`}
    <span class="row" style="gap:8px;flex-wrap:wrap">${a.cv_path && html`<button class="btn btn-line btn-sm grow" onClick=${() => open(a.cv_path)}><${Icon} n="file" s=${16} />Voir le CV</button>`}${a.letter_path && html`<button class="btn btn-line btn-sm grow" onClick=${() => open(a.letter_path)}><${Icon} n="file" s=${16} />Voir la lettre</button>`}<button class="btn btn-ink btn-sm grow" onClick=${() => { UI.sheet = null; openChat(a.applicant); }}>Écrire</button></span>
  </div>`;
}

/* ===== Événements : agenda (date, lieu, participants, rappel la veille) ===== */
const EV_KINDS = ["Conférence", "Séminaire", "Formation", "Réseautage", "Culte & veillée", "Concert", "Autre"];
const EV_SEL = "*, a:profiles!events_author_fkey(" + PROFILE_COLS + "), event_attendees(user_id)";
const MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
const MOIS_C = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
const JOURS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
function hm(d) { const x = new Date(d); return String(x.getHours()).padStart(2, "0") + "h" + String(x.getMinutes()).padStart(2, "0"); }
function evDay(d) { const x = new Date(d); const j = JOURS[x.getDay()]; return j[0].toUpperCase() + j.slice(1) + " " + x.getDate() + " " + MOIS[x.getMonth()] + (x.getFullYear() !== new Date().getFullYear() ? " " + x.getFullYear() : ""); }
function evTime(x) { return hm(x.starts_at) + (x.ends_at ? " – " + (new Date(x.ends_at).toDateString() === new Date(x.starts_at).toDateString() ? hm(x.ends_at) : evDay(x.ends_at) + " " + hm(x.ends_at)) : ""); }
function evPlace(x) { return x.mode === "online" ? "En ligne" : [x.place, x.city].filter(Boolean).join(", "); }
function evPast(x) { return new Date(x.ends_at || x.starts_at).getTime() < Date.now(); }
function evGoing(x) { return (x.event_attendees || []).some(a => a.user_id === uid()); }
function evCount(x) { return (x.event_attendees || []).length; }
function evFull(x) { return !!x.capacity && evCount(x) >= x.capacity; }
function EvDate({ d, big }) {
  const x = new Date(d);
  return html`<span class=${"ev-date" + (big ? " big" : "")}><b>${x.getDate()}</b><span>${MOIS_C[x.getMonth()]}</span></span>`;
}
async function evToggle(x) {
  try {
    if (evGoing(x)) { await q(sb.from("event_attendees").delete().eq("event_id", x.id).eq("user_id", uid())); toast("Vous ne participez plus à cet événement."); }
    else { await q(sb.from("event_attendees").insert({ event_id: x.id, user_id: uid() })); toast("C'est noté ! Vous recevrez un rappel la veille."); }
    for (const k in CACHE) if (/^ev/.test(k) || k === "posts") delete CACHE[k];
    refresh();
  } catch (e) { fail(e); }
}
function evIcs(x) {
  const z = d => new Date(d).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const esc = s => String(s || "").replace(/([,;\\])/g, "\\$1").replace(/\n/g, "\\n");
  const end = x.ends_at || new Date(new Date(x.starts_at).getTime() + 2 * 3600e3).toISOString();
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Force Chretienne//FR", "BEGIN:VEVENT", "UID:" + x.id + "@forcechretienne.com", "DTSTAMP:" + z(new Date()), "DTSTART:" + z(x.starts_at), "DTEND:" + z(end),
    "SUMMARY:" + esc(x.title), "LOCATION:" + esc(x.mode === "online" ? x.online_url : evPlace(x)), "DESCRIPTION:" + esc(x.description), "BEGIN:VALARM", "TRIGGER:-PT2H", "ACTION:DISPLAY", "DESCRIPTION:" + esc(x.title), "END:VALARM", "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" })); a.download = "evenement.ics"; document.body.appendChild(a); a.click(); a.remove();
}
function EventCard({ x }) {
  const going = evGoing(x), n = evCount(x), past = evPast(x);
  return html`<button class="card ev-card" onClick=${() => push("event", { id: x.id })}>
    <${EvDate} d=${x.starts_at} />
    <span class="grow col" style="gap:5px;min-width:0;text-align:left">
      <span class="row" style="gap:6px;flex-wrap:wrap"><span class="pill pill-gold">${x.kind}</span>${going && !past && html`<span class="pill pill-ok">Vous participez</span>`}${past && html`<span class="pill pill-grey">Passé</span>`}${!past && evFull(x) && !going && html`<span class="pill pill-grey">Complet</span>`}</span>
      <b style="font-size:15px;line-height:1.3">${x.title}</b>
      <span class="tiny muted">${evDay(x.starts_at)} · ${evTime(x)}</span>
      <span class="row tiny" style="gap:5px;color:#5B4612"><${Icon} n=${x.mode === "online" ? "eye" : "pin"} s=${14} c="#8E6A1C" />${evPlace(x) || "Lieu à préciser"}</span>
      <span class="tiny muted">${n} participant${n > 1 ? "s" : ""}${x.capacity ? " · " + x.capacity + " places" : ""}</span>
    </span>
    ${x.image_url && html`<img class="ev-thumb" src=${x.image_url} alt="" loading="lazy" />`}
  </button>`;
}
function Events() {
  const [seg, setSeg0] = useState(UI.evSeg || "next");
  const setSeg = v => { UI.evSeg = v; setSeg0(v); };
  const [k, setK] = useState("Tout"); const [city, setCity] = useState("");
  const d = useData("ev-list", () => q(sb.from("events").select(EV_SEL).order("starts_at").limit(400)));
  const all = d.data || [];
  const next = all.filter(x => !evPast(x));
  const mine = all.filter(x => x.author === uid() || evGoing(x)).sort((a, b) => evPast(a) - evPast(b) || (evPast(a) ? new Date(b.starts_at) - new Date(a.starts_at) : new Date(a.starts_at) - new Date(b.starts_at)));
  const cities = [...new Set(next.map(x => x.mode === "online" ? "En ligne" : x.city).filter(Boolean))].sort();
  const list = seg === "mine" ? mine : next.filter(x => (k === "Tout" || x.kind === k) && (!city || (city === "En ligne" ? x.mode === "online" : x.city === city)));
  return html`<div>
    <div class="row" style="justify-content:space-between;margin:18px 0 10px"><span><h2 style="font-size:20px">Événements</h2><span class="tiny muted">Conférences, séminaires, rencontres, cultes</span></span><button class="btn btn-gold btn-sm" onClick=${() => push("eventForm")}><${Icon} n="plus" s=${17} w=${2.6} />Créer</button></div>
    <div class="seg" style="margin-bottom:10px"><button class=${seg === "next" ? "on" : ""} onClick=${() => setSeg("next")}>À venir</button><button class=${seg === "mine" ? "on" : ""} onClick=${() => setSeg("mine")}>Mes événements${mine.filter(x => !evPast(x)).length ? " (" + mine.filter(x => !evPast(x)).length + ")" : ""}</button></div>
    ${seg === "next" && html`<div class="chips">${["Tout"].concat(EV_KINDS).map(x => html`<button key=${x} class=${"chip" + (x === k ? " on" : "")} onClick=${() => setK(x)}>${x}</button>`)}</div>
      ${cities.length > 1 && html`<div class="chips" style="margin-top:6px">${cities.map(x => html`<button key=${x} class=${"chip" + (x === city ? " on" : "")} style="font-size:13px" onClick=${() => setCity(city === x ? "" : x)}><${Icon} n="pin" s=${13} />${x}</button>`)}</div>`}`}
    ${d.loading && !d.data && html`<${Loading} />`}
    <div class="ev-list">${list.map(x => html`<${EventCard} key=${x.id} x=${x} />`)}</div>
    ${!d.loading && !list.length && (seg === "mine"
      ? html`<${Empty} icon="calendar" title="Aucun événement pour vous" text="Les événements que vous créez ou auxquels vous participez apparaîtront ici."><button class="btn btn-gold" onClick=${() => setSeg("next")}>Voir les événements à venir</button><//>`
      : html`<${Empty} icon="calendar" title=${all.length ? "Aucun événement avec ces filtres" : "Aucun événement à venir"} text="Conférence, séminaire, rencontre ou culte : annoncez le prochain événement à la communauté."><button class="btn btn-gold" onClick=${() => push("eventForm")}>Créer un événement</button><//>`)}
  </div>`;
}
function EventView({ id }) {
  const d = useData("ev:" + id, () => q(sb.from("events").select("*, a:profiles!events_author_fkey(" + PROFILE_COLS + "), event_attendees(user_id, created_at, p:profiles!event_attendees_user_id_fkey(" + PROFILE_COLS + "))").eq("id", id).maybeSingle()));
  const x = d.data;
  if (d.loading && !x) return html`<div class="overlay"><${OvHead} title="Événement" /><${Loading} /></div>`;
  if (!x) return html`<div class="overlay"><${OvHead} title="Événement" /><div class="ov-body"><${Empty} icon="calendar" title="Événement introuvable" text="Il a peut-être été annulé par son organisateur." /></div></div>`;
  const mine = x.author === uid(), going = evGoing(x), past = evPast(x), n = evCount(x), full = evFull(x);
  const del = () => openSheet("confirm", { title: "Supprimer cet événement ?", text: n ? "Les " + n + " participant" + (n > 1 ? "s seront prévenus" : " sera prévenu") + " de l'annulation." : "Il disparaîtra de l'agenda et du fil.", ok: "Supprimer", fn: async () => { await q(sb.from("events").delete().eq("id", x.id)); for (const k in CACHE) if (/^ev/.test(k) || k === "posts") delete CACHE[k]; UI.stack = []; UI.opp = "events"; UI.tab = "opps"; toast("Événement supprimé."); } });
  const share = () => { const t = x.title + "\n" + evDay(x.starts_at) + " · " + evTime(x) + "\n" + evPlace(x) + "\n\n— Événement sur Force Chrétienne"; if (navigator.share) navigator.share({ text: t }).catch(() => {}); else if (navigator.clipboard) navigator.clipboard.writeText(t).then(() => toast("Texte copié.")); };
  const map = x.mode !== "online" && evPlace(x) ? "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(evPlace(x)) : "";
  const people = (x.event_attendees || []).slice().sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
  return html`<div class="overlay wide"><${OvHead} title="Événement" right=${html`<button class="icon-btn" aria-label="Partager l'événement" onClick=${share}><${Icon} n="share" s=${19} /></button>`} />
    <div class="ov-body col" style="gap:14px">
      ${x.image_url && html`<div style="border-radius:18px;overflow:hidden;background:var(--soft)"><img src=${x.image_url} alt=${"Affiche : " + x.title} style="width:100%;display:block;max-height:460px;object-fit:cover" /></div>`}
      <span class="row" style="gap:6px;flex-wrap:wrap"><span class="pill pill-gold">${x.kind}</span>${past && html`<span class="pill pill-grey">Événement passé</span>`}${!past && full && html`<span class="pill pill-grey">Complet</span>`}</span>
      <h1 style="font-size:23px;line-height:1.25">${x.title}</h1>
      <div class="card col" style="gap:12px;background:var(--soft);border:0">
        <div class="row" style="gap:12px;align-items:center"><${EvDate} d=${x.starts_at} big /><span class="col" style="gap:2px"><b>${evDay(x.starts_at)}</b><span class="small muted">${evTime(x)}</span></span></div>
        <div class="row" style="gap:10px;align-items:flex-start"><span class="ev-ic"><${Icon} n=${x.mode === "online" ? "eye" : "pin"} s=${18} c="#8E6A1C" /></span><span class="col grow" style="gap:4px"><b>${x.mode === "online" ? "En ligne" : evPlace(x) || "Lieu à préciser"}</b>
          ${map && html`<a class="link small" href=${map} target="_blank" rel="noopener">Voir sur la carte</a>`}
          ${x.mode === "online" && x.online_url && (going || mine) && html`<a class="link small" href=${x.online_url} target="_blank" rel="noopener">Rejoindre en ligne</a>`}
          ${x.mode === "online" && x.online_url && !going && !mine && html`<span class="tiny muted">Le lien apparaît quand vous participez.</span>`}</span></div>
        <div class="row" style="gap:10px;align-items:center"><span class="ev-ic"><${Icon} n="users" s=${18} c="#8E6A1C" /></span><b>${n} participant${n > 1 ? "s" : ""}${x.capacity ? " sur " + x.capacity + " places" : ""}</b></div>
      </div>
      ${!past && (going
        ? html`<div class="col" style="gap:8px"><div class="demo-note" style="background:var(--ok-soft);color:var(--ok)"><b>Vous participez.</b> Un rappel vous sera envoyé la veille.</div><span class="row" style="gap:8px;flex-wrap:wrap"><button class="btn btn-line grow" onClick=${() => evIcs(x)}><${Icon} n="calendar" s=${17} />Ajouter à mon agenda</button><button class="btn btn-line grow" onClick=${() => evToggle(x)}>Je ne participe plus</button></span></div>`
        : !mine && html`<${Busy} cls="btn btn-gold btn-block" disabled=${full} onClick=${() => evToggle(x)}>${full ? "Complet" : html`<${Icon} n="check" s=${18} />Je participe`}<//>`)}
      ${x.description && html`<div class="col" style="gap:6px"><b>À propos</b><p style="line-height:1.6;white-space:pre-wrap">${x.description}</p></div>`}
      <button class="row card" style="gap:12px;text-align:left" onClick=${() => push("profile", { id: x.author })}><${Avatar} p=${x.a} size=${44} /><span class="grow col" style="gap:2px;min-width:0"><span class="tiny muted">Organisé par</span><b>${fullName(x.a)}</b><span class="tiny muted">${jobLine(x.a)}</span></span></button>
      ${!mine && !past && html`<button class="btn btn-line btn-block" onClick=${() => openChat(x.author)}><${Icon} n="chat" s=${17} />Contacter l'organisateur</button>`}
      ${(mine || isAdmin()) && html`<div class="col" style="gap:10px"><b>Participants (${n})</b>
        ${people.length ? people.map(a => html`<button key=${a.user_id} class="row" style="gap:10px;border:0;background:none;padding:4px 0;text-align:left" onClick=${() => push("profile", { id: a.user_id })}><${Avatar} p=${a.p} size=${36} /><span class="grow col" style="min-width:0"><b class="small">${fullName(a.p)}</b><span class="tiny muted">${jobLine(a.p)}</span></span></button>`) : html`<span class="small muted">Personne pour le moment. Partagez l'événement pour le faire connaître.</span>`}</div>`}
      ${(mine || isAdmin()) && html`<span class="row" style="gap:8px">${mine && html`<button class="btn btn-line grow" onClick=${() => push("eventForm", { edit: x })}><${Icon} n="edit" s=${16} />Modifier</button>`}<button class="btn btn-danger grow" onClick=${del}><${Icon} n="trash" s=${16} />Supprimer</button></span>`}
    </div></div>`;
}
function dIn(d) { const x = new Date(d); return x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0"); }
function tIn(d) { const x = new Date(d); return String(x.getHours()).padStart(2, "0") + ":" + String(x.getMinutes()).padStart(2, "0"); }
function EventForm({ edit }) {
  const e0 = edit || {};
  const [f, setF] = useState({ title: e0.title || "", kind: e0.kind || "Conférence", day: e0.starts_at ? dIn(e0.starts_at) : "", start: e0.starts_at ? tIn(e0.starts_at) : "", end: e0.ends_at ? tIn(e0.ends_at) : "",
    mode: e0.mode || "place", place: e0.place || "", city: e0.city || "", online_url: e0.online_url || "", capacity: e0.capacity ? String(e0.capacity) : "", description: e0.description || "" });
  const [img, setImg] = useState(null); const [prev, setPrev] = useState(e0.image_url || "");
  const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const set = k => e => setF(Object.assign({}, f, { [k]: e.target.value }));
  const setv = (k, v) => setF(Object.assign({}, f, { [k]: v }));
  const submit = async () => {
    setErr("");
    if (f.title.trim().length < 3) { setErr("Donnez un titre à l'événement."); return; }
    if (!f.day || !f.start) { setErr("Indiquez la date et l'heure de début."); return; }
    const starts = new Date(f.day + "T" + f.start);
    if (isNaN(starts)) { setErr("Date ou heure invalide."); return; }
    if (!edit && starts.getTime() < Date.now() - 3600e3) { setErr("La date de l'événement est déjà passée."); return; }
    let ends = null; if (f.end) { ends = new Date(f.day + "T" + f.end); if (ends <= starts) ends = new Date(ends.getTime() + 86400e3); }
    if (f.mode === "place" && !f.place.trim() && !f.city.trim()) { setErr("Indiquez le lieu de l'événement."); return; }
    if (f.mode === "online" && !/^https?:\/\/\S+\.\S+/.test(f.online_url.trim())) { setErr("Collez le lien de la réunion en ligne (Zoom, Meet, YouTube…), commençant par https://"); return; }
    const cap = f.capacity ? parseInt(f.capacity, 10) : null;
    if (f.capacity && (!cap || cap < 1)) { setErr("Le nombre de places doit être un nombre."); return; }
    setBusy(true);
    try {
      const image_url = img ? publicUrl("posts", await uploadFile("posts", img, "evenement")) : prev;
      const row = { title: f.title.trim(), kind: f.kind, starts_at: starts.toISOString(), ends_at: ends ? ends.toISOString() : null, mode: f.mode, place: f.mode === "place" ? f.place.trim() : "", city: f.mode === "place" ? f.city.trim() : "",
        online_url: f.mode === "online" ? f.online_url.trim() : "", capacity: cap, description: f.description.trim(), image_url };
      let id = edit && edit.id;
      if (edit) await q(sb.from("events").update(row).eq("id", edit.id));
      else { const r = await q(sb.from("events").insert(Object.assign({ author: uid() }, row)).select("id").single()); id = r.id; }
      for (const k in CACHE) if (/^ev/.test(k) || k === "posts") delete CACHE[k];
      UI.stack = []; UI.opp = "events"; UI.evSeg = "next"; UI.tab = "opps"; push("event", { id }); refresh();
      toast(edit ? "Événement modifié." + (edit.event_attendees && edit.event_attendees.length ? " Les participants sont prévenus si la date ou le lieu a changé." : "") : "Votre événement est publié dans l'agenda et dans le fil.");
    } catch (e) { fail(e); }
    setBusy(false);
  };
  return html`<div class="overlay"><${OvHead} title=${edit ? "Modifier l'événement" : "Créer un événement"} />
    <div class="ov-body col" style="gap:14px">
      <${Field} label="Type d'événement"><div class="chips" style="margin:0;padding:0;flex-wrap:wrap">${EV_KINDS.map(x => html`<button key=${x} class=${"chip" + (f.kind === x ? " on" : "")} onClick=${() => setv("kind", x)}>${x}</button>`)}</div><//>
      <${Field} label="Titre" req><input id="ev-title" class="input" maxlength="140" value=${f.title} onInput=${set("title")} placeholder="Ex. Petit-déjeuner des entrepreneurs chrétiens" /><//>
      <div class="pf-grid">
        <${Field} label="Date" req><input id="ev-day" type="date" class="input" value=${f.day} onInput=${set("day")} /><//>
        <${Field} label="Heure de début" req><input id="ev-start" type="time" class="input" value=${f.start} onInput=${set("start")} /><//>
        <${Field} label="Heure de fin" hint="Facultatif"><input id="ev-end" type="time" class="input" value=${f.end} onInput=${set("end")} /><//>
        <${Field} label="Nombre de places" hint="Laissez vide si illimité"><input id="ev-cap" class="input" inputmode="numeric" value=${f.capacity} onInput=${e => setv("capacity", e.target.value.replace(/\D/g, ""))} placeholder="Ex. 80" /><//>
      </div>
      <${Field} label="Où ?"><div class="seg"><button class=${f.mode === "place" ? "on" : ""} onClick=${() => setv("mode", "place")}>Sur place</button><button class=${f.mode === "online" ? "on" : ""} onClick=${() => setv("mode", "online")}>En ligne</button></div><//>
      ${f.mode === "place" ? html`<div class="pf-grid">
          <${Field} label="Lieu" req><input id="ev-place" class="input" value=${f.place} onInput=${set("place")} placeholder="Ex. Salle polyvalente, Église …" /><//>
          <${Field} label="Commune / ville"><input id="ev-city" class="input" value=${f.city} onInput=${set("city")} placeholder="Ex. Cocody" /><//>
        </div>`
        : html`<${Field} label="Lien de la réunion" req hint="Visible seulement par les participants."><input id="ev-url" class="input" inputmode="url" value=${f.online_url} onInput=${set("online_url")} placeholder="https://…" /><//>`}
      <${Field} label="Description"><textarea id="ev-desc" class="input" value=${f.description} onInput=${set("description")} placeholder="Programme, intervenants, public visé, tenue, participation aux frais…"></textarea><//>
      ${prev ? html`<div style="position:relative"><img src=${prev} alt="Affiche" style="width:100%;border-radius:16px;display:block;max-height:340px;object-fit:cover" /><button class="icon-btn" aria-label="Retirer l'affiche" style="position:absolute;top:8px;right:8px;background:#fff" onClick=${() => { setImg(null); setPrev(""); }}><${Icon} n="trash" s=${17} /></button></div>`
        : html`<${Upload} id="ev-img" icon="photo" label="Ajouter une affiche" sub="Facultatif · elle s'affiche dans le fil et l'agenda" max=${1400} onFile=${(b, u) => { setImg(b); setPrev(u); }} />`}
      <span class="tiny muted" style="line-height:1.5">L'événement est publié dans l'agenda et dans le fil. Les participants reçoivent un rappel sur leur téléphone la veille.</span>
      ${err && html`<span class="err-msg">${err}</span>`}
      <${Busy} on=${busy} onClick=${submit}>${edit ? "Enregistrer les modifications" : "Publier l'événement"}<//>
    </div></div>`;
}
