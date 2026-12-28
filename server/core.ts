// Логика сайта. q(sql, params) выполняет запрос, tx(f) - транзакцию, st - хранилище файлов.
import "../rules.js";
const Rules = (globalThis as any).Rules;
type Q = (s: string, p?: unknown[]) => Promise<any[]>;
export type Env = { q: Q; tx: <T>(f: (q: Q) => Promise<T>) => Promise<T>; st: { put(p: string, b: Uint8Array): Promise<void>; sign(p: string[], sec: number): Promise<Record<string, string>>; up(p: string): Promise<string>; del(p: string): Promise<void>; used(): Promise<number> }; ip: string; bg?(p: Promise<unknown>): void };
export class Err extends Error { constructor(public code: number, m: string) { super(m) } }
const hex = (b: ArrayBuffer | Uint8Array) => [...new Uint8Array(b as ArrayBuffer)].map((x) => x.toString(16).padStart(2, "0")).join("");
const sha = async (s: string) => hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)));
const rnd = (n = 32) => hex(crypto.getRandomValues(new Uint8Array(n)));
const str = (v: unknown, n: number) => { if (v == null) return ""; if (typeof v != "string" || v.length > n) throw new Err(400, "Слишком длинный текст"); return v.trim() };
const num = (v: unknown, a: number, b: number) => { const x = Number(v); if (!Number.isFinite(x)) throw new Err(400, "Неверное число"); return Math.min(b, Math.max(a, x)) };
const list = (v: unknown, n: number) => { if (v == null) return []; if (!Array.isArray(v) || v.length > n) throw new Err(400, "Слишком длинный список"); return v };
const file = (v: unknown) => { const s = str(v, 80); if (s && !/^[\w-]+(\/[\w-]+)?$/.test(s)) throw new Err(400, "Неверное имя файла"); return s };
const ID = /^[\w-]{1,40}$/;
const col = (v: unknown) => /^[gspkwqv]$/.test(String(v)) ? String(v) : "w";
export function clean(kind: string, d: any) {
  if (!d || typeof d != "object") throw new Err(400, "Нет данных");
  const ids = (v: unknown, m: number) => list(v, m).map(String).filter((x) => ID.test(x));
  if (kind == "person") {
    const n = str(d.n, 60); if (!n) throw new Err(400, "Впишите имя");
    return { n, o: str(d.o, 60), f: str(d.f, 60), k: str(d.k, 120), c: col(d.c), th: num(d.th, -720, 720), r: num(d.r, 0, 6), y: num(d.y, -1, 14), ph: file(d.ph), yr: str(d.yr, 120), pl: str(d.pl, 160), lv: str(d.lv, 80), st: list(d.st, 40).map((x) => str(x, 6000)).filter(Boolean), aw: list(d.aw, 40).map((x) => [str(x?.[0], 40), str(x?.[1], 300)]), dc: list(d.dc, 30).map(file).filter(Boolean), src: str(d.src, 400), s: str(d.s, 60), pa: ids(d.pa, 2), mt: ids(d.mt, 8), kc: Math.round(num(d.kc || 0, 0, 30)) };
  }
  if (kind == "photo") { const i = file(d.i); if (!i) throw new Err(400, "Нет фото"); return { i, t: str(d.t, 400), c: str(d.c, 900), w: !!d.w, o: /^[\d.]+% [\d.]+%$/.test(d.o || "") ? d.o : "", p: ids(d.p, 40), ...(/^[0-9a-f]{16}$/.test(d.h || "") ? { h: d.h } : {}) } }
  if (kind == "memo") { const t = str(d.t, 20000), p = ids([d.p], 1)[0]; if (!t || !p) throw new Err(400, "Напишите воспоминание"); return { p, t, by: str(d.by, 40) } }
  if (kind == "event") { const y = str(d.y, 12), t = str(d.t, 900), p = ids(d.p, 20), b = (d.b == "b" || d.b == "d") && p.length ? d.b : ""; if (!y || !t && !b) throw new Err(400, "Впишите год и событие"); return { y, c: d.c ? col(d.c) : "", t, p, ...(b ? { b } : {}) } }
  throw new Err(400, "Неизвестный тип");
}
const get = async (q: Q, k: string) => (await q("select v from rod.settings where k=$1", [k]))[0]?.v;
const set = (q: Q, k: string, v: unknown) => q("insert into rod.settings(k,v) values($1,$2::text::jsonb) on conflict(k) do update set v=excluded.v", [k, JSON.stringify(v)]);
async function urls(e: Env, want: string[]) {
  const c = await get(e.q, "signed"), now = Date.now(), ok = c && c.exp > now + 864e5, u: Record<string, string> = ok ? c.u : {}, miss = want.filter((p) => !(p in u));
  if (miss.length) { const g = await e.st.sign(miss, 7 * 86400); for (const p of miss) u[p] = g[p] || ""; await set(e.q, "signed", { exp: ok ? c.exp : now + 7 * 864e5, u }) }
  return Object.fromEntries(want.filter((p) => u[p]).map((p) => [p, u[p]]));
}
const last = async (q: Q) => (await q("select coalesce(max(id),0)::int n from rod.log"))[0].n;
const files = (it: any[], page: any) => { const s = new Set<string>(Object.keys(page?.al || {})); for (const x of it) { const d = x.d; if (d.ph) { s.add(d.ph + ".jpg"); s.add(d.ph + "-t.jpg"); s.add(d.ph + "-m.jpg") } (d.dc || []).forEach((f: string) => s.add(f + ".jpg")); if (d.i) { s.add(d.i + ".jpg"); s.add(d.i + "-m.jpg") } } return [...s] };
async function newSession(q: Q, name: string, admin: boolean) { const t = rnd(); await q("insert into rod.sessions(token,name,admin) values($1,$2,$3)", [await sha(t), name, admin]); return { t, name, admin } }
const pass = (v: unknown) => { const s = typeof v == "string" ? v : ""; if (s.length < 8 || s.length > 72) throw new Err(400, "Пароль: от 8 до 72 знаков"); return s };
const who = (v: unknown) => { const s = str(v, 40); if (!s) throw new Err(400, "Впишите своё имя"); return s };
async function limit(e: Env) {
  await e.q("delete from rod.tries where at<now()-interval '1 hour'");
  const r = (await e.q("select count(*) filter (where ip=$1 and at>now()-interval '15 minutes')::int a, count(*)::int b from rod.tries", [await sha(e.ip)]))[0];
  if (r.a >= 10 || r.b >= 200) throw new Err(429, "Слишком много попыток. Подождите 15 минут.");
}
const fail = async (e: Env) => { await e.q("insert into rod.tries(ip) values($1)", [await sha(e.ip)]) };
const VIS = "(see is null or p=$1 or $1=any(see))", CATS = ["rec", "hlt", "idea", "tip", ""];
// Заголовок страницы по ссылке. Ходим только на обычные сайты, недолго и читаем начало страницы
const okUrl = (u: string) => { try { const x = new URL(u); return /^https?:$/.test(x.protocol) && !x.port && !x.username && /\.[a-z]{2,}$/i.test(x.hostname) && !/(^|\.)(local|internal|localhost|lan|home|arpa)$/i.test(x.hostname) ? x : null } catch { return null } };
const ent = (s: string) => s.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Math.min(+n, 0x10ffff))).replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(Math.min(parseInt(n, 16), 0x10ffff))).replace(/&quot;/g, '"').replace(/&(apos|#39);/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&");
export async function title(u: string) {
  const c = new AbortController(), tm = setTimeout(() => c.abort(), 5000);
  try {
    let x = okUrl(u);
    // YouTube отдаёт название отдельным адресом
    if (x && /(^|\.)(youtube\.com|youtu\.be)$/i.test(x.hostname)) { const r = await fetch("https://www.youtube.com/oembed?format=json&url=" + encodeURIComponent(x.href), { signal: c.signal }); return r.ok ? String((await r.json()).title || "").slice(0, 200) : "" }
    for (let k = 0; k < 4 && x; k++) {
      const r = await fetch(x, { redirect: "manual", signal: c.signal, headers: { "User-Agent": "Mozilla/5.0 (compatible; NashRod/1.0)", "Accept": "text/html", "Accept-Language": "ru,en;q=.7" } });
      if (r.status >= 300 && r.status < 400) { x = okUrl(new URL(r.headers.get("location") || "", x).href); await r.body?.cancel(); continue }
      if (!r.ok || !/html/.test(r.headers.get("content-type") || "") || !r.body) { await r.body?.cancel(); return "" }
      const rd = r.body.getReader(), D = new TextDecoder(/charset=([\w-]+)/i.exec(r.headers.get("content-type") || "")?.[1] || "utf-8"); let h = "", n = 0;
      while (n < 700000) { const { done, value } = await rd.read(); if (done) break; n += value.length; h += D.decode(value, { stream: true }); if (/<\/head>/i.test(h) && /<title|og:title/i.test(h)) break } rd.cancel().catch(() => {});
      const m = /<meta[^>]+property=["']og:title["'][^>]*content=(["'])([\s\S]*?)\1/i.exec(h) || /<meta[^>]+content=(["'])([\s\S]*?)\1[^>]*property=["']og:title["']/i.exec(h), t = m ? m[2] : /<title[^>]*>([\s\S]*?)<\/title>/i.exec(h)?.[1] || "";
      return ent(t).replace(/\s+/g, " ").trim().slice(0, 200);
    }
  } catch { /* не открылась, обойдёмся адресом */ } finally { clearTimeout(tm) } return "";
}
// Уведомления без содержания: телефон узнаёт только, что появилось новое
const b64u = (b: ArrayBuffer | Uint8Array) => btoa(String.fromCharCode(...new Uint8Array(b as ArrayBuffer))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
async function vapid(q: Q) {
  let v = await get(q, "vapid"); if (v) return v;
  const k = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]) as CryptoKeyPair;
  await q("insert into rod.settings(k,v) values('vapid',$1::text::jsonb) on conflict do nothing", [JSON.stringify({ priv: await crypto.subtle.exportKey("jwk", k.privateKey), pub: b64u(await crypto.subtle.exportKey("raw", k.publicKey)) })]); return get(q, "vapid");
}
const PUSH = /^https:\/\/([\w-]+\.)*(push\.apple\.com|fcm\.googleapis\.com|android\.googleapis\.com|push\.services\.mozilla\.com|notify\.windows\.com)\//;
async function ring(e: Env, from: string, see: string[] | null) {
  const L = await e.q("update rod.push set sent=now() where p<>$1 and sent is null and ($2::text[] is null or p=any($2::text[])) returning ep", [from, see]); if (!L.length) return;
  const v = await vapid(e.q), key = await crypto.subtle.importKey("jwk", v.priv, { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]), E = new TextEncoder();
  await Promise.all(L.map(async ({ ep }) => {
    try {
      const h = b64u(E.encode(JSON.stringify({ typ: "JWT", alg: "ES256" }))) + "." + b64u(E.encode(JSON.stringify({ aud: new URL(ep).origin, exp: Math.floor(Date.now() / 1000) + 43200, sub: "https://vladimir3-3.github.io/nash-rod/" })));
      const r = await fetch(ep, { method: "POST", headers: { TTL: "259200", Urgency: "normal", Authorization: `vapid t=${h}.${b64u(await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, key, E.encode(h)))}, k=${v.pub}` } });
      if (r.status == 404 || r.status == 410) await e.q("delete from rod.push where ep=$1", [ep]); else if (!r.ok) { console.error("push", r.status, (await r.text()).slice(0, 200)); await e.q("update rod.push set sent=null where ep=$1", [ep]) }
    } catch (x) { console.error("push", x) }
  }));
}
async function sweep(e: Env) {
  const L: string[] = await get(e.q, "trash") || []; if (!L.length) return; await e.q("delete from rod.settings where k='trash'");
  for (const f of L) if (/^u\/[0-9a-f]{20}$/.test(f) && !(await e.q("select 1 from rod.items where not gone and (d->>'ph'=$1 or d->>'i'=$1) limit 1", [f])).length) { await e.st.del(f + ".jpg"); await e.st.del(f + "-t.jpg"); await e.st.del(f + "-m.jpg") }
}
// Дни рождения. Раз в день, при первом заходе кого-то из родных, в чат ложится сообщение: живых поздравляем, ушедших вспоминаем
const MON = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"];
async function feast(e: Env) {
  const d = new Date(Date.now() + 2 * 36e5).toISOString().slice(0, 10), q = e.q; if (await get(q, "feast") === d) return;
  const past = ((await get(q, "page")) || {}).past || [], want = `${+d.slice(8)} ${MON[+d.slice(5, 7) - 1]}`; let n = 0;
  for (const x of await q("select id,d from rod.items where kind='person' and not gone")) {
    const yr = String(x.d.yr || ""), b = /(\d{1,2})\s+([а-я]+)/.exec(yr.split(/\s[–—-]\s/)[0]); if (!b || `${+b[1]} ${b[2]}` !== want) continue;
    const gone = past.includes(x.id) || /\d\s*[–—-]\s*(около\s*)?\d/.test(yr), nm = [x.d.n, x.d.o, x.d.f].filter(Boolean).join(" ");
    const t = gone ? `Сегодня день памяти: ${nm}${/\d\s*[–—-]/.test(yr) ? ", " + yr : ""}. Вспомним вместе.` : `Сегодня день рождения: ${nm}. Поздравим!`;
    n += (await q("insert into rod.chat(k,who,p,t) values($1,'Наш род','',$2) on conflict(k) do nothing returning id", [`day-${d}-${x.id}`, t])).length;
  }
  await set(q, "feast", d); if (n) await ring(e, "", null);
}
// кто сейчас на сайте: заходил меньше полутора минут назад и не попросил себя не показывать
const here = async (q: Q) => (await q("select distinct p from rod.sessions where p is not null and (via<>'password' or admin) and seen>now()-interval '90 seconds' and not coalesce((select v from rod.settings where k='quiet'),'[]'::jsonb) ? p")).map((x) => x.p);
const bg = (e: Env, p: Promise<unknown>) => { const w = p.catch((x) => console.error(x)); e.bg ? e.bg(w) : 0 };
export async function run(e: Env, b: any): Promise<any> {
  const { q } = e, a = b?.a;
  if (a == "status") return { ready: !!(await get(q, "pass")), lock: !!(await get(q, "lock")) };
  if (a == "setup") {
    await limit(e); const k = await get(q, "setup");
    if (!k || k !== await sha(String(b.key || ""))) { await fail(e); throw new Err(403, "Ссылка для настройки уже использована или неверна") }
    const p = pass(b.password), n = who(b.name);
    return e.tx(async (q) => { const h = (await q("select extensions.crypt($1, extensions.gen_salt('bf',11)) h", [p]))[0].h; await set(q, "pass", h); await q("delete from rod.settings where k='setup'"); await q("delete from rod.sessions"); return newSession(q, n, true) });
  }
  if (a == "login") {
    if (await get(q, "lock")) throw new Err(403, "Вход по общему паролю закрыт. Попросите личную ссылку."); await limit(e); const n = str(b.name, 40) || "Гость", h = await get(q, "pass"); if (!h) throw new Err(409, "Пароль ещё не задан");
    const ok = (await q("select extensions.crypt($1,$2)=$2 ok", [String(b.password || "").slice(0, 72), h]))[0].ok; if (!ok) { await fail(e); throw new Err(403, "Пароль не подошёл") }
    return newSession(q, n, false);
  }
  const s = b?.t ? (await q("update rod.sessions set seen=now() where token=$1 and seen>now()-interval '400 days' returning name,admin,p,via,id::int id", [await sha(String(b.t))]))[0] : null;
  // Личная ссылка: сначала показываем, для кого она, и сгорает она только после нажатия «Да, это я»
  if (a == "peek" || a == "claim") {
    await limit(e); const h = await sha(String(b.i || "")), v = (await q("select i.p,i.name,i.admin,i.kind,i.used is not null re,i.used is null and i.exp>now() or i.kind='link' and i.used>now()-interval '1 hour' ok from rod.invites i where i.token=$1", [h]))[0];
    if (!v) await fail(e); const me = s ? { name: s.name, admin: s.admin, same: !!v && s.p === v.p } : null;
    if (a == "peek") return { ok: !!v?.ok, name: v?.ok ? v.name : "", kind: v?.kind || "", me };
    if (!v?.ok) throw new Err(410, "Эта ссылка уже использована или устарела. Попросите прислать новую.");
    if (s?.admin && !me!.same) throw new Err(409, "На этом устройстве открыт вход владельца древа. Ссылку для родных откройте на их устройстве.");
    return e.tx(async (q) => {
      // Ссылку из Telegram часто открывают дважды: внутри приложения и в браузере. В первый час вход переезжает, прежний при этом закрывается
      const u = (await q("select p,name,admin,kind,sid,used from rod.invites where token=$1 and (used is null and exp>now() or kind='link' and used>now()-interval '1 hour') for update", [h]))[0]; if (!u) throw new Err(410, "Эта ссылка уже использована. Попросите прислать новую.");
      if (u.sid) { await q("delete from rod.push where sid=$1", [u.sid]); await q("delete from rod.sessions where id=$1 and p=$2", [u.sid, u.p]) }
      const t = rnd(), n = (await q("insert into rod.sessions(token,name,admin,p,via,dev) values($1,$2,$3,$4,$5,$6) returning id", [await sha(t), u.name, u.admin, u.p, u.kind, str(b.dev, 60)]))[0].id; await q("update rod.invites set used=coalesce(used,now()),sid=$2 where token=$1", [h, n]);
      if (s && !s.admin) await q("delete from rod.sessions where id=$1", [s.id]); return { t, name: u.name, admin: u.admin };
    });
  }
  if (!s) throw new Err(401, "Войдите ещё раз");
  if (a == "logout") { await q("delete from rod.invites where sid=$1", [s.id]); await q("delete from rod.push where sid=$1", [s.id]); await q("delete from rod.sessions where token=$1", [await sha(b.t)]); return {} }
  // Стереть личное: остаются имя и место в древе, прежние значения уходят и из истории правок, портреты удаляются из хранилища
  if (a == "forget") {
    const p = String(b.p || s.p || ""); if (!s.admin && !(p === s.p && s.via != "password")) throw new Err(403, "Стереть данные может сам человек по своей личной ссылке или владелец древа");
    const o = ID.test(p) && (await q("select d from rod.items where id=$1 and kind='person' and not gone", [p]))[0]; if (!o) throw new Err(404, "Этого человека уже нет в древе");
    const d = JSON.stringify({ ...o.d, f: "", o: "", yr: "", pl: "", lv: "", ph: "", k: "", s: "", src: "", st: [], aw: [], dc: [], c: "w" });
    await e.tx(async (q) => {
      const ph = (await q("select distinct x->>'ph' ph from (select before x from rod.log where item=$1 union all select after from rod.log where item=$1 union all select d from rod.items where id=$1) z where x->>'ph'<>''", [p])).map((x) => x.ph);
      if (ph.length) await q("insert into rod.settings(k,v) values('trash',$1::text::jsonb) on conflict(k) do update set v=rod.settings.v||excluded.v", [JSON.stringify(ph)]);
      await q("update rod.items set d=$2::text::jsonb,rev=rev+1 where id=$1", [p, d]); await q("update rod.log set before=case when before is null then null else $2::text::jsonb end,after=case when after is null then null else $2::text::jsonb end where item=$1", [p, d]);
      await q("insert into rod.log(g,who,item,kind,before,after) values($1,$2,$3,'person',$4::text::jsonb,$4::text::jsonb)", [rnd(8), s.name, p, d]);
    });
    await sweep(e); return {};
  }
  if (a == "load") { bg(e, sweep(e)); bg(e, feast(e)); const items = await q("select id,kind,ord,d,rev from rod.items where not gone order by ord,id"), page = await get(q, "page") || {}; return { me: { ...s, icon: !!s.p && !!(await q("select 1 from rod.sessions where p=$1 and via='home' limit 1", [s.p])).length, quiet: ((await get(q, "quiet")) || []).includes(s.p), lk: (await q("select distinct p from rod.sessions where p is not null and (via<>'password' or admin)")).map((x: any) => x.p) }, rv: await last(q), items, page, urls: await urls(e, files(items, page)) } }
  if (a == "upload") {
    const raw = String(b.data || ""); if (raw.length > 4e6) throw new Err(413, "Фото слишком большое");
    const bin = Uint8Array.from(atob(raw), (c) => c.charCodeAt(0)); if (bin[0] != 0xff || bin[1] != 0xd8 || bin[2] != 0xff) throw new Err(400, "Нужен снимок JPEG");
    const base = b.base ? file(b.base) : "u/" + rnd(10); if (!(b.cover ? /^v\/[0-9a-f]{20}$/ : /^u\/[0-9a-f]{20}$/).test(base)) throw new Err(400, "Неверное имя файла");
    await e.st.put(base + (b.thumb ? "-t" : b.mid ? "-m" : "") + ".jpg", bin); return { base };
  }
  // Людей убирает только владелец древа. Имя и даты того, кто вошёл по личной ссылке, меняет он сам или владелец
  const LOCK: [string, string][] = [["n", "имя"], ["o", "отчество"], ["f", "фамилию"], ["yr", "даты"]];
  const guard = async (q: any, id: string, was: any, now: any) => {
    if (s.admin) return; if (!now) throw new Err(403, "Убрать человека из древа может только владелец. Напишите ему, если карточка лишняя.");
    if (!was || s.p === id && s.via != "password") return; const ch = LOCK.filter(([k]) => String(was[k] || "") !== String(now[k] || "")); if (!ch.length) return;
    if ((await q("select 1 from rod.sessions where p=$1 and (via<>'password' or admin) limit 1", [id])).length) throw new Err(403, `${[was.n, was.f].filter(Boolean).join(" ")} уже на сайте, поэтому ${ch.map((c) => c[1]).join(", ")} меняет только сам человек или владелец древа.`);
  };
  if (a == "save") {
    const it = list(b.items, 12); if (!it.length) throw new Err(400, "Нечего сохранять"); const g = rnd(8), out: any[] = [];
    await e.tx(async (q) => {
      out.length = 0;
      for (const x of it) {
        if (!ID.test(String(x.id))) throw new Err(400, "Неверный номер");
        const o = (await q("select kind,d,rev,gone from rod.items where id=$1 for update", [x.id]))[0];
        if (o?.gone || !o && x.rev) throw new Err(409, "Этого уже нет в древе. Обновите страницу.");
        // Карточку успели поправить, пока форма была открыта: берём свежую и накладываем только то, что человек изменил сам
        if (o && o.rev !== x.rev) {
          if (!x.was) throw new Err(409, "Страница открыта давно, данные уже другие. Обновите страницу и повторите.");
          if (!x.gone) { const was: any = clean(o.kind, x.was), now: any = clean(o.kind, x.d); x.d = { ...o.d }; for (const k in now) if (JSON.stringify(now[k]) !== JSON.stringify(was[k])) x.d[k] = now[k] }
        }
        if (o?.kind == "person" && x.gone) await guard(q, x.id, o.d, null);
        if (o && x.gone) {
          if (o.kind == "photo" && !s.admin && !(o.d.p || []).includes(s.p) && !(await q("select 1 from rod.log where item=$1 and before is null and who=$2 limit 1", [x.id, s.name])).length) throw new Err(403, "Удалить фото может тот, кто на нём отмечен или кто его добавил");
          await q("update rod.items set gone=true,rev=rev+1 where id=$1", [x.id]); await q("insert into rod.log(g,who,item,kind,before) values($1,$2,$3,$4,$5::text::jsonb)", [g, s.name, x.id, o.kind, JSON.stringify(o.d)]); out.push({ id: x.id, gone: true }); continue }
        const kind = o ? o.kind : String(x.kind), c: any = clean(kind, x.d); if (kind == "memo") c.by = o ? o.d.by : s.name; if (o && kind == "person") await guard(q, x.id, clean(kind, o.d), c); const d = JSON.stringify(c);
        out.push((o ? await q("update rod.items set d=$2::text::jsonb,rev=rev+1 where id=$1 returning id,kind,ord,d,rev", [x.id, d])
          : await q("insert into rod.items(id,kind,ord,d) values($1,$2,(select coalesce(max(ord),0)+1 from rod.items),$3::text::jsonb) returning id,kind,ord,d,rev", [x.id, kind, d]))[0]);
        await q("insert into rod.log(g,who,item,kind,before,after) values($1,$2,$3,$4,$5::text::jsonb,$6::text::jsonb)", [g, s.name, x.id, kind, o ? JSON.stringify(o.d) : null, d]);
      }
    });
    return { g, items: out, rv: await last(q), urls: await urls(e, files(out.filter((x) => !x.gone), {})) };
  }
  const own = s.admin || s.via != "password";
  // Новая личная ссылка: владелец древа любому, остальные только себе на другое устройство
  if (a == "invite" || a == "home") {
    const p = a == "home" ? String(s.p) : String(b.p || s.p), self = p === s.p; if (!own || !self && !s.admin) throw new Err(403, "Приглашать родных может только владелец древа");
    const o = ID.test(p) && (await q("select d from rod.items where id=$1 and kind='person' and not gone", [p]))[0]; if (!o) throw new Err(400, "Сначала выберите себя в древе");
    const mv = a == "invite" && self && !!b.mv; // вход переезжает из чужого приложения в браузер
    if (a == "invite" && !mv && !s.admin && (await q("select count(*)::int n from rod.sessions where p=$1 and via<>'home' and seen>now()-interval '400 days'", [p]))[0].n >= 3) throw new Err(409, "Уже три устройства. Отключите то, которым не пользуетесь.");
    const i = rnd(20); return e.tx(async (q) => {
      await q("delete from rod.invites where p=$1 and used is null and (exp<now() or kind='link' and $2='invite')", [p, a]);
      await q("insert into rod.invites(token,p,name,admin,kind,by,exp,sid) values($1,$2,$3,$4,$5,$6,now()+$7::interval,$8)", [await sha(i), p, [o.d.n, o.d.f].filter(Boolean).join(" ").slice(0, 40), s.admin && self, a == "home" ? "home" : "link", s.name, a == "home" ? "30 days" : "3 days", mv ? s.id : null]); return { i };
    });
  }
  if (a == "devices") {
    if (!own) return { d: [], inv: [], own: false }; const w = s.admin ? "" : " and p=$1", v = s.admin ? [] : [s.p];
    return { own: true, lock: !!(await get(q, "lock")), d: (await q(`select id::int id,name,p,dev,via,created,seen,admin from rod.sessions where seen>now()-interval '400 days'${w} order by name,seen desc`, v)).map((x) => ({ ...x, cur: x.id === s.id })), inv: await q(`select id::int id,name,p,exp from rod.invites where used is null and exp>now() and kind='link'${w} order by name`, v) };
  }
  if (a == "revoke") {
    if (!own) throw new Err(403, "Нет прав"); const k = Math.floor(Number(b.id) || 0), [w, v] = s.admin ? ["", [k]] : [" and p=$2", [k, s.p]]; if (k === s.id) throw new Err(400, "Для этого устройства нажмите «Выйти»");
    if (!b.inv) await q(`delete from rod.push where sid=$1${s.admin ? "" : " and p=$2"}`, v);
    const r = b.inv ? await q(`delete from rod.invites where id=$1${w} returning id`, v) : await q(`delete from rod.sessions where id=$1${w} returning p`, v); if (!r.length) throw new Err(404, "Уже отключено");
    if (!b.inv && r[0].p) await q("delete from rod.invites where p=$1 and (kind='home' and used is null or sid=$2)", [r[0].p, k]); return {};
  }
  if (a == "lock") { if (!s.admin) throw new Err(403, "Нет прав"); await set(q, "lock", !!b.on); return {} }
  // «Не показывать, что я на сайте»: выбор человека действует на всех его устройствах
  if (a == "quiet") {
    if (!s.p || !own) throw new Err(403, "Это можно выбрать, войдя по личной ссылке");
    return e.tx(async (t) => { await t("select pg_advisory_xact_lock(720302)"); const L = ((await get(t, "quiet")) || []).filter((x: string) => x !== s.p); if (b.on) L.push(s.p); await set(t, "quiet", L); return { quiet: !!b.on } });
  }
  if (a == "iam") {
    if (s.via != "password") throw new Err(403, "Вы вошли по личной ссылке, имя менять не нужно");
    const o = ID.test(String(b.p)) && (await q("select d from rod.items where id=$1 and kind='person' and not gone", [b.p]))[0]; if (!o) throw new Err(400, "Этого человека уже нет в древе. Обновите страницу.");
    const name = [o.d.n, o.d.f].filter(Boolean).join(" ").slice(0, 40); await q("update rod.sessions set p=$2,name=$3 where token=$1", [await sha(b.t), b.p, name]); return { me: { ...s, name, p: b.p } };
  }
  // Общий чат. v растёт при каждом сообщении и удалении, по нему открытые страницы забирают только новое.
  if (a == "chat") {
    const v = Math.max(0, Math.floor(Number(b.v) || 0)), old = Math.max(0, Math.floor(Number(b.before) || 0)), F = "id::int id,v::int v,at,who,p,t,i,r,gone", N = 40;
    const r = old ? await q(`select ${F} from rod.chat where id<$1 and not gone order by id desc limit ${N}`, [old]) : v ? await q(`select ${F} from rod.chat where v>$1 order by v limit 200`, [v]) : await q(`select ${F} from rod.chat where not gone order by id desc limit ${N}`);
    const top = v ? r.reduce((m, x) => Math.max(m, x.v), v) : (await q("select coalesce(max(v),0)::int v from rod.chat"))[0].v;
    if (v) await q("update rod.push set sent=null where sid=$1 and sent is not null", [s.id]);
    return { v: top, on: await here(q), dm: s.p && own ? await q("select a p,count(*)::int n,max(id)::int id from rod.dm where b=$1 and rd is null and not gone group by a", [s.p]) : [], gm: s.p ? await q("select id::int id,kind,w,b,by,st,cardinality(mv)::int n from rod.games where st<>'end' and (w=$1 or b=$1) order by upd desc limit 40", [s.p]) : [], rv: await last(q), sh: (await q(`select coalesce(max(id),0)::int n from rod.posts where not gone and p<>$1 and ${VIS}`, [s.p || ""]))[0].n, more: !v && r.length == N, m: r.sort((x, y) => x.id - y.id).map(({ who, v: _, ...x }) => ({ ...x, my: s.admin || x.p === s.p })), urls: await urls(e, r.flatMap((x) => x.i ? [x.i + ".jpg", x.i + "-t.jpg"] : [])) };
  }
  if (a == "say") {
    const t = str(b.m, 3000), i = file(b.i), p = s.p, k = String(b.k); if (!p) throw new Err(400, "Сначала выберите себя из списка"); if (!t && !i) throw new Err(400, "Напишите сообщение");
    if (!/^[\w-]{8,40}$/.test(k)) throw new Err(400, "Неверный номер"); if (i && !/^u\/[0-9a-f]{20}$/.test(i)) throw new Err(400, "Неверное имя файла");
    bg(e, ring(e, p, null)); return e.tx(async (q) => {
      await q("select pg_advisory_xact_lock(720301)");
      if ((await q("select count(*)::int n from rod.chat where p=$1 and at>now()-interval '1 minute'", [p]))[0].n >= 30) throw new Err(429, "Слишком много сообщений подряд. Подождите минуту.");
      await q("insert into rod.chat(k,who,p,t,i,r) values($1,$2,$3,$4,$5,$6) on conflict(k) do nothing", [k, s.name, p, t, i, num(b.r || 1, .2, 5)]); return {};
    });
  }
  // Личные сообщения. Доступны только вошедшим по личной ссылке, видят их двое, владелец древа чужих не видит
  if (a == "dms" || a == "dm" || a == "dsay" || a == "dunsay") {
    const me = s.p, DF = "id::int id,v::int v,at,a,t,i,r,gone", N = 40; if (!me || s.via == "password") throw new Err(403, "Личные сообщения открываются только по личной ссылке");
    if (a == "dms") return { m: (await q("select * from (select distinct on (p) p,id::int id,at,a=$1 me,left(t,90) t,i<>'' i,(select count(*)::int from rod.dm u where u.b=$1 and u.a=z.p and u.rd is null and not u.gone) n from (select *,case when a=$1 then b else a end p from rod.dm where (a=$1 or b=$1) and not gone) z order by p,id desc) y order by id desc limit 100", [me])) };
    if (a == "dunsay") {
      const r = await q("update rod.dm o set gone=true,t='',i='',v=nextval('rod.dm_v') from (select id,i from rod.dm where id=$1 and a=$2 and not gone for update) z where o.id=z.id returning z.i f", [Math.floor(Number(b.id) || 0), me]); if (!r.length) throw new Err(403, "Можно удалить только своё сообщение");
      const f = r[0].f; if (f && !(await q("select 1 from rod.items where d->>'ph'=$1 or d->>'i'=$1 union all select 1 from rod.chat where i=$1 union all select 1 from rod.posts where $1=any(i) union all select 1 from rod.dm where i=$1 limit 1", [f])).length) bg(e, (async () => { await e.st.del(f + ".jpg"); await e.st.del(f + "-t.jpg") })()); return {};
    }
    const p = String(b.p); if (!ID.test(p) || p === me) throw new Err(400, "Выберите, кому написать");
    if (a == "dm") {
      const v = Math.max(0, Math.floor(Number(b.v) || 0)), old = Math.max(0, Math.floor(Number(b.before) || 0)), W = "(a=$1 and b=$2 or a=$2 and b=$1)";
      const r = old ? await q(`select ${DF} from rod.dm where ${W} and id<$3 and not gone order by id desc limit ${N}`, [me, p, old]) : v ? await q(`select ${DF} from rod.dm where ${W} and v>$3 order by v limit 200`, [me, p, v]) : await q(`select ${DF} from rod.dm where ${W} and not gone order by id desc limit ${N}`, [me, p]);
      if (!old) { await q("update rod.dm set rd=now() where b=$1 and a=$2 and rd is null and id<=$3", [me, p, r.reduce((m, x) => Math.max(m, x.id), 0)]); await q("update rod.push set sent=null where sid=$1 and sent is not null", [s.id]) }
      const top = v ? r.reduce((m, x) => Math.max(m, x.v), v) : Math.max(1, (await q(`select coalesce(max(v),0)::int v from rod.dm where ${W}`, [me, p]))[0].v), rt = (await q("select coalesce(max(id),0)::int n from rod.dm where a=$1 and b=$2 and rd is not null", [me, p]))[0].n;
      return { v: top, rt, more: !v && r.length == N, m: r.sort((x, y) => x.id - y.id).map(({ a: f, v: _, ...x }) => ({ ...x, me: f === me })), urls: await urls(e, r.flatMap((x) => x.i ? [x.i + ".jpg", x.i + "-t.jpg"] : [])) };
    }
    const t = str(b.m, 3000), i = file(b.i), k = String(b.k); if (!t && !i) throw new Err(400, "Напишите сообщение"); if (!/^[\w-]{8,40}$/.test(k)) throw new Err(400, "Неверный номер"); if (i && !/^u\/[0-9a-f]{20}$/.test(i)) throw new Err(400, "Неверное имя файла");
    if (!(await q("select 1 from rod.items i where id=$1 and kind='person' and not gone and exists(select 1 from rod.sessions where p=i.id and via<>'password')", [p])).length) throw new Err(400, "Этот человек ещё не заходил по личной ссылке");
    if ((await q("select count(*)::int n from rod.dm where a=$1 and at>now()-interval '1 minute'", [me]))[0].n >= 30) throw new Err(429, "Слишком много сообщений подряд. Подождите минуту.");
    const nw = await q("insert into rod.dm(k,a,b,t,i,r) values($1,$2,$3,$4,$5,$6) on conflict(k) do nothing returning id", [k, me, p, t, i, num(b.r || 1, .2, 5)]);
    if (nw.length && !(await q("select 1 from rod.sessions where p=$1 and seen>now()-interval '45 seconds' limit 1", [p])).length) bg(e, ring(e, me, [p])); return {};
  }
  // Шахматы и шашки. Партию видят только двое игроков, каждый ход проверяет сервер
  if (a == "games" || a == "game" || a == "gnew" || a == "gact") {
    const me = s.p, GF = "id::int id,upd,kind,w,b,by,st,mv,res,why,dr"; if (!me) throw new Err(400, "Сначала выберите себя из списка");
    if (a == "games") return { m: await q(`select ${GF} from rod.games where (w=$1 or b=$1) and (st<>'end' or upd>now()-interval '60 days') order by upd desc limit 60`, [me]) };
    const id = Math.floor(Number(b.id)) || 0;
    if (a == "game") { const g = (await q(`select ${GF} from rod.games where id=$1 and (w=$2 or b=$2)`, [id, me]))[0]; if (!g) throw new Err(404, "Этой партии уже нет"); return { g } }
    // соперника зовём, только если он сейчас не смотрит на сайт
    const call = async (p: string) => { if (!(await q("select 1 from rod.sessions where p=$1 and seen>now()-interval '45 seconds' limit 1", [p])).length) await ring(e, me, [p]) };
    if (a == "gnew") {
      const p = String(b.p), k = String(b.k), kind = b.kind == "d" ? "d" : "c"; if (!/^[\w-]{8,40}$/.test(k)) throw new Err(400, "Неверный номер"); if (!ID.test(p) || p === me) throw new Err(400, "Выберите соперника");
      if (!(await q("select 1 from rod.items i where id=$1 and kind='person' and not gone and exists(select 1 from rod.sessions where p=i.id and (via<>'password' or admin))", [p])).length) throw new Err(400, "Этот человек ещё не заходил на сайт");
      const r = await e.tx(async (q) => {
        await q("select pg_advisory_xact_lock(720303)");
        const o = (await q(`select ${GF} from rod.games where k=$4 or kind=$3 and st<>'end' and (w=$1 and b=$2 or w=$2 and b=$1) limit 1`, [me, p, kind, k]))[0]; if (o) return { g: o, old: true };
        if ((await q("select count(*)::int n from rod.games where by=$1 and (st='wait' or at>now()-interval '10 minutes')", [me]))[0].n >= 15) throw new Err(429, "Слишком много приглашений. Дождитесь ответов.");
        const w = b.side == "w" || b.side != "b" && crypto.getRandomValues(new Uint8Array(1))[0] % 2 ? me : p;
        return { g: (await q(`insert into rod.games(k,kind,w,b,by) values($1,$2,$3,$4,$5) returning ${GF}`, [k, kind, w, w == me ? p : me, me]))[0], old: false };
      });
      if (!r.old) bg(e, call(p)); return r;
    }
    const act = String(b.act), r = await e.tx(async (q) => {
      const g = (await q(`select ${GF} from rod.games where id=$1 and (w=$2 or b=$2) for update`, [id, me]))[0]; if (!g) throw new Err(404, "Этой партии уже нет");
      const my = g.w === me ? "w" : "b", opp = my == "w" ? g.b : g.w, turn = g.mv.length % 2 ? "b" : "w", put = async (o: any) => { Object.assign(g, o); g.upd = (await q("update rod.games set st=$2,mv=$3::text[],res=$4,why=$5,dr=$6,upd=now() where id=$1 returning upd", [g.id, g.st, g.mv, g.res, g.why, g.dr]))[0].upd };
      let ringTo = "";
      if (g.st == "end") { if (act == "quit" || act == "no") return { g, ringTo }; throw new Err(409, "Партия уже закончена") }
      if (act == "no" || act == "quit" && g.st == "wait") { if (g.st != "wait") throw new Err(409, "Партия уже идёт"); await put({ st: "end", why: "no" }); return { g, ringTo } }
      if (act == "yes") { if (g.st == "on") return { g, ringTo }; if (g.by === me) throw new Err(400, "Ждём ответа соперника"); await put({ st: "on" }); return { g, ringTo: opp } }
      if (g.st != "on") throw new Err(409, "Соперник ещё не принял игру");
      if (act == "move") {
        const n = Math.floor(Number(b.n)), m = String(b.m).slice(0, 60); if (g.mv[n] === m && n == g.mv.length - 1) return { g, ringTo };
        if (n !== g.mv.length) throw new Err(409, "Положение на доске изменилось"); if (turn != my) throw new Err(409, "Сейчас ход соперника");
        let x; try { x = Rules.play(g.kind, [...g.mv, m]) } catch { throw new Err(400, "Так ходить нельзя") }
        await put({ mv: [...g.mv, m], dr: g.dr === me ? g.dr : "", ...(x.end ? { st: "end", ...x.end } : {}) }); ringTo = opp;
      } else if (act == "back") { if (turn == my || !g.mv.length) throw new Err(409, "Соперник уже ответил, ход не вернуть"); await put({ mv: g.mv.slice(0, -1), dr: "" }) }
      else if (act == "draw") { if (g.dr && g.dr !== me) await put({ st: "end", res: "d", why: "agree" }); else if (!g.dr) { await put({ dr: me }); ringTo = opp } }
      else if (act == "nodraw") await put({ dr: "" });
      else if (act == "quit") { await put({ st: "end", res: my == "w" ? "b" : "w", why: "quit" }); ringTo = opp }
      else throw new Err(400, "Неизвестное действие");
      // итог настоящей партии одной строкой уходит в общий чат
      if (g.st == "end" && g.mv.length >= 10) {
        const N = Object.fromEntries((await q("select id,d from rod.items where id=any($1::text[])", [[g.w, g.b]])).map((x) => [x.id, [x.d.n, x.d.f].filter(Boolean).join(" ")])), nm = (p: string) => N[p] || "Родственник";
        await q("select pg_advisory_xact_lock(720301)");
        await q("insert into rod.chat(k,who,p,t) values($1,'Наш род','',$2) on conflict(k) do nothing", [`game-${g.id}-end`, `${g.kind == "c" ? "Шахматы" : "Шашки"}: ${nm(g.w)} и ${nm(g.b)}. ${g.res == "d" ? "Ничья" : "Победа: " + nm(g.res == "w" ? g.w : g.b)}.`]);
      }
      return { g, ringTo };
    });
    if (r.ringTo) bg(e, call(r.ringTo)); return { g: r.g };
  }
  // Полка «Полезное»
  const PF = "id::int id,at,p,cat,t,x,u,ut,i,vid,see,likes,edited", media = (L: any[]) => urls(e, L.flatMap((x) => [...x.i.flatMap((f: string) => [f + ".jpg", f + "-t.jpg"]), ...(x.vid ? [x.vid + ".mp4", x.vid + ".jpg"] : [])]));
  const mine = (x: any) => ({ ...x, my: x.p === s.p, del: x.p === s.p || !!s.admin });
  if (a == "shelf") {
    const N = 24, old = Math.max(0, Math.floor(Number(b.before) || 0)), c = String(b.cat || ""), f = str(b.f, 80).replace(/[\\%_]/g, "\\$&"), v: unknown[] = [s.p || ""]; let w = "";
    if (old) { v.push(old); w += ` and id<$${v.length}` } if (c == "vid") w += " and vid<>''"; else if (c && CATS.includes(c)) { v.push(c); w += ` and cat=$${v.length}` } if (f) { v.push("%" + f + "%"); w += ` and (t||' '||x||' '||u||' '||ut) ilike $${v.length}` }
    const r = await q(`select ${PF} from rod.posts where not gone and ${VIS}${w} order by id desc limit ${N}`, v); return { more: r.length == N, m: r.map(mine), urls: await media(r) };
  }
  if (a == "video") {
    if (!s.p) throw new Err(400, "Сначала выберите себя из списка"); const n = Number(b.size) || 0; if (n > 48e6) throw new Err(413, "Видео больше 48 МБ. Сократите его или поделитесь ссылкой.");
    if (await e.st.used() + n > 7e8) throw new Err(413, "Место для видео закончилось. Поделитесь ссылкой или удалите старые видео."); const base = "v/" + rnd(10); return { base, url: await e.st.up(base + ".mp4") };
  }
  if (a == "post") {
    const p = s.p, k = String(b.k); if (!p) throw new Err(400, "Сначала выберите себя из списка"); if (!/^[\w-]{8,40}$/.test(k)) throw new Err(400, "Неверный номер");
    const t = str(b.title, 160), x = str(b.x, 12000), u0 = str(b.u, 2000), u = u0 && okUrl(u0)?.href || "", i = list(b.i, 10).map(file).filter(Boolean), vid = file(b.vid), cat = CATS.includes(b.cat) ? b.cat : "", see = b.see == null ? null : [...new Set(list(b.see, 200).map(String).filter((q) => ID.test(q) && q !== p))];
    if (i.some((f: string) => !/^u\/[0-9a-f]{20}$/.test(f)) || vid && !/^v\/[0-9a-f]{20}$/.test(vid)) throw new Err(400, "Неверное имя файла"); if (!t && !x && !u && !i.length && !vid) throw new Err(400, "Добавьте текст, ссылку, фото или видео"); if (see && !see.length) throw new Err(400, "Выберите, кому показать");
    let r;
    if (b.id) {
      const o = (await q(`select ${PF} from rod.posts where id=$1 and p=$2 and not gone`, [Math.floor(Number(b.id)) || 0, p]))[0]; if (!o) throw new Err(403, "Изменить можно только своё");
      const ut = u == o.u ? o.ut : u ? await title(u) : ""; r = await q(`update rod.posts set cat=$2,t=$3,x=$4,u=$5,ut=$6,i=$7::text[],vid=$8,see=$9::text[],edited=true where id=$1 returning ${PF}`, [o.id, cat, t, x, u, ut, i, vid, see]); if (o.vid && o.vid != vid) bg(e, e.st.del(o.vid + ".mp4"));
    } else {
      if ((await q("select count(*)::int n from rod.posts where p=$1 and at>now()-interval '10 minutes'", [p]))[0].n >= 40) throw new Err(429, "Слишком много подряд. Подождите несколько минут.");
      const ut = u ? await title(u) : ""; r = await q(`insert into rod.posts(k,p,cat,t,x,u,ut,i,vid,see) values($1,$2,$3,$4,$5,$6,$7,$8::text[],$9,$10::text[]) on conflict(k) do nothing returning ${PF}`, [k, p, cat, t, x, u, ut, i, vid, see]);
      if (r.length) bg(e, ring(e, p, see)); else r = await q(`select ${PF} from rod.posts where k=$1 and p=$2`, [k, p]);
    }
    return { m: r.map(mine), urls: await media(r) };
  }
  if (a == "unpost") {
    const r = await q(`update rod.posts set gone=true where id=$2 and not gone and ${VIS} and (p=$1 or $3) returning vid`, [s.p || "", Math.floor(Number(b.id)) || 0, !!s.admin]); if (!r.length) throw new Err(403, "Удалить можно только своё"); if (r[0].vid) bg(e, e.st.del(r[0].vid + ".mp4")); return {};
  }
  if (a == "like") {
    if (!s.p) throw new Err(400, "Сначала выберите себя из списка"); const r = await q(`update rod.posts set likes=case when $3 then array_append(array_remove(likes,$1),$1) else array_remove(likes,$1) end where id=$2 and not gone and ${VIS} returning likes`, [s.p, Math.floor(Number(b.id)) || 0, !!b.on]); if (!r.length) throw new Err(404, "Этой записи уже нет"); return r[0];
  }
  if (a == "pushkey") return { k: (await vapid(q)).pub };
  if (a == "push") {
    const ep = str(b.ep, 1200); if (!PUSH.test(ep)) throw new Err(400, "Этот браузер не поддерживает уведомления"); if (b.off) { await q("delete from rod.push where ep=$1", [ep]); return {} }
    if (!s.p) throw new Err(400, "Сначала выберите себя из списка"); await q("insert into rod.push(ep,sid,p) values($1,$2,$3) on conflict(ep) do update set sid=excluded.sid,p=excluded.p,sent=null", [ep, s.id, s.p]); return {};
  }
  if (a == "unsay") return e.tx(async (q) => {
    await q("select pg_advisory_xact_lock(720301)");
    const r = await q("update rod.chat set gone=true,t='',i='',v=nextval('rod.chat_v') where id=$1 and not gone and ($2 or p=$3) returning id", [Math.floor(Number(b.id) || 0), !!s.admin, s.p || '']); if (!r.length) throw new Err(403, "Можно удалить только своё сообщение"); return {};
  });
  if (a == "log") return { log: await q("select id,g,at,who,item,kind,before,after from rod.log order by id desc limit 150") };
  if (a == "undo") {
    const g = rnd(8);
    return e.tx(async (q) => {
      const r = await q("select * from rod.log where g=$1 order by id desc", [String(b.g)]); if (!r.length) throw new Err(404, "Правка не найдена");
      for (const x of r) if (x.kind == "photo" && !x.after && !s.admin && x.who !== s.name && !(x.before?.p || []).includes(s.p)) throw new Err(403, "Это фото убрал тот, кто на нём отмечен. Вернуть его может он сам или владелец древа");
      for (const x of r) {
        const o = (await q("select d,gone from rod.items where id=$1 for update", [x.item]))[0]; if (!o) continue;
        if (x.kind == "person") { if (o.gone && !s.admin) throw new Err(403, "Вернуть убранного человека может только владелец древа"); await guard(q, x.item, clean("person", o.d), x.before ? clean("person", x.before) : null) }
        if (x.before) await q("update rod.items set d=$2::text::jsonb,gone=false,rev=rev+1 where id=$1", [x.item, JSON.stringify(x.before)]); else await q("update rod.items set gone=true,rev=rev+1 where id=$1", [x.item]);
        await q("insert into rod.log(g,who,item,kind,before,after) values($1,$2,$3,$4,$5::text::jsonb,$6::text::jsonb)", [g, s.name, x.item, x.kind, o.gone ? null : JSON.stringify(o.d), x.before ? JSON.stringify(x.before) : null]);
      }
      return { g };
    });
  }
  if (a == "import") {
    if (!s.admin) throw new Err(403, "Нет прав"); if ((await q("select 1 from rod.items limit 1")).length) throw new Err(409, "Древо уже заполнено");
    return e.tx(async (q) => { let n = 0; for (const x of list(b.items, 500)) { if (!ID.test(String(x.id))) throw new Err(400, "Неверный номер"); await q("insert into rod.items(id,kind,ord,d) values($1,$2,$3,$4::text::jsonb)", [x.id, x.kind, ++n, JSON.stringify(clean(x.kind, x.d))]) } await set(q, "page", b.page); return { n } });
  }
  if (a == "password") {
    if (!s.admin) throw new Err(403, "Пароль меняет только владелец древа"); const p = pass(b.password);
    return e.tx(async (q) => { const h = (await q("select extensions.crypt($1, extensions.gen_salt('bf',11)) h", [p]))[0].h; await set(q, "pass", h); await q("delete from rod.sessions where token<>$1", [await sha(b.t)]); return {} });
  }
  throw new Err(400, "Неизвестный запрос");
}
