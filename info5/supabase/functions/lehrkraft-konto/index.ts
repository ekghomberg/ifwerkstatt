// Lehrer-Konten verwalten (nur die Leitung, „chef“): anlegen, neues Startpasswort, leeres Konto löschen.
// Es wird keine E-Mail verschickt. Das Startpasswort steht nur in dieser Antwort und wird nirgends gespeichert.
// Tabellen und Regeln: supabase/2026-12-29-kollegen.sql
import { createClient } from "jsr:@supabase/supabase-js@2";

const kopf = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json",
};
const antwort = (o: unknown) => new Response(JSON.stringify(o), { headers: kopf });

// Gut lesbar und tippbar: keine Zeichen, die man verwechselt (0/o, 1/l/i). 12 Zeichen in Dreiergruppen.
function startpasswort() {
  const z = "abcdefghjkmnpqrstuvwxyz23456789", grenze = 256 - (256 % z.length);
  let s = "";
  while (s.length < 12) for (const b of crypto.getRandomValues(new Uint8Array(24))) if (b < grenze && s.length < 12) s += z[b % z.length];
  return s.match(/.{3}/g)!.join("-");
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: kopf });
  try {
    const url = Deno.env.get("SUPABASE_URL")!, still = { auth: { persistSession: false, autoRefreshToken: false } };
    const ich = createClient(url, Deno.env.get("SUPABASE_ANON_KEY")!, { ...still, global: { headers: { Authorization: req.headers.get("Authorization") ?? "" } } });
    const { data: chef, error: e0 } = await ich.rpc("ist_chef");
    if (e0 || chef !== true) return antwort({ fehler: "verboten" });

    const sb = createClient(url, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, still);
    const b = await req.json();

    if (b.aktion === "neu") {
      const email = String(b.email ?? "").trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return antwort({ fehler: "email" });
      const passwort = startpasswort();
      // email_confirm: gilt sofort als bestätigt, dadurch keine Bestätigungs-Mail
      const { data, error } = await sb.auth.admin.createUser({ email, password: passwort, email_confirm: true, user_metadata: { startpasswort: true } });
      if (error || !data?.user) {
        const vergeben = error?.code === "email_exists" || /already/i.test(error?.message ?? "");
        return antwort({ fehler: vergeben ? "vergeben" : "server" });
      }
      const { error: e1 } = await sb.rpc("lehrkraft_eintragen", { p_user: data.user.id });
      if (e1) { await sb.auth.admin.deleteUser(data.user.id); throw e1; }
      return antwort({ ok: true, email, passwort });
    }

    const id = String(b.id ?? "");
    if (!/^[0-9a-f-]{36}$/.test(id)) return antwort({ fehler: "unbekannt" });
    const { data: art, error: e2 } = await sb.rpc("lehrkraft_art", { p_user: id });
    if (e2) throw e2;
    if (!art || art === "chef") return antwort({ fehler: "unbekannt" });

    if (b.aktion === "passwort") {
      const passwort = startpasswort();
      const { data, error } = await sb.auth.admin.updateUserById(id, { password: passwort, user_metadata: { startpasswort: true } });
      if (error) throw error;
      return antwort({ ok: true, email: data.user.email, passwort });
    }
    if (b.aktion === "loeschen") {
      if (art !== "leer") return antwort({ fehler: "aktiv" });
      const { error } = await sb.auth.admin.deleteUser(id);
      if (error) throw error;
      return antwort({ ok: true });
    }
    return antwort({ fehler: "unbekannt" });
  } catch (err) {
    console.error(err);
    return antwort({ fehler: "server" });
  }
});
