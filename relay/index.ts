// Посредник для «Наш род»: часть операторов обрывает большие ответы базы. Пропускает только запросы этого сайта, ничего не хранит и не пишет в журнал
const S = "https://ekpweweshtjggxoglblr.supabase.co", O = Bun.env.SITE || "https://vladimir3-3.github.io";
const GET = /^\/storage\/v1\/object\/sign\/rod\/[uv]\/[\w.-]+$/, PUT = /^\/storage\/v1\/object\/upload\/sign\/rod\/v\/[\w.-]+$/;
const C = { "Access-Control-Allow-Origin": O, "Vary": "Origin, Accept-Encoding" };
const pick = (h: Headers, k: string[]) => { const o: Record<string, string> = {}; for (const x of k) { const v = h.get(x); if (v) o[x] = v } return o };
const no = (s: number) => new Response(null, { status: s, headers: C });
Bun.serve({
  port: Number(Bun.env.PORT || 3000), hostname: "0.0.0.0", idleTimeout: 120, maxRequestBodySize: 50e6,
  error: () => no(502),
  async fetch(r) {
    const u = new URL(r.url), p = u.pathname;
    if (p == "/ok") return new Response("ok");
    if (r.method == "OPTIONS") return new Response(null, { status: 204, headers: { ...C, "Access-Control-Allow-Methods": "GET,HEAD,POST,PUT", "Access-Control-Allow-Headers": "content-type,x-upsert,cache-control,range", "Access-Control-Max-Age": "86400" } });
    if (p == "/rod" && r.method == "POST") {
      if (r.headers.get("origin") != O) return no(403);
      if (Number(r.headers.get("content-length") || 0) > 5e6) return no(413);
      const a = await fetch(S + "/functions/v1/rod", { method: "POST", headers: { "content-type": "text/plain", origin: O }, body: await r.arrayBuffer(), signal: AbortSignal.timeout(60e3) });
      const b = new Uint8Array(await a.arrayBuffer()), z = b.length > 1000 && /\bgzip\b/.test(r.headers.get("accept-encoding") || "");
      return new Response(z ? Bun.gzipSync(b) : b, { status: a.status, headers: { ...C, "Content-Type": "application/json", "Cache-Control": "no-store", ...(z ? { "Content-Encoding": "gzip" } : {}) } });
    }
    const get = (r.method == "GET" || r.method == "HEAD") && GET.test(p), put = r.method == "PUT" && PUT.test(p);
    if (!get && !put) return no(404);
    const a = await fetch(S + p + u.search, { method: r.method, redirect: "manual", body: put ? r.body : undefined, headers: { ...pick(r.headers, get ? ["range", "if-none-match", "if-range"] : ["content-type", "x-upsert", "cache-control"]), "accept-encoding": "identity" } });
    return new Response(a.body, { status: a.status, headers: { ...C, ...pick(a.headers, ["content-type", "content-length", "content-range", "accept-ranges", "etag", "last-modified", "cache-control"]), "X-Content-Type-Options": "nosniff" } });
  },
});
