{
  const C = window.CONFIG, $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
  // أي كلمة إنجليزية أو رقم جوه نص عربي بيتعزل عشان ترتيبه ما يتقلب
  const mix = s => String(s).replace(/[&<>"]/g, c => "&#" + c.charCodeAt(0) + ";").replace(/&#\d+;|[A-Za-z0-9][A-Za-z0-9'’.,:/+-]*(?:(?: +|, | \/ )[A-Za-z0-9][A-Za-z0-9'’.,:/+-]*)*/g, m => m[0] === "&" ? m : `<bdi>${m}</bdi>`);
  const wa = text => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(text)}`;
  const icon = d => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const I = {
    tick: icon('<path d="M4 13l5 5L20 6"/>'), lock: icon('<path d="M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4"/>'),
    sun: icon('<circle cx="12" cy="12" r="4.500"/><path d="M12 1.500v3M12 19.500v3M1.500 12h3M19.500 12h3M4.600 4.600l2 2M17.400 17.400l2 2M4.600 19.400l2-2M17.400 6.600l2-2"/>'),
    moon: icon('<path d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z"/>'), out: icon('<path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/>')
  };

  /* الحفظ */
  // الوعد بالهدية بيظهر للزوار بعد ربط الشيت بس، عشان ما نوعد بحاجة ما بتوصل
  const giftOn = () => !!(C.gift && C.gift.on && C.sheetEndpoint);
  const KEY = "eng30.user", DRAFT = "eng30.draft";
  const read = (s, k) => { try { return JSON.parse(s().getItem(k)); } catch (e) { return null; } };
  const write = (s, k, v) => { try { v === null ? s().removeItem(k) : s().setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
  const local = () => localStorage, session = () => sessionStorage;
  let user = read(local, KEY);
  // done: { "1": "full" | "short" }
  const saveUser = () => write(local, KEY, user);

  /* الحسابات */
  const stats = () => {
    const done = Object.keys(user.done).length, next = Math.min(done + 1, 30);
    const min = Object.values(user.done).reduce((a, k) => a + (k === "short" ? C.minutesShort : C.minutesFull), 0);
    return { done, next, left: 30 - done, pct: Math.round(done / 30 * 100), min, phase: C.phases.find(p => next <= p.to) };
  };
  const inPhase = p => { let n = 0; for (let d = p.from; d <= p.to; d++) if (user.done[d]) n++; return Math.round(n / (p.to - p.from + 1) * 100); };
  const phaseOf = n => C.phases.find(p => n <= p.to);
  const MONTHS = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
  const date = (iso, plus = 0) => { const [y, m, d] = iso.split("-").map(Number), t = new Date(y, m - 1, d + plus); return mix(`${t.getDate()} ${MONTHS[t.getMonth()]} ${t.getFullYear()}`); };
  const today = () => { const t = new Date(); return [t.getFullYear(), t.getMonth() + 1, t.getDate()].map(n => String(n).padStart(2, "0")).join("-"); };
  const hours = m => { const h = Math.floor(m / 60), r = m % 60; return mix([h ? h + " ساعة" : "", r || !h ? r + " دقيقة" : ""].filter(Boolean).join(" و ")); };

  // تخصص المهندس وهدفه بيدخلوا في الـPrompt براهم
  const FIELDS = { "مدني": "civil engineering", "معماري": "architectural engineering", "كهرباء": "electrical engineering", "ميكانيكا": "mechanical engineering", "إلكترونيات واتصالات": "electronics and telecommunications engineering", "حاسوب وبرمجيات": "computer and software engineering", "نفط وتعدين": "petroleum and mining engineering", "كيميائي": "chemical engineering", "طبي": "biomedical engineering", "زراعي": "agricultural engineering", "مساحة": "surveying engineering", "صناعي": "industrial engineering", "تخصص تاني": "" };
  const GOALS = { "الحصول على وظيفة أفضل": "to get a better job", "الترقية الوظيفية": "to get promoted", "العمل في الخارج": "to work abroad", "التعامل مع العملاء الأجانب": "to work with international clients", "تطوير الذات": "to develop myself professionally", "هدف آخر": "" };
  const mine = p => p.replace("{field}", FIELDS[user.field] || "one you should ask me about before we start").replace("{goal}", GOALS[user.goal] || "one you should ask me about before we start");
  const opts = (list, first) => `<option value="">${first}</option>` + Object.keys(list).map(x => `<option>${x}</option>`).join("");
  // السجلوا قبل حفظ التخصص بيختاروه هنا مرة واحدة
  const ask = () => user.level === "B2" && !(user.field && user.goal) ? `<div class="quick"><p>اختار تخصصك وهدفك مرة واحدة، عشان الـ<bdi>Prompt</bdi> يتفصل على شغلك</p>${user.field ? "" : `<select data-mine="field" aria-label="التخصص الهندسي">${opts(FIELDS, "اختار تخصصك")}</select>`}${user.goal ? "" : `<select data-mine="goal" aria-label="الهدف الأساسي" style="margin-top:8px">${opts(GOALS, "اختار هدفك")}</select>`}</div>` : "";

  /* لوحة المشروع */
  function plan() {
    // مستوى لسه ما عنده دروس
    if (!LESSONS[user.level]) {
      $("app").innerHTML = `<div class="narrow" style="padding-top:40px"><h1 class="hi">أهلاً يا باشمهندس ${esc(user.name)}</h1>
        ${giftOn() ? `<p class="gift">تسجيلك وصل، وهديتك في الطريق لإيميلك. لو ما لقيتها، شوف الـ<bdi>Spam</bdi></p>` : ""}
        <h2 style="margin-top:24px">خطة ${mix(user.level)} لسه بتتجهز</h2><p style="margin:12px 0 20px">حتلقاها هنا أول ما تنزل. ولحد ما تجهز، ممكن تثبت أساسك بخطة ${mix("B1")}</p>
        <button class="btn wide" data-level="B1">افتح خطة ${mix("B1")}</button></div>`;
      return;
    }
    const s = stats(), finished = s.done === 30;
    $("app").innerHTML = `<div class="wrap dash">
      <h1 class="hi">أهلاً يا باشمهندس ${esc(user.name)}</h1>
      ${giftOn() && !Object.keys(user.done).length ? `<p class="gift">هديتك في الطريق لإيميلك. لو ما لقيتها، شوف الـ<bdi>Spam</bdi></p>` : ""}
      <p style="font-size:20px;font-weight:600">${finished ? "تم تسليم المشروع" : s.done ? "المشروع ماشي، نكمل؟" : "مشروعك جاهز، نبدأ التنفيذ؟"}</p>
      <div class="score">
        <div class="now dark">
          <div class="top2"><div><p class="kick">نسبة الإنجاز</p><span class="pct">${s.pct}%</span></div><p class="cnt"><b><bdi>${s.done} / 30</bdi></b>يوم</p></div>
          <div class="bar" role="img" aria-label="نسبة الإنجاز ${s.pct}%">${C.phases.map(p => `<i style="--p:${inPhase(p)}%"></i>`).join("")}</div>
          <p>المرحلة الحالية: <b>${s.phase.ar}</b> <bdi>${s.phase.en}</bdi>، اكتمل منها <bdi>${inPhase(s.phase)}%</bdi></p>
          <a class="btn wide" href="${finished ? "#handover" : "#day-" + s.next}">${finished ? "رسالة التسليم" : mix((s.done ? "واصل من اليوم " : "ابدأ اليوم ") + s.next)}</a>
          <button class="btn line wide" type="button" data-share>شارك إنجازك</button>
        </div>
        <dl class="facts">
          <div><dt>المستوى</dt><dd><bdi>${user.level}</bdi></dd></div>
          <div><dt>وقت الدراسة التقديري</dt><dd>${hours(s.min)}</dd></div>
          <div><dt>الأيام المكتملة</dt><dd>${mix(s.done + "")}</dd></div>
          <div><dt>الأيام المتبقية</dt><dd>${mix(s.left + "")}</dd></div>
          <div><dt>بداية المشروع</dt><dd>${date(user.start)}</dd></div>
          <div><dt>التسليم المتوقع</dt><dd>${date(user.start, 29)}</dd></div>
        </dl>
      </div>
      <section class="band" style="padding-top:44px"><h2>جدول التنفيذ</h2>
        <div class="keys"><span><i class="o"></i>متاح للدراسة</span><span><i class="d"></i>تم التنفيذ</span><span><i></i>لم يفتح بعد</span></div>
        <div class="plan">${C.phases.map(p => `<div class="phase ${p === s.phase ? "on" : ""}"><header><h3>${p.ar}</h3><span class="en">${p.en}</span><span><bdi>${inPhase(p)}%</bdi></span></header>
          <div class="cal">${Array.from({ length: p.to - p.from + 1 }, (_, i) => cell(p.from + i, s)).join("")}</div></div>`).join("")}</div>
      </section>
      ${C.preview ? `<div class="gap tools" style="margin-top:44px"><p>أدوات المراجعة لريم بس، ما بتظهر في الموقع النهائي</p>
        <button class="txt" data-jump="14">جرب بعد ${mix("14")} يوم</button><button class="txt" data-jump="29">جرب اليوم ${mix("30")}</button><button class="txt" data-jump="0">صفر التقدم</button>${["A1", "A2", "B1", "B2"].map(v => `<button class="txt" data-level="${v}">افتح <bdi>${v}</bdi></button>`).join("")}<button class="txt" data-jump="out">سجل من جديد</button></div>` : ""}
    </div>`;
  }
  const cell = (n, s) => user.done[n] ? `<a class="day done" href="#day-${n}" aria-label="اليوم ${n}، تم التنفيذ">${n}${I.tick}</a>`
    : n === s.next ? `<a class="day open" href="#day-${n}" aria-label="اليوم ${n}، متاح للدراسة">${n}</a>`
    : `<span class="day" role="img" aria-label="اليوم ${n}، لم يفتح بعد">${n}${I.lock}</span>`;

  /* اليوم */
  let short = false;
  const ai = p => p ? `<div class="ai"><p>${esc(mine(p))}</p><button class="btn line wide" type="button" data-copy><bdi>Copy Prompt</bdi></button><a class="btn line wide" href="https://chatgpt.com/" target="_blank" rel="noopener">افتح <bdi>ChatGPT</bdi></a></div>` : "";
  // نفس بطاقة اليوم في هوية ريم: رقم في دائرة، عنوان، وتسمية إنجليزية
  const card = (t, i) => `<article class="card"><header><span class="dot">${i + 1}</span><h3>${mix(t.title)}</h3><span class="pill">${esc(t.skill)}</span></header>
      <p class="meta"><span>${mix(t.min + (t.min > 10 ? " دقيقة" : " دقائق"))}</span>${t.source ? `<span>المصدر: ${mix(t.source)}</span>` : ""}${t.len ? `<span>${mix(t.len)}</span>` : ""}</p>
      ${t.source ? (t.url ? `<a class="btn wide" href="${esc(t.url)}" target="_blank" rel="noopener">افتح الدرس ${I.out}</a>` : `<span class="btn off wide">الرابط بينضاف قريب</span>`) : ""}
      ${t.also ? `<a class="btn line wide" href="${esc(t.also.url)}" target="_blank" rel="noopener"><span>${t.also.note ? t.also.note + ": " : ""}${mix(t.also.title)}${t.also.len ? " " + mix(t.also.len) : ""}</span> ${I.out}</a>` : ""}
      <ol class="steps">${t.steps.map(x => `<li><span>${mix(x)}</span></li>`).join("")}</ol>
      ${t.spell ? `<p class="words"><b>كلمات الإملاء:</b> <bdi>${esc(t.spell)}</bdi></p>` : ""}
      ${t.words ? `<p class="words"><b>كلمات اليوم:</b> <bdi>${esc(t.words)}</bdi><br><span class="muted">سجل معاها <bdi>5</bdi> كلمات جديدة من الدرس</span></p>` : ""}
      ${t.vocab ? `<div class="voc">${t.vocab.map(([en, ar, def, ex, you]) => `<details><summary><bdi>${esc(en)}</bdi>${t.test ? "" : `<span>${ar}</span>`}</summary>${t.test ? `<p>${ar}</p>` : ""}<div dir="ltr" lang="en"><p>${esc(def)}</p><p><b>Example:</b> ${esc(ex)}</p><p><b>Your turn:</b> ${esc(you)}</p></div></details>`).join("")}</div>` : ""}
      <div class="do"><b>المهمة:</b><p>${mix(t.task)}</p>${t.extra ? `<p><bdi><b class="say2">${esc(t.extra.text)}</b></bdi></p><a href="${esc(t.extra.url)}" target="_blank" rel="noopener">اسمع نطقها من هنا</a>` : ""}</div>
      ${ai(t.prompt)}</article>`;
  const quick = d => { const p = (d.tasks.find(t => t.main) || {}).prompt || d.tasks.map(t => t.prompt).filter(Boolean).pop(); return `<article class="card"><header><h3>خطة ${mix(C.minutesShort + " دقائق")}</h3><span class="pill">Quick version</span></header>
      <ol class="steps"><li><span>اقرا المثال ده بصوت عالي 3 مرات<br><bdi><b>${esc(d.ex)}</b></bdi></span></li><li><span>غير في المثال واكتب 3 جمل عنك انت</span></li><li><span>افتح الـ<bdi>Prompt</bdi> وجاوب على أول سؤالين بس</span></li></ol>${ai(p)}</article>`; };

  function day(n) {
    const s = stats();
    if (n > s.next && !user.done[n]) return location.replace("#plan");
    const d = (window.LESSONS[user.level] || [])[n - 1], ph = phaseOf(n), done = user.done[n];
    $("app").innerHTML = `<div class="narrow dayhead"><a href="#plan">رجوع لجدول التنفيذ</a>` + (d ? `
      <div class="dark head"><p class="kick">اليوم ${mix(n + "")}، مرحلة ${ph.ar}${d.review ? ` <span class="pill">Review</span>` : ""}</p><h1>${mix(d.title)}</h1>
        <p>بنهاية اليوم حتكون قادر ${mix(d.goal)}</p>
        <div class="bar" aria-hidden="true">${C.phases.map(p => `<i class="${p === ph ? "on" : p.to < n ? "past" : ""}"></i>`).join("")}</div></div>
      <div class="quick"><button class="txt" type="button" data-quick aria-expanded="${short}">${short ? `ارجع للخطة الكاملة، ${mix("45 دقيقة")}` : "ما عندك زمن اليوم؟"}</button>
        ${short ? "" : `<p>حتى لو يومك مضغوط شديد، خصص ${mix("10 دقائق")} بس عشان ما تقطع استمراريتك</p>`}</div>
      ${ask()}${short ? quick(d) : d.tasks.map(card).join("")}
      <div class="finish">${done ? `<p style="font-weight:800;font-size:21px">اليوم ده تم تنفيذه</p>
          ${n === 30 ? `<a class="btn" href="#handover">رسالة التسليم</a>` : `<a class="btn" href="#day-${n + 1}">اليوم ${mix(n + 1 + "")}</a>`}
          <button class="btn line" type="button" data-share>شارك إنجازك</button>`
        : `<button class="btn" type="button" data-done="${n}">تم التنفيذ ${I.tick}</button>`}</div>`
      : `<h2 style="margin-top:20px">خطة ${mix(user.level)} لسه بتتجهز</h2><p>حتلقاها هنا أول ما تنزل. ولحد ما تجهز، ممكن تثبت أساسك بخطة ${mix("B1")}</p><button class="btn" data-level="B1">افتح خطة ${mix("B1")}</button>`) + `</div>`;
  }

  /* التسليم */
  function handover() {
    if (stats().done < 30) return location.replace("#plan");
    $("app").innerHTML = `<div class="narrow end"><h1>تم التسليم<br><span class="red">يا باشمهندس</span></h1>
      <p>قبل ${mix("30")} يوم دراسة انت قررت تبدأ مشروع تطوير الإنجليزي بتاعك، واليوم قدرت تكمله</p>
      <p><b>ودي في حد ذاتها حاجة تستحق إنك تفتخر بيها</b></p>
      <p>خلال الفترة الفاتت جربت تتعلم براسك، وعرفت الحاجات البتقدر تعملها والحاجات البتحتاج فيها مساعدة</p>
      ${(window.LESSONS[user.level] || {}).end || ""}
      <p>لو حاسس إنك محتاج زول يتابع معاك، يصحح ليك أخطاءك، ويديك فرصة تمارس اللغة بصورة مستمرة، حنكون مبسوطين إنك تكون جزء من طلابنا</p>
      <a class="btn" href="${wa(C.messages.course)}" target="_blank" rel="noopener">اعرف تفاصيل الكورس</a>
      <button class="btn line" type="button" data-share>شارك إنجازك</button><a href="#plan">رجوع لجدول التنفيذ</a></div>`;
  }

  /* التنقل */
  function route() {
    let h = location.hash.slice(1) || (user ? "plan" : "home");
    const inner = /^(plan|handover|day-\d+)$/.test(h);
    if (inner && !user) h = "start";
    if (h === "start" && user) h = "plan";
    const app = inner && user || h === "plan";
    $("home").hidden = app || h === "start"; $("start").hidden = h !== "start"; $("app").hidden = !app;
    if (app) h === "handover" ? handover() : h === "plan" ? plan() : day(Math.min(30, Math.max(1, +h.slice(4))));
    scrollTo(0, 0);
  }
  document.addEventListener("change", e => { const k = e.target.dataset.mine; if (k && e.target.value) { user[k] = e.target.value; saveUser(); day(+location.hash.slice(5)); } });
  addEventListener("hashchange", () => { short = false; route(); });

  document.addEventListener("click", async e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.done) {
      const n = +b.dataset.done; user.done[n] = short ? "short" : "full"; saveUser(); short = false;
      n === 30 ? location.hash = "handover" : (day(n), document.querySelector(".finish").scrollIntoView({ block: "center" }));
    } else if ("quick" in b.dataset) { short = !short; day(+location.hash.slice(5)); }
    else if ("copy" in b.dataset) {
      const p = b.previousElementSibling; let ok = true;
      try { await navigator.clipboard.writeText(p.textContent); } catch (x) { const r = document.createRange(); r.selectNodeContents(p); getSelection().removeAllRanges(); getSelection().addRange(r); try { ok = document.execCommand("copy"); } catch (y) { ok = false; } }
      b.textContent = ok ? "تم النسخ" : "النص متحدد، انسخه من جهازك";
      setTimeout(() => b.innerHTML = "<bdi>Copy Prompt</bdi>", 2200);
    } else if ("share" in b.dataset) share();
    else if (b.dataset.level) { user.level = b.dataset.level; user.done = {}; saveUser(); plan(); scrollTo(0, 0); }
    else if (b.dataset.jump) {
      if (b.dataset.jump === "out") { user = null; write(local, KEY, null); location.hash = "start"; return; }
      user.done = {}; for (let i = 1; i <= +b.dataset.jump; i++) user.done[i] = "full"; saveUser(); plan(); scrollTo(0, 0);
    }
  });

  /* الاستمارة */
  const CODES = [["249", "السودان"], ["966", "السعودية"], ["971", "الإمارات"], ["974", "قطر"], ["968", "عمان"], ["965", "الكويت"], ["973", "البحرين"], ["20", "مصر"], ["218", "ليبيا"], ["211", "جنوب السودان"], ["256", "أوغندا"], ["251", "إثيوبيا"], ["254", "كينيا"], ["250", "رواندا"], ["90", "تركيا"], ["60", "ماليزيا"], ["91", "الهند"], ["44", "بريطانيا"], ["353", "أيرلندا"], ["49", "ألمانيا"], ["31", "هولندا"], ["1", "أمريكا وكندا"], ["61", "أستراليا"], ["", "دولة تانية"]];
  $("code").innerHTML = CODES.map(([c, n]) => `<option value="${c}">${n}${c ? " \u2066+" + c + "\u2069" : ""}</option>`).join("");
  $("field").innerHTML = opts(FIELDS, "اختار تخصصك");
  $("goal").innerHTML = opts(GOALS, "اختار هدفك");
  $("levels").innerHTML = ["A1", "A2", "B1", "B2", "ما عارف مستواي"].map((x, i) => `<label><input type="radio" name="level" id="lv${i}" value="${i < 4 ? x : "?"}">${x}</label>`).join("");
  const F = ["name", "code", "phone", "email", "field", "goal", "consent"], form = $("form");
  const level = () => (form.querySelector("[name=level]:checked") || {}).value || "";
  const values = () => { const v = { level: level() }; F.forEach(k => v[k] = k === "consent" ? $(k).checked : $(k).value.trim()); return v; };
  const sync = () => { const q = level() === "?"; $("go").hidden = q; $("unknown").hidden = !q; };
  const draft = read(session, DRAFT);
  if (draft) { F.forEach(k => k === "consent" ? $(k).checked = draft[k] : draft[k] !== undefined && ($(k).value = draft[k])); const r = [...form.querySelectorAll("[name=level]")].find(x => x.value === draft.level); if (r) r.checked = true; }
  sync();
  $("lvl").href = wa(C.messages.level);
  form.addEventListener("input", () => { write(session, DRAFT, values()); $("err").textContent = ""; sync(); });

  // الأرقام العربية بتتحول لإنجليزية، والصفر الأول بينشال
  const phone = v => { const p = v.phone.replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/[^\d+]/g, ""); 
    const full = p.startsWith("+") ? p.slice(1) : p.startsWith("00") ? p.slice(2) : v.code ? (p.startsWith(v.code) && p.length > 10 ? p : v.code + p.replace(/^0+/, "")) : ""; return /^\d{9,15}$/.test(full) ? "+" + full : ""; };
  const check = v => !v.name ? ["name", "اكتب اسمك"] : !phone(v) ? ["phone", v.code ? "راجع رقم الواتساب، فيه أرقام ناقصة أو زايدة" : "اكتب الرقم كامل ويبدأ بعلامة +"] : giftOn() && !/^[^\s@<>"']+@[^\s@<>"']+\.[^\s@.<>"']{2,}$/.test(v.email) ? ["email", "راجع الإيميل، عشان الهدية توصلك"] : !v.field ? ["field", "اختار تخصصك الهندسي"] : !v.level ? ["lv0", "اختار مستواك"] : !v.goal ? ["goal", "اختار هدفك الأساسي"] : null;
  // نفس التسجيل ليه id واحد، والشيت بيتجاهل المكرر
  const send = v => { if (!C.sheetEndpoint) return; fetch(C.sheetEndpoint, { method: "POST", mode: "no-cors", keepalive: true, headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ id: v.id, date: new Date().toISOString(), name: v.name, phone: phone(v), email: v.email, field: v.field, level: v.level, goal: v.goal, consent: v.consent }) }).catch(() => {}); };
  const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  $("lvl").addEventListener("click", () => { const v = values(); if (!check(v)) send({ ...v, id: newId() }); });
  form.addEventListener("submit", e => {
    e.preventDefault(); if (level() === "?") return;
    const v = values(), bad = check(v);
    if (bad) { $("err").textContent = bad[1]; $(bad[0]).focus(); return; }
    // رقم الهاتف ما بيتحفظ في المتصفح، بيتبعت للشيت بس
    user = { id: newId(), name: v.name, level: v.level, field: v.field, goal: v.goal, start: today(), done: {} };
    saveUser(); send({ ...v, id: user.id }); write(session, DRAFT, null); form.reset(); sync(); location.hash = "plan";
  });

  /* صورة الإنجاز 1080 × 1920 */
  let blob, url;
  async function draw() {
    const s = stats(), c = document.createElement("canvas"), x = c.getContext("2d"), R = "#C70F2E", K = "#131313", W = "#fff"; c.width = 1080; c.height = 1920;
    await Promise.all(["700 60px Tajawal", "500 40px Tajawal", "700 60px Inter", "400 40px Inter"].map(f => document.fonts.load(f, "ريم A1")));
    const logo = new Image(); logo.src = "img/icon.svg"; await logo.decode();
    const T = (t, X, Y, font, col, al = "left", dir = "ltr") => { x.font = font; x.fillStyle = col; x.textAlign = al; x.direction = dir; x.fillText(t, X, Y, 920); };
    const box = (X, Y, w, h, r, col) => { x.fillStyle = col; x.beginPath(); x.roundRect(X, Y, w, h, r); x.fill(); };
    x.fillStyle = K; x.fillRect(0, 0, 1080, 1920);
    // الشكل القطري الأحمر
    x.fillStyle = R; x.beginPath(); x.moveTo(0, 0); x.lineTo(430, 0); x.quadraticCurveTo(300, 190, 0, 270); x.fill();
    x.drawImage(logo, 904, 210, 96, 96); T("IELTS AND ENGLISH", 880, 250, "700 34px Inter", W, "right"); T("WITH REEM", 880, 294, "700 34px Inter", W, "right");
    T("باشمهندس " + user.name, 1000, 450, "700 74px Tajawal", W, "right", "rtl");
    T("MY ENGLISH DEVELOPMENT PROJECT", 1000, 520, "400 36px Inter", "#9E9E9E", "right");
    box(80, 590, 920, 560, 56, R);
    x.font = "700 330px Inter"; const w = x.measureText(s.done + "").width;
    T(s.done + "", 140, 930, "700 330px Inter", W); T("/ 30", 140 + w + 30, 930, "700 120px Inter", W); T("DAYS COMPLETED", 148, 1060, "700 66px Inter", W);
    let X = 80; C.phases.forEach(p => { const pw = 872 * (p.to - p.from + 1) / 30; box(X, 1210, pw, 30, 15, "#3a3a3a"); const f = inPhase(p); if (f) box(X, 1210, Math.max(30, pw * f / 100), 30, 15, W); X += pw + 12; });
    T(s.pct + "% PROGRESS", 80, 1350, "700 76px Inter", W);
    box(80, 1410, 170, 100, 50, "#272727"); T(user.level, 165, 1478, "700 50px Inter", W, "center");
    T("مرحلة " + s.phase.ar, 1000, 1480, "700 56px Tajawal", W, "right", "rtl");
    T("Structured English Learning, Proven Results.", 80, 1640, "italic 400 38px Inter", "#FAE3E7");
    T(C.siteUrl ? C.siteUrl.replace(/^https?:\/\//, "") : "", 80, 1704, "700 36px Inter", W);
    return new Promise((ok, no) => c.toBlob(b => b ? ok(b) : no(), "image/png"));
  }
  const NAME = "engineer-english-plan.png";
  async function share() {
    try { blob = await draw(); } catch (e) { return; }
    if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(blob); $("shot").src = url; $("shareNote").textContent = "";
    let can = false; try { can = !!(navigator.canShare && navigator.canShare({ files: [new File([blob], NAME, { type: "image/png" })] })); } catch (e) {}
    $("send").hidden = !can || !!window.claude; $("share").showModal();
  }
  $("send").onclick = () => navigator.share({ files: [new File([blob], NAME, { type: "image/png" })] }).catch(() => {});
  $("save").onclick = async () => {
    if (window.claude) { try { const d = await Promise.race([window.claude.use("downloads"), new Promise(r => setTimeout(r, 4000, null))]); if (!d) throw 0; await d.save({ filename: NAME, data: blob }); } catch (e) { $("shareNote").textContent = "اضغط على الصورة ضغطة طويلة عشان تحفظها"; } return; }
    const a = document.createElement("a"); a.href = url; a.download = NAME; a.click();
  };
  $("close").onclick = () => $("share").close();

  /* عام */
  const paint = () => $("mode").innerHTML = document.documentElement.dataset.mode === "dark" ? I.sun : I.moon;
  $("mode").onclick = () => { const m = document.documentElement.dataset.mode === "dark" ? "light" : "dark"; document.documentElement.dataset.mode = m; try { localStorage.setItem("eng30.mode", m); } catch (e) {} paint(); };
  paint();
  $("wa").href = wa(C.messages.course);
  $("proof").innerHTML = C.reviews.length ? `<h2>رأي مهندس في كورساتنا</h2><div class="revs">${C.reviews.map(r => `<figure class="rev"><p>${mix(r.text)}</p><b>${mix(r.name)}</b>${r.field ? ` <span class="muted">${mix(r.field)}</span>` : ""}</figure>`).join("")}</div>`
    : C.preview ? `<h2>مهندسين جربوا قبلك</h2><div class="gap">المساحة دي محجوزة لتقييمات طلابك المهندسين الحقيقية. ما بتظهر للزوار لحد ما ترسليها</div>` : "";
  $("proof").hidden = !$("proof").innerHTML;
  if (user) document.querySelectorAll("[data-cta]").forEach(a => { a.href = "#plan"; a.textContent = "واصل خطتك"; });
  document.querySelectorAll("[data-gift]").forEach(e => e.hidden = !giftOn());
  if (C.gift && C.gift.title) document.querySelectorAll("[data-gift-name]").forEach(e => e.innerHTML = "كتاب " + mix(C.gift.title));
  $("mailRow").hidden = !giftOn(); $("fields").textContent = giftOn() ? 6 : 5;
  $("noSend").hidden = !!C.sheetEndpoint;
  route();
}
