// الاتصال بالشيت: التسجيل، التقدم، إعادة الهدية، وعداد الأحداث. ما فيه مفاتيح ولا بيانات عملاء
window.NET = (() => {
  const C = window.CONFIG, get = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set = (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const on = () => !!C.sheetEndpoint, Q = "eng30.queue", P = "eng30.sync", SRC = "eng30.src";

  // null = ما وصل رد. الإرسال مرة تانية آمن، لأن الشيت بيعرف الـid
  async function post(body, ms = 30000) {
    if (!on()) return { status: "ok", gift: "sent", demo: true };
    const stop = new AbortController(), t = setTimeout(() => stop.abort(), ms);
    try { const r = await fetch(C.sheetEndpoint, { method: "POST", headers: { "Content-Type": "text/plain" }, body: JSON.stringify(body), signal: stop.signal }); return await r.json(); }
    catch (e) { return null; } finally { clearTimeout(t); }
  }

  /* مصدر الزيارة الأول */
  if (!get(SRC)) { const u = new URLSearchParams(location.search), k = n => (u.get("utm_" + n) || "").slice(0, 60); let ref = "";
    try { ref = document.referrer && new URL(document.referrer).host !== location.host ? new URL(document.referrer).host : ""; } catch (e) {}
    set(SRC, { source: k("source") || ref || "direct", medium: k("medium"), campaign: k("campaign"), content: k("content"), term: k("term"), first: true }); }
  const src = () => get(SRC) || {};

  /* التسجيل: بيتحفظ في الجهاز لحد ما الشيت يأكد الاستلام، وبعدها بيتمسح */
  let busy = false;
  async function flush() {
    if (busy) return null; busy = true; let last = null;
    try { for (let q = get(Q) || []; q.length; q = get(Q) || []) { last = await post(q[0]); if (!last || last.status === "error") break; set(Q, (get(Q) || []).slice(1)); dispatchEvent(new CustomEvent("registered", { detail: { id: q[0].id, res: last } })); } }
    finally { busy = false; }
    return last;
  }
  const register = v => { const s = src(); set(Q, [...(get(Q) || []), { ...v, source: s.source, medium: s.medium, campaign: s.campaign, content: s.content, term: s.term }]); return flush(); };

  /* التقدم: آخر حالة بس، صف واحد لكل مسجل */
  let timer;
  const sync = async () => { const p = get(P); if (!p || (get(Q) || []).length) return; const r = await post(p); if (r && r.status !== "error" && JSON.stringify(get(P)) === JSON.stringify(p)) set(P, null); };
  const progress = p => { if (!on()) return; set(P, { ...p, type: "progress" }); clearTimeout(timer); timer = setTimeout(sync, 1500); };

  /* الأحداث: أعداد بس، بدون أسماء ولا أرقام ولا نصوص */
  const quiet = navigator.doNotTrack === "1" || navigator.globalPrivacyControl === true;
  let counts = {};
  const track = (name, detail) => {
    if (quiet) return; const k = name + (detail ? "|" + detail : ""); counts[k] = (counts[k] || 0) + 1;
    if (window.gtag && C.analytics && C.analytics.ga4) window.gtag("event", name, detail ? { detail } : {});
  };
  const beat = () => { if (!on() || !Object.keys(counts).length) return; const s = src(), b = JSON.stringify({ type: "events", e: counts, source: s.source, campaign: s.campaign }); counts = {};
    try { if (!navigator.sendBeacon(C.sheetEndpoint, new Blob([b], { type: "text/plain" }))) throw 0; } catch (e) { fetch(C.sheetEndpoint, { method: "POST", mode: "no-cors", keepalive: true, body: b }).catch(() => {}); } };
  addEventListener("visibilitychange", () => document.visibilityState === "hidden" && beat()); addEventListener("pagehide", beat);
  if (src().first) { set(SRC, { ...src(), first: false }); track("new_visitor"); }

  /* Google Analytics اختياري: ما بيشتغل إلا لو في رقم في config.js والزائر وافق */
  if (C.analytics && C.analytics.ga4 && !quiet) {
    const go = () => { window.dataLayer = window.dataLayer || []; window.gtag = function () { dataLayer.push(arguments); }; gtag("js", new Date()); gtag("config", C.analytics.ga4); const s = document.createElement("script"); s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + C.analytics.ga4; document.head.append(s); };
    const ok = get("eng30.consent"); if (ok) go(); else if (ok === null) { const b = document.getElementById("consentBar"); b.hidden = false; b.addEventListener("click", e => { const v = e.target.dataset.ok; if (v === undefined) return; set("eng30.consent", v === "1"); b.hidden = true; if (v === "1") go(); }); }
  }

  addEventListener("online", () => flush().then(sync)); setTimeout(() => flush().then(sync), 1200);
  return { post, register, progress, track, get, set, waiting: id => (get(Q) || []).some(x => x.id === id) };
})();
