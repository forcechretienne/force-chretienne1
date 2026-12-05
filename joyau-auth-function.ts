// Supabase Edge Function « joyau-auth » : comptes vendeurs Joyau sans e-mail.
// - signup : crée un compte vendeur identifié par son numéro WhatsApp (adresse interne <numéro>@joyau.invalid, jamais utilisée pour écrire)
// - reset  : un administrateur remet un mot de passe provisoire à un vendeur
// À déployer SANS « Verify JWT » : les contrôles sont faits ici.
import { createClient } from "npm:@supabase/supabase-js@2.117.0";
const URL_ = Deno.env.get("SUPABASE_URL")!;
const admin = createClient(URL_, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info", "Access-Control-Allow-Methods": "POST, OPTIONS" };
const out = (o: unknown) => new Response(JSON.stringify(o), { headers: { ...CORS, "Content-Type": "application/json" } });
const canon = (p: string) => { let d = String(p || "").replace(/\D/g, ""); if (d.startsWith("00")) d = d.slice(2); if (d.length === 10) d = "225" + d; return d; };
const DOMAIN = "@joyau.invalid";
function tmpPassword() { const a = "abcdefghjkmnpqrstuvwxyz23456789"; const b = crypto.getRandomValues(new Uint8Array(8)); return "Joyau-" + Array.from(b, x => a[x % a.length]).join(""); }

Deno.serve(async req => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  try {
    const body = await req.json();
    if (body.action === "signup") {
      const d = canon(body.phone);
      if (d.length < 8 || d.length > 15) return out({ error: "Numéro WhatsApp invalide." });
      if (String(body.password || "").length < 8) return out({ error: "Le mot de passe doit contenir au moins 8 caractères." });
      const { error } = await admin.auth.admin.createUser({ email: d + DOMAIN, password: body.password, email_confirm: true, user_metadata: { phone: d, joyau_seller: true } });
      if (error) return out({ error: /already|registered|exists/i.test(error.message) ? "Un compte existe déjà avec ce numéro. Connectez-vous." : error.message });
      return out({ ok: true, email: d + DOMAIN });
    }
    if (body.action === "reset") {
      const jwt = (req.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
      const { data: u } = await admin.auth.getUser(jwt);
      if (!u || !u.user) return out({ error: "Connectez-vous d'abord." });
      const { data: me } = await admin.from("profiles").select("role").eq("id", u.user.id).maybeSingle();
      if (!me || me.role !== "admin") return out({ error: "Réservé aux administrateurs." });
      const { data: t } = await admin.auth.admin.getUserById(String(body.user_id || ""));
      if (!t || !t.user) return out({ error: "Compte introuvable." });
      if (!String(t.user.email || "").endsWith(DOMAIN)) return out({ error: "Ce compte a un e-mail : la personne peut utiliser « Mot de passe oublié »." });
      const password = tmpPassword();
      const { error } = await admin.auth.admin.updateUserById(t.user.id, { password });
      if (error) return out({ error: error.message });
      return out({ ok: true, password });
    }
    return out({ error: "Action inconnue." });
  } catch (e) { return out({ error: String((e as Error).message || e) }); }
});
