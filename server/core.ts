// Логика сайта. q(sql, params) выполняет запрос, tx(f) - транзакцию, st - хранилище файлов.
type Q = (s: string, p?: unknown[]) => Promise<any[]>;
export type Env = { q: Q; tx: <T>(f: (q: Q) => Promise<T>) => Promise<T>; st: { put(p: string, b: Uint8Array): Promise<void>; sign(p: string[], sec: number): Promise<Record<string, string>> }; ip: string };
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
  if (kind == "photo") { const i = file(d.i); if (!i) throw new Err(400, "Нет фото"); return { i, t: str(d.t, 120), c: str(d.c, 600), w: !!d.w, o: /^[\d.]+% [\d.]+%$/.test(d.o || "") ? d.o : "", p: ids(d.p, 40) } }
  if (kind == "memo") { const t = str(d.t, 4000), p = ids([d.p], 1)[0]; if (!t || !p) throw new Err(400, "Напишите воспоминание"); return { p, t, by: str(d.by, 40) } }
  if (kind == "event") { const y = str(d.y, 12), t = str(d.t, 600); if (!y || !t) throw new Err(400, "Впишите год и событие"); return { y, c: d.c ? col(d.c) : "", t } }
  throw new Err(400, "Неизвестный тип");
}
const get = async (q: Q, k: string) => (await q("select v from rod.settings where k=$1", [k]))[0]?.v;
const set = (q: Q, k: string, v: unknown) => q("insert into rod.settings(k,v) values($1,$2::text::jsonb) on conflict(k) do update set v=excluded.v", [k, JSON.stringify(v)]);
async function urls(e: Env, want: string[]) {
  const c = await get(e.q, "signed"), now = Date.now(), ok = c && c.exp > now + 864e5, u: Record<string, string> = ok ? c.u : {}, miss = want.filter((p) => !u[p]);
  if (miss.length) { Object.assign(u, await e.st.sign(miss, 7 * 86400)); await set(e.q, "signed", { exp: ok ? c.exp : now + 7 * 864e5, u }) }
  return Object.fromEntries(want.map((p) => [p, u[p]]));
}
const last = async (q: Q) => (await q("select coalesce(max(id),0)::int n from rod.log"))[0].n;
const files = (it: any[], page: any) => { const s = new Set<string>(Object.keys(page?.al || {})); for (const x of it) { const d = x.d; if (d.ph) { s.add(d.ph + ".jpg"); s.add(d.ph + "-t.jpg") } (d.dc || []).forEach((f: string) => s.add(f + ".jpg")); if (d.i) s.add(d.i + ".jpg") } return [...s] };
async function newSession(q: Q, name: string, admin: boolean) { const t = rnd(); await q("insert into rod.sessions(token,name,admin) values($1,$2,$3)", [await sha(t), name, admin]); return { t, name, admin } }
const pass = (v: unknown) => { const s = typeof v == "string" ? v : ""; if (s.length < 8 || s.length > 72) throw new Err(400, "Пароль: от 8 до 72 знаков"); return s };
const who = (v: unknown) => { const s = str(v, 40); if (!s) throw new Err(400, "Впишите своё имя"); return s };
async function limit(e: Env) {
  await e.q("delete from rod.tries where at<now()-interval '1 hour'");
  const r = (await e.q("select count(*) filter (where ip=$1 and at>now()-interval '15 minutes')::int a, count(*)::int b from rod.tries", [await sha(e.ip)]))[0];
  if (r.a >= 10 || r.b >= 200) throw new Err(429, "Слишком много попыток. Подождите 15 минут.");
}
const fail = async (e: Env) => { await e.q("insert into rod.tries(ip) values($1)", [await sha(e.ip)]) };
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
    await limit(e); const h = await sha(String(b.i || "")), v = (await q("select i.p,i.name,i.admin,i.kind,i.used is null and i.exp>now() ok from rod.invites i where i.token=$1", [h]))[0];
    if (!v) await fail(e); const me = s ? { name: s.name, admin: s.admin, same: !!v && s.p === v.p } : null;
    if (a == "peek") return { ok: !!v?.ok, name: v?.ok ? v.name : "", kind: v?.kind || "", me };
    if (!v?.ok) throw new Err(410, "Эта ссылка уже использована или устарела. Попросите прислать новую.");
    if (s?.admin && !me!.same) throw new Err(409, "На этом устройстве открыт вход владельца древа. Ссылку для родных откройте на их устройстве.");
    return e.tx(async (q) => {
      const u = (await q("update rod.invites set used=now() where token=$1 and used is null and exp>now() returning p,name,admin,kind", [h]))[0]; if (!u) throw new Err(410, "Эта ссылка уже использована. Попросите прислать новую.");
      const t = rnd(); await q("insert into rod.sessions(token,name,admin,p,via,dev) values($1,$2,$3,$4,$5,$6)", [await sha(t), u.name, u.admin, u.p, u.kind, str(b.dev, 40)]);
      if (s && !s.admin) await q("delete from rod.sessions where id=$1", [s.id]); return { t, name: u.name, admin: u.admin };
    });
  }
  if (!s) throw new Err(401, "Войдите ещё раз");
  if (a == "logout") { await q("delete from rod.sessions where token=$1", [await sha(b.t)]); return {} }
  if (a == "load") { const items = await q("select id,kind,ord,d,rev from rod.items where not gone order by ord,id"), page = await get(q, "page") || {}; return { me: s, rv: await last(q), items, page, urls: await urls(e, files(items, page)) } }
  if (a == "upload") {
    const raw = String(b.data || ""); if (raw.length > 4e6) throw new Err(413, "Фото слишком большое");
    const bin = Uint8Array.from(atob(raw), (c) => c.charCodeAt(0)); if (bin[0] != 0xff || bin[1] != 0xd8 || bin[2] != 0xff) throw new Err(400, "Нужен снимок JPEG");
    const base = b.base ? file(b.base) : "u/" + rnd(10); if (!/^u\/[0-9a-f]{20}$/.test(base)) throw new Err(400, "Неверное имя файла");
    await e.st.put(base + (b.thumb ? "-t" : "") + ".jpg", bin); return { base };
  }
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
        if (o && x.gone) {
          if (o.kind == "photo" && !s.admin && !(o.d.p || []).includes(s.p) && !(await q("select 1 from rod.log where item=$1 and before is null and who=$2 limit 1", [x.id, s.name])).length) throw new Err(403, "Удалить фото может тот, кто на нём отмечен или кто его добавил");
          await q("update rod.items set gone=true,rev=rev+1 where id=$1", [x.id]); await q("insert into rod.log(g,who,item,kind,before) values($1,$2,$3,$4,$5::text::jsonb)", [g, s.name, x.id, o.kind, JSON.stringify(o.d)]); out.push({ id: x.id, gone: true }); continue }
        const kind = o ? o.kind : String(x.kind), c: any = clean(kind, x.d); if (kind == "memo") c.by = o ? o.d.by : s.name; const d = JSON.stringify(c);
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
    if (a == "invite" && !s.admin && (await q("select count(*)::int n from rod.sessions where p=$1 and via<>'home' and seen>now()-interval '400 days'", [p]))[0].n >= 3) throw new Err(409, "Уже три устройства. Отключите то, которым не пользуетесь.");
    const i = rnd(20); return e.tx(async (q) => {
      await q("delete from rod.invites where p=$1 and used is null and (exp<now() or kind='link' and $2='invite')", [p, a]);
      await q("insert into rod.invites(token,p,name,admin,kind,by,exp) values($1,$2,$3,$4,$5,$6,now()+$7::interval)", [await sha(i), p, [o.d.n, o.d.f].filter(Boolean).join(" ").slice(0, 40), s.admin && self, a == "home" ? "home" : "link", s.name, a == "home" ? "30 days" : "3 days"]); return { i };
    });
  }
  if (a == "devices") {
    if (!own) return { d: [], inv: [], own: false }; const w = s.admin ? "" : " and p=$1", v = s.admin ? [] : [s.p];
    return { own: true, lock: !!(await get(q, "lock")), d: (await q(`select id::int id,name,p,dev,via,created,seen,admin from rod.sessions where seen>now()-interval '400 days'${w} order by name,seen desc`, v)).map((x) => ({ ...x, cur: x.id === s.id })), inv: await q(`select id::int id,name,p,exp from rod.invites where used is null and exp>now() and kind='link'${w} order by name`, v) };
  }
  if (a == "revoke") {
    if (!own) throw new Err(403, "Нет прав"); const k = Math.floor(Number(b.id) || 0), [w, v] = s.admin ? ["", [k]] : [" and p=$2", [k, s.p]]; if (k === s.id) throw new Err(400, "Для этого устройства нажмите «Выйти»");
    const r = b.inv ? await q(`delete from rod.invites where id=$1${w} returning id`, v) : await q(`delete from rod.sessions where id=$1${w} returning p`, v); if (!r.length) throw new Err(404, "Уже отключено");
    if (!b.inv && r[0].p) await q("delete from rod.invites where p=$1 and kind='home' and used is null", [r[0].p]); return {};
  }
  if (a == "lock") { if (!s.admin) throw new Err(403, "Нет прав"); await set(q, "lock", !!b.on); return {} }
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
    return { v: top, rv: await last(q), more: !v && r.length == N, m: r.sort((x, y) => x.id - y.id).map(({ who, v: _, ...x }) => ({ ...x, my: s.admin || x.p === s.p })), urls: await urls(e, r.flatMap((x) => x.i ? [x.i + ".jpg", x.i + "-t.jpg"] : [])) };
  }
  if (a == "say") {
    const t = str(b.m, 3000), i = file(b.i), p = s.p, k = String(b.k); if (!p) throw new Err(400, "Сначала выберите себя из списка"); if (!t && !i) throw new Err(400, "Напишите сообщение");
    if (!/^[\w-]{8,40}$/.test(k)) throw new Err(400, "Неверный номер"); if (i && !/^u\/[0-9a-f]{20}$/.test(i)) throw new Err(400, "Неверное имя файла");
    return e.tx(async (q) => {
      await q("select pg_advisory_xact_lock(720301)");
      if ((await q("select count(*)::int n from rod.chat where p=$1 and at>now()-interval '1 minute'", [p]))[0].n >= 30) throw new Err(429, "Слишком много сообщений подряд. Подождите минуту.");
      await q("insert into rod.chat(k,who,p,t,i,r) values($1,$2,$3,$4,$5,$6) on conflict(k) do nothing", [k, s.name, p, t, i, num(b.r || 1, .2, 5)]); return {};
    });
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
