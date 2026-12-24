import postgres from "npm:postgres@3.4.5";
import { Err, run } from "./core.ts";
const ORIGIN = "https://vladimir3-3.github.io", U = Deno.env.get("SUPABASE_URL")!, KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, B = "rod";
const db = postgres(Deno.env.get("SUPABASE_DB_URL")!, { max: 2, prepare: false, idle_timeout: 20 });
const wrap = (c: any) => (s: string, p: unknown[] = []) => c.unsafe(s, p) as Promise<any[]>;
const H = { "Access-Control-Allow-Origin": ORIGIN, "Access-Control-Allow-Headers": "content-type", "Access-Control-Allow-Methods": "POST", "Vary": "Origin", "Cache-Control": "no-store" };
const api = (p: string, i: RequestInit) => fetch(U + "/storage/v1" + p, { ...i, headers: { Authorization: "Bearer " + KEY, apikey: KEY, ...(i.headers || {}) } });
const st = {
  async put(p: string, b: Uint8Array) { const r = await api(`/object/${B}/${p}`, { method: "POST", headers: { "Content-Type": "image/jpeg", "Cache-Control": "max-age=604800", "x-upsert": "true" }, body: b }); if (!r.ok) throw new Error("put " + r.status + " " + await r.text()) },
  // видео браузер кладёт в хранилище сам, по одноразовому адресу
  async up(p: string) { const r = await api(`/object/upload/sign/${B}/${p}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" }); if (!r.ok) throw new Error("up " + r.status + " " + await r.text()); return U + "/storage/v1" + (await r.json()).url },
  async del(p: string) { const r = await api(`/object/${B}/${p}`, { method: "DELETE" }); if (!r.ok) console.error("del " + r.status) ; else await r.body?.cancel() },
  async used() { return Number((await db`select coalesce(sum((metadata->>'size')::bigint),0) n from storage.objects where bucket_id=${B} and name like 'v/%'`)[0].n) },
  async sign(p: string[], sec: number) { const r = await api(`/object/sign/${B}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ expiresIn: sec, paths: p }) }); if (!r.ok) throw new Error("sign " + r.status + " " + await r.text()); const o: Record<string, string> = {}; for (const x of await r.json()) if (x.signedURL) o[x.path] = U + "/storage/v1" + x.signedURL; return o },
};
Deno.serve(async (r) => {
  if (r.method == "OPTIONS") return new Response(null, { headers: H });
  const out = (d: unknown, status = 200) => new Response(JSON.stringify(d), { status, headers: { ...H, "Content-Type": "application/json" } });
  if (r.method != "POST" || Number(r.headers.get("content-length") || 0) > 5e6) return out({ err: "Неверный запрос" }, 400);
  try {
    const ip = (r.headers.get("x-forwarded-for") || "?").split(",")[0].trim();
    return out(await run({ q: wrap(db), tx: (f) => db.begin((t: any) => f(wrap(t))) as any, st, ip, bg: (p) => (globalThis as any).EdgeRuntime?.waitUntil(p) }, await r.json()));
  } catch (e) { if (e instanceof Err) return out({ err: e.message }, e.code); console.error(e); return out({ err: "Сбой на сервере, попробуйте ещё раз" }, 500) }
});
