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
  const giftOn = () => !!(C.gift && C.gift.on && (C.sheetEndpoint || C.preview));
  const KEY = "eng30.user", DRAFT = "eng30.draft";
  const read = (s, k) => { try { return JSON.parse(s().getItem(k)); } catch (e) { return null; } };
  const write = (s, k, v) => { try { v === null ? s().removeItem(k) : s().setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
  const local = () => localStorage, session = () => sessionStorage;
  let user = read(local, KEY);
  // done: { "1": "full" }، وshort: { "1": 1 } للتدريب المختصر. القيمة القديمة "short" في done محفوظة زي ما هي
  const saveUser = () => { const ok = write(local, KEY, user); NET.progress(progress()); return ok; };
  const progress = () => { const s = stats(); return { id: user.id, level: user.level, days: s.done, short: Object.keys(user.short || {}).length, start: user.start, end: user.end || "", stage: s.phase.en, challenges: (user.hard || []).join("، ") }; };
  // الحاجات البتتحفظ لكل مستوى براه
  const PER = ["done", "short", "start", "end", "assess"];

  /* الحسابات */
  const stats = () => {
    const done = Object.keys(user.done).length, next = Math.min(done + 1, 30);
    const min = Object.values(user.done).reduce((a, k) => a + (k === "short" ? C.minutesShort : C.minutesFull), 0) + Object.keys(user.short || {}).filter(d => !user.done[d]).length * C.minutesShort;
    return { done, next, left: 30 - done, pct: Math.round(done / 30 * 100), min, phase: C.phases.find(p => next <= p.to) };
  };
  const inPhase = p => { let n = 0; for (let d = p.from; d <= p.to; d++) if (user.done[d]) n++; return Math.round(n / (p.to - p.from + 1) * 100); };
  const phaseOf = n => C.phases.find(p => n <= p.to);
  const MONTHS = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
  const date = (iso, plus = 0) => { const [y, m, d] = iso.split("-").map(Number), t = new Date(y, m - 1, d + plus); return mix(`${t.getDate()} ${MONTHS[t.getMonth()]} ${t.getFullYear()}`); };
  const today = () => { const t = new Date(); return [t.getFullYear(), t.getMonth() + 1, t.getDate()].map(n => String(n).padStart(2, "0")).join("-"); };
  const ar = (n, one, two, few, many) => n === 1 ? one : n === 2 ? two : n % 100 >= 3 && n % 100 <= 10 ? `${n} ${few}` : `${n} ${many}`;
  const days = n => ar(n, "يوم واحد", "يومان", "أيام", "يوم"), minutes = n => ar(n, "دقيقة واحدة", "دقيقتان", "دقائق", "دقيقة");
  const hours = m => { const h = Math.floor(m / 60), r = m % 60; return mix([h ? ar(h, "ساعة واحدة", "ساعتان", "ساعات", "ساعة") : "", r || !h ? minutes(r) : ""].filter(Boolean).join(" و ")); };

  // تخصص المهندس وهدفه بيدخلوا في الـPrompt براهم
  const FIELDS = { "مدني": "civil engineering", "معماري": "architectural engineering", "كهرباء": "electrical engineering", "ميكانيكا": "mechanical engineering", "إلكترونيات واتصالات": "electronics and telecommunications engineering", "حاسوب وبرمجيات": "computer and software engineering", "نفط وتعدين": "petroleum and mining engineering", "كيميائي": "chemical engineering", "طبي": "biomedical engineering", "زراعي": "agricultural engineering", "مساحة": "surveying engineering", "صناعي": "industrial engineering", "تخصص تاني": "" };
  const GOALS = { "الحصول على وظيفة أفضل": "to get a better job", "الترقية الوظيفية": "to get promoted", "العمل في الخارج": "to work abroad", "التعامل مع العملاء الأجانب": "to work with international clients", "تطوير الذات": "to develop myself professionally", "هدف آخر": "" };
  const clean = v => String(v || "").replace(/[\n{}"]/g, " ").trim().slice(0, 60), NONE = "one you should ask me about before we start";
  const fieldEn = () => FIELDS[user.field] || clean(user.fieldText) || NONE, goalEn = () => GOALS[user.goal] || clean(user.goalText) || NONE;
  // B2 التخصيص جوه النص نفسه، وباقي المستويات بينضاف ليهم سطر في الآخر بدون تغيير النص الأصلي
  const mine = (p, d) => p.includes("{field}") ? p.replace("{field}", fieldEn).replace("{goal}", goalEn)
    : `${p}\n\nAbout me: my engineering field is ${fieldEn()}. My professional goal is ${goalEn()}.${d ? ` Today's learning objective, in Arabic: ${d.goal}.` : ""} When it fits my level, use examples from my field.${/pronunciation unless/.test(p) ? "" : " Do not judge my pronunciation unless you can hear my audio."}`;
  const opts = (list, first) => `<option value="">${first}</option>` + Object.keys(list).map(x => `<option>${x}</option>`).join("");
  // السجلوا قبل حفظ التخصص بيختاروه هنا مرة واحدة
  const ask = () => !(user.field && user.goal) ? `<div class="quick"><p>اختار تخصصك وهدفك مرة واحدة، عشان الـ<bdi>Prompt</bdi> يتفصل على شغلك</p>${user.field ? "" : `<select data-mine="field" aria-label="التخصص الهندسي">${opts(FIELDS, "اختار تخصصك")}</select>`}${user.goal ? "" : `<select data-mine="goal" aria-label="الهدف الأساسي" style="margin-top:8px">${opts(GOALS, "اختار هدفك")}</select>`}</div>` : "";

  const LEVELS = [["A1", "Beginner", "بعرف كلمات وجمل بسيطة ولسه بواجه صعوبة في تكوين الجمل"], ["A2", "Elementary", "بقدر أتكلم عن يومي وشغلي بصورة بسيطة لكن مفرداتي محدودة"], ["B1", "Intermediate", "بقدر أشارك في محادثة وأعبر عن رأيي لكن بتردد وبفتقد كلمات كتيرة"], ["B2", "Upper Intermediate", "بقدر أناقش مواضيع مهنية وأعبر عن أفكاري وداير أطور الدقة والطلاقة"]];

  /* حالة الهدية: من رد الإرسال الفعلي بس */
  const GIFT = icon('<path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7C9 7 7 6 7.500 4.500S11 3 12 7c1-4 4-4 4.500-2.500S15 7 12 7"/>'), HEART = icon('<path d="M12 20C5 15 3 11.500 3 8.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 9 1.500c0 3-2 6.500-9 11.500z" fill="currentColor"/>');
  const giftBox = () => { const g = user.gift; if (!giftOn() || !g || user.giftSeen) return "";
    const box = (t, x = "") => `<div class="gift" id="giftBox" role="status"><p><b>${t}</b></p>${x}</div>`, help = `<a class="txt" href="${wa(C.messages.gift)}" target="_blank" rel="noopener" data-ev="whatsapp_click">تواصل معانا في الواتساب</a>`;
    if (g === "wait") return NET.waiting(user.id) ? box("بنسجل بياناتك ونرسل هديتك", `<p>لو الإنترنت ضعيف ما تقلق، تسجيلك محفوظ وحيترسل أول ما الشبكة ترجع. خطتك شغالة، ابدأ عادي</p>`) : "";
    if (g === "sent") return box(`هديتك في الطريق لإيميلك ${GIFT}`, `<p>لو ما لقيتها في الـ<bdi>Inbox</bdi>، راجع الـ<bdi>Spam</bdi> أو الـ<bdi>Promotions</bdi></p><button class="txt" type="button" data-regift>ما وصلتني الهدية</button> <button class="txt" type="button" data-giftok>وصلتني</button>`);
    if (g === "already sent") return box("هديتك اترسلت ليك قبل كده على نفس الإيميل", `<button class="txt" type="button" data-regift>ما وصلتني الهدية</button> <button class="txt" type="button" data-giftok>وصلتني</button>`);
    if (g === "pending") return box("تسجيلك وصل، والهدية لسه ما اترسلت", `<p>حنحاول نرسلها ليك تاني تلقائيا. ولو اتأخرت أكتر من يوم، كلمنا</p>${help}`);
    if (g === "unknown") return box("تسجيلك وصل", `<p>هديتك بتوصلك على إيميلك. لو ما لقيتها، راجع الـ<bdi>Spam</bdi> أو الـ<bdi>Promotions</bdi></p>${help}`);
    return box("ما قدرنا نرسل الهدية على إيميلك", `<p>راجع إيميلك من زر تعديل بيانات المشروع، أو كلمنا. خطتك شغالة عادي</p>${help}`); };

  /* لوحة المشروع */
  function plan() {
    // مستوى لسه ما عنده دروس
    if (!LESSONS[user.level]) {
      $("app").innerHTML = `<div class="narrow" style="padding-top:40px"><h1 class="hi">أهلاً يا باشمهندس ${esc(user.name)}</h1>
        ${giftBox()}
        <h2 style="margin-top:24px">خطة ${mix(user.level)} لسه بتتجهز</h2><p style="margin:12px 0 20px">حتلقاها هنا أول ما تنزل. ولحد ما تجهز، ممكن تثبت أساسك بخطة ${mix("B1")}</p>
        <button class="btn wide" data-level="B1">افتح خطة ${mix("B1")}</button></div>`;
      return;
    }
    const s = stats(), finished = s.done === 30;
    $("app").innerHTML = `<div class="wrap dash">
      <h1 class="hi">أهلاً يا باشمهندس ${esc(user.name)}</h1>
      ${giftBox()}
      ${user.saveSeen ? "" : `<div class="gift" id="saveNote"><p><b>عشان ما تفقد تقدمك</b></p><p>تقدمك محفوظ تلقائيا على المتصفح ده، حاول تفتح الخطة من نفس الجهاز والمتصفح كل مرة</p><button class="txt" type="button" data-saveok>تمام، فهمت</button></div>`}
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
          <div><dt>وقت الدراسة التقديري</dt><dd>${hours(s.min)}<small>محسوب من المهام الأكملتها</small></dd></div>
          <div><dt>الأيام المكتملة</dt><dd>${s.done ? mix(days(s.done)) : "لسه ما بديت"}</dd></div>
          <div><dt>الأيام المتبقية</dt><dd>${s.left ? mix(days(s.left)) : "خلصت كلها"}</dd></div>
          <div><dt>بداية المشروع</dt><dd>${date(user.start)}</dd></div>
          <div><dt>التسليم المتوقع</dt><dd>${date(user.start, 29)}</dd></div>
        </dl>
      </div>
      <p class="row"><button class="txt" type="button" data-edit>تعديل بيانات المشروع</button>${user.done[30] ? ` <a class="txt" href="#handover">رسالة التسليم</a>` : ""}</p>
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
  const HINT = "eng30.hint";
  const ai = (p, d, t) => { if (!p) return ""; const first = !aiShown; aiShown = true;
    return `<div class="ai">${first && !read(local, HINT) ? `<div class="hint"><p><b>أول مرة تستخدمه؟</b></p><p>اضغط <bdi>Copy Prompt</bdi>، وافتح <bdi>ChatGPT</bdi>، واضغط مطولا في خانة الكتابة واختار لصق، وبعدها أرسل وجاوب على الأسئلة</p><button class="txt" type="button" data-hint>فهمت</button></div>` : ""}<p class="p">${esc(mine(p, d))}</p><button class="btn line wide" type="button" data-copy><bdi>Copy Prompt</bdi></button><a class="btn line wide" href="https://chatgpt.com/" target="_blank" rel="noopener" data-ev="ai_tool_opened">افتح <bdi>ChatGPT</bdi></a><p class="note" role="status"></p>${first ? `<p class="note">ما تكتب معلومات سرية عن شركتك أو عملاءك في أدوات الذكاء الاصطناعي</p>` : ""}</div>${t ? noAi(t) : ""}`; };
  let aiShown = false;
  // بديل لكل مهارة، مربوط بمهمة اليوم نفسها
  const ALT = {
    Grammar: ["اكتب 3 جمل على القاعدة: واحدة مثبتة، وواحدة منفية، وواحدة سؤال", "قارن كل جملة مع أمثلة الدرس، وراجع ترتيب الكلمات وشكل الفعل", "صحح البتلقاه، واقرا الجمل التلاتة بصوت عالي"],
    Vocabulary: ["غطي المعنى وقول كل كلمة من راسك", "كون جملة عن شغلك بأصعب 3 كلمات", "راجع الجمل بعد ساعة بدون ما تفتح الكراسة"],
    Writing: ["اكتب المهمة في خانة الكتابة أو في كراستك", "خليها 5 دقائق، وارجع راجع: زمن الأفعال، والحروف الكبيرة، ووضوح الطلب", "اكتب نسخة تانية أقصر وأوضح"],
    Listening: ["اسمع نفس الجزء مرة تانية", "احكي الفهمته بصوتك في دقيقة وسجله", "اسمع تسجيلك وراجعه مع الفيديو، وعيد الجزء الناقص"],
    Speaking: ["سجل إجابتك في مسجل التلفون", "اسمعها تاني وراجعها: جاوبت على المطلوب؟ استخدمت كلمات اليوم؟ وقفت كتير؟", "سجل نسخة أحسن وقارن بين الاتنين"] };
  const noAi = t => { const a = t.test ? ALT.Vocabulary : ALT[t.skill] || ALT.Speaking; return `<details class="alt"><summary>ما قادر تستخدم الـ<bdi>AI</bdi>؟</summary><p>مهمتك: ${mix(t.task)}</p><ol class="steps">${a.map(x => `<li><span>${x}</span></li>`).join("")}</ol></details>`; };  // نفس بطاقة اليوم في هوية ريم: رقم في دائرة، عنوان، وتسمية إنجليزية
  // مكان الكتابة: النص بيتحفظ في الجهاز، وبضغطة بيفتح ChatGPT ومعاه طلب التصحيح
  const WRITE = "eng30.writing", notes = () => read(local, WRITE) || {};
  const pad = (t, i) => { if (!/اكتب/.test(t.task)) return ""; const k = [user.level, location.hash.slice(5), i].join("-");
    return `<div class="pad"><label for="w${i}">اكتب إجابتك هنا بالإنجليزي</label><textarea id="w${i}" data-w="${k}" data-task="${esc(t.task)}" dir="ltr" lang="en" rows="6" maxlength="1500" spellcheck="false" autocapitalize="sentences">${esc(notes()[k] || "")}</textarea>
      <button class="btn wide" type="button" data-fix="w${i}">صحح كتابتي في <bdi>ChatGPT</bdi></button><p class="note" role="status">كتابتك محفوظة في جهازك، وما بتتبعت لأي مكان إلا لمن تضغط الزر</p></div>`; };
  const fixPrompt = (task, text) => { const low = /A/.test(user.level); return `Act as my English writing teacher. My English level is ${user.level}. My engineering field is ${fieldEn()}.

The task, in Arabic: ${task}

My answer:
"""
${text}
"""

Correct my writing in this order:
1. My text with every mistake corrected. Keep my ideas and my voice.
2. A list of my mistakes: what I wrote, the correct form and a short, simple reason${low ? ", with one line in Arabic for each" : ""}.
3. My evaluation out of 10 for grammar, vocabulary, clarity and completing the task, with one sentence about each.
4. One thing I did well, and the one thing I should practise next.
Then ask me to rewrite my weakest sentence, and wait for my answer before you show me a better version.`; };
  const WORDS = "eng30.words", saved = () => read(local, WORDS) || [];
  // الكلمات: التعبير براه، والمعنى بعد الضغط
  const word = ([en, arb, def, ex, you], mark = true) => `<details><summary><bdi>${esc(en)}</bdi><span class="see">اتذكر المعنى، وبعدها اضغط</span></summary><p>${arb}</p><div dir="ltr" lang="en"><p>${esc(def)}</p><p><b>Example:</b> ${esc(ex)}</p><p><b>Your turn:</b> ${esc(you)}</p></div>${mark ? keep(en) : ""}</details>`;
  const keep = en => { const on = saved().some(w => w === en); return `<button class="txt keep" type="button" data-keep="${esc(en)}" aria-pressed="${on}">${on ? "في قائمة المراجعة، شيلها" : "محتاج أراجع الكلمة دي"}</button>`; };
  const C1 = `<div class="adv"><span class="pill">Advanced Challenge</span><p>الدرس ده أعلى شوية من مستواك الحالي، عادي جدا لو ما فهمت كل حاجة، ركز على المطلوب منك بس</p></div>`;
  const card = (t, i, d) => { const T = TIMING(user.level, t); return `<article class="card"><header><span class="dot">${i + 1}</span><h3>${mix(t.title)}</h3><span class="pill">${esc(t.skill)}</span></header>
      <p class="meta"><span>${mix(minutes(t.min))}</span>${t.source ? `<span>المصدر: ${mix(t.source)}</span>` : ""}${t.len ? `<span>${mix(t.len)}</span>` : ""}</p>
      ${/, C1$/.test(t.source || "") && user.level === "B2" ? C1 : ""}
      ${t.source ? (t.url ? `<a class="btn wide" href="${esc(t.url)}" target="_blank" rel="noopener" data-ev="lesson_link_click">افتح الدرس ${I.out}</a>` : `<span class="btn off wide">الرابط بينضاف قريب</span>`) : ""}
      ${t.also ? `<a class="btn line wide" href="${esc(t.also.url)}" target="_blank" rel="noopener"><span>${t.also.note ? t.also.note + ": " : ""}${mix(t.also.title)}${t.also.len ? " " + mix(t.also.len) : ""}</span> ${I.out}</a>` : ""}
      <ol class="steps">${t.steps.map((x, k) => `<li><span>${T.opt.includes(k) ? `<em>اختياري</em> ` : ""}${mix(x)}</span></li>`).join("")}</ol>
      ${T.plan.length ? `<p class="split"><b>قسم زمنك:</b> ${T.plan.map(([m, w]) => `${mix(w)} ${mix(minutes(m))}`).join("، ")}${T.note ? `<br>${mix(T.note)}` : ""}</p>` : ""}
      ${t.spell ? `<p class="words"><b>كلمات الإملاء:</b> <bdi>${esc(t.spell)}</bdi></p>` : ""}
      ${t.words ? `<p class="words"><b>كلمات اليوم:</b> <bdi>${esc(t.words)}</bdi><br><span class="muted">سجل معاها <bdi>5</bdi> كلمات جديدة من الدرس</span></p><div class="chips2">${t.words.split(", ").map(keepChip).join("")}</div>` : ""}
      ${t.vocab ? `<div class="voc">${t.vocab.map(v => word(v)).join("")}</div>` : ""}
      <div class="do"><b>المهمة:</b><p>${mix(t.task)}</p>${t.extra ? `<p><bdi><b class="say2">${esc(t.extra.text)}</b></bdi></p><a href="${esc(t.extra.url)}" target="_blank" rel="noopener">اسمع نطقها من هنا</a>` : ""}</div>
      ${pad(t, i)}${ai(t.prompt, d, t)}</article>`; };
  const keepChip = w => `<button type="button" class="chip" data-chip="${esc(w)}" aria-pressed="${saved().includes(w)}"><bdi>${esc(w)}</bdi></button>`;
  // Prompt قصير من مهمة اليوم نفسها، لأن النص الكامل محتاج زمن أطول
  const shortPrompt = (t, d) => `Act as my English coach. My English level is ${user.level}. I only have 4 minutes today.\n\nToday's lesson: ${t.title}. My task, in Arabic: ${t.task}\nA model sentence from the lesson: ${d.ex}\n\nAsk me only two short questions about this task, one at a time, and wait for my answer. Then give me one correction and one more natural way to say my best sentence. Keep your messages short and use words that fit my level.`;
  // 10 دقائق من نفس درس اليوم: 3 مصدر، 3 تعبيرات، 4 ممارسة
  const quick = (d, n) => {
    const src = d.tasks.find(t => t.url && t.skill === "Listening") || d.tasks.find(t => t.url && t.skill !== "Reading") || d.tasks.find(t => t.url), v = (d.tasks.find(t => t.vocab) || {}).vocab, wl = (d.tasks.find(t => t.words) || {}).words;
    const main = d.tasks.find(t => t.main) || d.tasks.find(t => t.skill === "Speaking" && t.prompt) || d.tasks.filter(t => t.prompt).pop() || d.tasks.find(t => t.skill === "Speaking") || d.tasks[d.tasks.length - 1];
    const pick = v ? [0, 1, 2].map(i => v[(n * 2 + i * (v.length > 5 ? 7 : 1)) % v.length]) : null, read3 = src && src.skill === "Reading", long = src && /من 1:28/.test(src.steps.join());
    return `<article class="card short"><header><h3>خطة ${mix(minutes(C.minutesShort))} لليوم ${mix(n + "")}</h3><span class="pill">Quick version</span></header>
      <h4>${src ? `3 دقائق ${read3 ? "قراية" : src.skill === "Pronunciation" ? "نطق" : src.skill === "Grammar" ? "من درس القاعدة" : "استماع"}` : "3 دقائق مراجعة"}</h4>
      ${src ? `<p>${read3 ? `اقرا أول فقرة بس من ${mix(src.title)}، واكتب فكرتها في جملة` : `${long ? "شوف 3 دقائق بداية من 1:28" : "شغل أول 3 دقائق بس"} من ${mix(src.title)}، و${src.skill === "Pronunciation" ? "كرر بصوت عالي مع المدرس" : src.skill === "Grammar" ? "اكتب مثال واحد من الدرس" : "اكتب الفكرة العامة في جملة"}`}</p><a class="btn line wide" href="${esc(src.url)}" target="_blank" rel="noopener" data-ev="lesson_link_click">افتح الدرس ${I.out}</a>` : `<p>${mix(d.tasks[0].steps[0])}</p>`}
      <h4>${mix("3 دقائق")} تعبيرات</h4>
      ${pick ? `<p>اتذكر المعنى، وبعدها اضغط على التعبير عشان تتأكد</p><div class="voc">${pick.map(x => word(x)).join("")}</div>` : `<p>${wl ? `قول كل كلمة في جملة عنك: <bdi>${esc(wl)}</bdi>` : "اقرا المثال بصوت عالي 3 مرات، وغير فيه عشان يبقى عنك"}</p><p class="words"><bdi><b>${esc(d.ex)}</b></bdi></p>`}
      <h4>${mix("4 دقائق")} ممارسة</h4><p>${mix(main.task)}</p><p class="muted">لو المهمة أطول من ${mix("4 دقائق")}، ابدأ بأول جزء منها بس، والباقي مع التدريب الكامل</p>
      ${main.prompt ? ai(shortPrompt(main, d), d, main) : ""}
      ${user.done[n] ? "" : (user.short || {})[n] ? "" : `<button class="btn wide" type="button" data-short="${n}">أنجزت التدريب المختصر</button>`}</article>`; };

  /* كلمات المراجعة: البيختارها المهندس بنفسه */
  const allWords = () => (window.LESSONS.B2 || []).flatMap(d => d.tasks.filter(t => t.vocab && !t.test).flatMap(t => t.vocab));
  const myWords = () => { const l = saved(), bank = allWords(); return `<section class="card" id="myWords"><header><h3>الكلمات المحتاج تراجعها</h3><span class="pill">${l.length}</span></header>
      ${l.length ? `<div class="voc">${l.map(w => { const b = bank.find(x => x[0] === w); return b ? word(b) : `<div class="own"><bdi>${esc(w)}</bdi>${keep(w)}</div>`; }).join("")}</div>` : `<p>لسه ما اخترت كلمات. أي كلمة بتعلم عليها في الأيام العادية بتظهر ليك هنا</p>`}
      <div class="add"><label for="ownWord">زيد كلمة من كراستك</label><input type="text" id="ownWord" dir="ltr" lang="en" maxlength="60" autocomplete="off"><button class="btn line" type="button" data-own>ضيفها</button></div></section>`; };

  /* التقييم الذاتي */
  const SKILLS = ["Speaking Fluency", "Vocabulary", "Grammar", "Pronunciation", "Listening", "Writing", "Confidence"];
  const assess = n => { const k = n === 1 ? "a" : "b", A = (user.assess || {}), v = A[k];
    if (v) return n === 1 ? `<section class="card"><h3>تقييمك في البداية محفوظ</h3><p>حنقارنه مع تقييمك في اليوم ${mix("30")}</p><button class="txt" type="button" data-reassess="a">عدل التقييم</button></section>` : compare();
    return `<section class="card" id="assess"><header><h3>${n === 1 ? "قيم نفسك قبل ما تبدأ" : "قيم نفسك بعد الخطة"}</h3><span class="pill">اختياري</span></header><p>${mix("1")} يعني بتتعب فيها شديد، و${mix("5")} يعني ماشي لكن بتقيف كتير، و${mix("10")} يعني مرتاح فيها تماما</p>
      ${SKILLS.map((s, i) => `<label class="rate"><span><bdi>${s}</bdi><output>${(A.draft || [])[i] || 5}</output></span><input type="range" min="1" max="10" value="${(A.draft || [])[i] || 5}" data-rate aria-label="${s}"></label>`).join("")}
      <button class="btn line wide" type="button" data-assess="${k}">احفظ تقييمي</button></section>`; };
  const compare = () => { const { a, b } = user.assess || {}; if (!b) return ""; return `<section class="card"><header><h3>${a ? "انت قبل وبعد" : "تقييمك بعد الخطة"}</h3><span class="pill">${a ? "Before & After" : "After"}</span></header>
      ${SKILLS.map((s, i) => `<div class="ba"><p><bdi>${s}</bdi><bdi>${a ? a[i] + " / " : ""}${b[i]}</bdi></p>${a ? `<i class="b0" style="--p:${a[i] * 10}%"></i>` : ""}<i style="--p:${b[i] * 10}%"></i></div>`).join("")}
      <p class="note">${a ? "الشريط الرمادي تقييمك في البداية، والأحمر تقييمك هسه. " : ""}النتايج دي من تقييمك لنفسك، وما هي اختبار رسمي للمستوى</p></section>`; };
  const record = n => n === 1 ? `<section class="card"><h3>سجل صوتك قبل ما تبدأ</h3><p class="muted">3 دقائق زيادة، في اليوم الأول بس</p><p>اتكلم بالإنجليزي من ${mix("60 لـ90 ثانية")}: اسمك، وشغلك، وحاجة أنجزتها، وهدفك. ولو لسه بادي، جملتين أو تلاتة كفاية</p><p>احفظ التسجيل في تلفونك باسم <bdi>Day 1</bdi>، حنحتاجه في اليوم ${mix("30")}. التسجيل بيفضل عندك انت، الموقع ما بيسمعه</p></section>`
    : `<section class="card"><h3>قارن بين أول يوم وآخر يوم</h3><p>سجل نفس كلام اليوم الأول: اسمك، وشغلك، وحاجة أنجزتها، وهدفك. وبعدها اسمع التسجيلين ورا بعض وقارن</p><ul class="list"><li>الطلاقة</li><li>التردد</li><li>وضوح النطق</li><li>استخدام المفردات</li><li>تنظيم الأفكار</li><li>الثقة</li></ul></section>`;

  /* رسايل المراحل وبطاقات المتابعة */
  const CHEER = { 1: "أول يوم خلص. أصعب خطوة في أي مشروع هي البداية، وانت عملتها", 3: "3 أيام ورا بعض. هسه انت عارف شكل اليوم وزمنه، ثبته في جدولك",
    7: "أسبوع كامل قدرت تخصص فيه زمن لنفسك وسط شغلك ومسؤولياتك، افتكر إن الاستمرارية دي في حد ذاتها إنجاز", 14: "وصلت نص الطريق تقريبا. ارجع لأول حاجة كتبتها، وشوف الفرق بنفسك",
    21: "3 أسابيع من الشغل. الأساس والهيكل والتوصيلات جاهزة، والباقي التشطيب", 25: "باقي ليك 5 أيام بس على تسليم مشروعك، كمل بنفس الالتزام البديت بيه", 30: "كل أيام الخطة اكتملت، والمشروع جاهز للتسليم" };
  const HARD = ["الالتزام وتنظيم الوقت", "معرفة أخطائي وتصحيحها", "ممارسة المحادثة", "فهم الاستماع", "استخدام القواعد", "تذكر المفردات", "محتاج زول يتابع معاي", "حاجة تانية"];
  const after = n => {
    if (n === 7) return `<section class="card"><header><h3>بعد أول أسبوع، أكتر حاجة واجهتك فيها صعوبة شنو؟</h3><span class="pill">اختياري</span></header><p>اختار أي عدد</p><div class="chips2">${HARD.map(h => `<button type="button" class="chip" data-hard="${h}" aria-pressed="${(user.hard || []).includes(h)}">${h}</button>`).join("")}</div><p class="note" role="status">إجابتك بتوصل لريم مع بيانات تسجيلك، عشان تعرف محتاجين مساعدة في شنو</p></section>`;
    if (n === 14) return `<section class="card soft"><h3>كيف كانت تجربتك مع التعلم الذاتي؟</h3><p>خلال الأسبوعين الفاتوا انت جربت تدرس بصورة مستقلة، وغالبا بقيت عارف الحاجات البتقدر تعملها براك والحاجات المحتاج فيها مساعدة</p><p>في <bdi>ResultED</bdi> بنشتغل معاك على الحاجات دي من خلال التصحيح الفردي والممارسة المباشرة والمتابعة المستمرة</p><a class="btn line" href="${wa(say("system"))}" target="_blank" rel="noopener" data-ev="course_interest_click">اتعرف على نظام الدراسة</a></section>`;
    if (n === 21) { const l = C.stories || [], s = l.find(x => (x.for || []).some(h => (user.hard || []).includes(h))) || l[0]; return s ? `<section class="card soft"><h3>تجربة مهندس درس معانا</h3>${s.image ? `<img src="${esc(s.image)}" alt="تجربة ${esc(s.name)}" loading="lazy">` : ""}${s.audio ? `<audio controls preload="none" src="${esc(s.audio)}"></audio>` : ""}${s.text ? `<p class="pre">${mix(s.text)}</p>` : ""}<p><b>${mix(s.name)}</b> <span class="muted">${mix(s.field || "")}</span></p></section>` : ""; }
    return ""; };

  /* رسالة الواتساب حسب مرحلة المهندس. بتفتح جاهزة بس، وهو البيرسلها */
  const say = (k = "") => { const f = user && (user.field === "تخصص تاني" ? user.fieldText || user.field : user.field) || "الهندسة"; if (!user) return C.messages.before; const s = stats();
    if (k === "system") return `السلام عليكم يا ريم، أنا في خطة المهندسين ومستواي ${user.level} وتخصصي ${f} وعايز أتعرف على نظام الدراسة في ResultED`;
    if (s.done === 30) return `السلام عليكم يا ريم، أنا أكملت خطة المهندسين الـ30 يوم ومستواي ${user.level} وعايز أعرف الخطوة الجاية وتفاصيل التسجيل معاكم`;
    if (s.done >= 7) return `السلام عليكم يا ريم، أنا وصلت اليوم ${s.next} في خطة المهندسين ومستواي ${user.level}${(user.hard || []).length ? ` وأكتر حاجة محتاج أطورها ${user.hard.filter(h => h !== "حاجة تانية").join(" و") || "الإنجليزي بصورة عامة"}` : ""} وعايز أعرف ممكن تساعدوني كيف`;
    return `السلام عليكم يا ريم، أنا بدأت خطة المهندسين ومستواي ${user.level} وتخصصي ${f} وعايز أعرف تفاصيل الكورس المناسب لي`; };

  function day(n) {
    const s = stats();
    if (n > s.next && !user.done[n]) return location.replace("#plan");
    const d = (window.LESSONS[user.level] || [])[n - 1], ph = phaseOf(n), done = user.done[n], sh = (user.short || {})[n]; aiShown = false;
    $("app").innerHTML = `<div class="narrow dayhead"><a href="#plan">رجوع لجدول التنفيذ</a>` + (d ? `
      <div class="dark head"><p class="kick">اليوم ${mix(n + "")}، مرحلة ${ph.ar}${d.review ? ` <span class="pill">Review</span>` : ""}</p><h1>${mix(d.title)}</h1>
        <p>بنهاية اليوم حتكون قادر ${mix(d.goal)}</p>
        <div class="bar" aria-hidden="true">${C.phases.map(p => `<i class="${p === ph ? "on" : p.to < n ? "past" : ""}"></i>`).join("")}</div></div>
      <div class="quick"><button class="btn line wide" type="button" data-quick aria-expanded="${short}"><span>${short ? `ارجع للتدريب الكامل، ${mix("45 دقيقة")}` : `عندي ${mix("10 دقائق")} بس اليوم`}</span></button>
        ${short ? "" : `<p>نسخة مختصرة من نفس درس اليوم، عشان ما تقطع استمراريتك</p>`}</div>
      ${sh && !done ? `<div class="gift" role="status"><p><b>أنجزت التدريب المختصر ${I.tick}</b></p><p>باقي ليك تكمل مهام اليوم</p>${short ? `<button class="txt" type="button" data-quick>واصل التدريب الكامل</button>` : ""}</div>` : ""}
      ${ask()}${short ? quick(d, n) : (n === 1 ? (user.level === "B2" ? "" : record(1)) + assess(1) : "") + d.tasks.map((t, i) => card(t, i, d)).join("") + (d.review ? myWords() : "") + (n === 30 ? record(30) + assess(30) : "")}
      <div class="finish">${done ? `<p style="font-weight:800;font-size:21px">اليوم ده تم تنفيذه</p>${CHEER[n] ? `<p class="cheer">${mix(CHEER[n])}</p>` : ""}${after(n)}
          ${n === 30 ? `<a class="btn" href="#handover">رسالة التسليم</a>` : `<a class="btn" href="#day-${n + 1}">اليوم ${mix(n + 1 + "")}</a>`}
          <button class="btn line" type="button" data-share>شارك إنجازك</button>`
        : short ? "" : `<button class="btn" type="button" data-done="${n}">تم التنفيذ ${I.tick}</button>`}</div>`
      : `<h2 style="margin-top:20px">خطة ${mix(user.level)} لسه بتتجهز</h2><p>حتلقاها هنا أول ما تنزل. ولحد ما تجهز، ممكن تثبت أساسك بخطة ${mix("B1")}</p><button class="btn" data-level="B1">افتح خطة ${mix("B1")}</button>`) + `</div>`;
  }

  /* التسليم */
  function handover() {
    if (stats().done < 30) return location.replace("#plan");
    const took = user.end ? Math.round((new Date(user.end) - new Date(user.start)) / 864e5) + 1 : 0;
    $("app").innerHTML = `<div class="narrow end"><h1 class="red">تم التسليم</h1>
      <h2>مبروك يا باشمهندس ${esc(user.name)} ${HEART}</h2>
      <p>${took >= 28 && took <= 33 ? `قبل ${mix("30")} يوم قررت` : "لمن بديت الخطة قررت"} تدي تطوير الإنجليزي بتاعك مساحة في يومك، والليلة عندك دليل إنك قادر تلتزم وتشتغل على نفسك حتى وسط مسؤولياتك</p>
      ${(window.LESSONS[user.level] || {}).end || ""}
      <p>لو داير الخطوة الجاية تكون فيها ممارسة أكتر وتصحيح فردي ومتابعة مستمرة، حأكون سعيدة إننا نكمل الرحلة معاك في <bdi>ResultED</bdi></p>
      <p class="sign">ريم الرشيد<span class="en">English Coach</span></p>
      <a class="btn" href="${wa(say())}" target="_blank" rel="noopener" data-ev="course_interest_click">اعرف تفاصيل المستوى المناسب ليك</a>
      <button class="btn line" type="button" data-share>شارك إنجازك</button>
      <button class="btn line" type="button" data-cert>حمل شهادة الإتمام</button>
      <a href="#plan">رجوع لجدول التنفيذ</a></div><div class="narrow">${compare()}</div>`;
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
    $("wa").href = wa(say()); NET.track(h === "home" ? "landing_page_view" : h === "start" ? "registration_started" : /^day-/.test(h) && !user.done[+h.slice(4)] ? "day_started" : "page_view", /^day-/.test(h) ? "day " + h.slice(4) : "");
    scrollTo(0, 0);
  }
  document.addEventListener("change", e => { const k = e.target.dataset.mine; if (k && e.target.value) { user[k] = e.target.value; saveUser(); day(+location.hash.slice(5)); } });
  document.addEventListener("input", e => { const k = e.target.dataset.w; if (k) write(local, WRITE, { ...notes(), [k]: e.target.value }); });
  document.addEventListener("click", e => { const b = e.target.closest("[data-fix]"); if (!b) return;
    const w = $(b.dataset.fix), say = b.nextElementSibling, text = w.value.trim();
    if (text.length < 10) { say.textContent = "اكتب جملة واحدة على الأقل قبل ما ترسل"; w.focus(); return; }
    const p = fixPrompt(w.dataset.task, text); if (navigator.clipboard) navigator.clipboard.writeText(p).catch(() => {}); NET.track("ai_tool_opened");
    say.textContent = "لو الرسالة ما ظهرت جاهزة في ChatGPT، اضغط مطولا واختار لصق، لأنها منسوخة عندك";
    window.open("https://chatgpt.com/?q=" + encodeURIComponent(p), "_blank", "noopener"); });
  addEventListener("hashchange", () => { short = false; route(); });

  document.addEventListener("click", async e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.done) {
      const n = +b.dataset.done; user.done[n] = "full"; if (stats().done === 30 && !user.end) user.end = today(); saveUser(); NET.track("day_completed", "day " + n); if (n % 7 === 0) NET.track("weekly_review_completed", "day " + n); if (stats().done === 30) NET.track("plan_completed", user.level); $("wa").href = wa(say());
      n === 30 ? location.hash = "handover" : (day(n), document.querySelector(".finish").scrollIntoView({ block: "center" }));
    } else if ("quick" in b.dataset) { short = !short; day(+location.hash.slice(5)); document.querySelector(".quick").scrollIntoView({ block: "start" }); }
    else if (b.dataset.short) { user.short = { ...user.short, [b.dataset.short]: 1 }; saveUser(); NET.track("short_training_completed", "day " + b.dataset.short); day(+b.dataset.short); document.querySelector(".quick").scrollIntoView({ block: "start" }); }
    else if (b.dataset.keep || b.dataset.chip || "own" in b.dataset) { const own = "own" in b.dataset, w = own ? $("ownWord").value.trim() : b.dataset.keep || b.dataset.chip; if (!w) return $("ownWord").focus(); const l = saved(), had = l.includes(w);
      if (!(own && had)) write(local, WORDS, had ? l.filter(x => x !== w) : [...l, w].slice(-200)); if (!had) NET.track("vocabulary_saved");
      if (b.closest("#myWords")) { $("myWords").outerHTML = myWords(); if (own) $("ownWord").focus(); } else if (b.dataset.chip) b.setAttribute("aria-pressed", !had); else b.outerHTML = keep(w); }
    else if (b.dataset.assess) { const v = [...document.querySelectorAll("#assess [data-rate]")].map(x => +x.value); user.assess = { ...user.assess, [b.dataset.assess]: v, draft: null }; saveUser(); $("assess").outerHTML = assess(b.dataset.assess === "a" ? 1 : 30); }
    else if (b.dataset.reassess) { user.assess = { ...user.assess, draft: user.assess.a, a: null }; b.closest("section").outerHTML = assess(1); }
    else if (b.dataset.hard) { const h = b.dataset.hard, l = user.hard || [], had = l.includes(h); user.hard = had ? l.filter(x => x !== h) : [...l, h]; b.setAttribute("aria-pressed", !had); saveUser(); if (!had) NET.track("challenge_selected"); $("wa").href = wa(say()); }
    else if ("hint" in b.dataset) { write(local, HINT, 1); b.closest(".hint").remove(); }
    else if ("saveok" in b.dataset) { user.saveSeen = 1; saveUser(); $("saveNote").remove(); }
    else if ("giftok" in b.dataset) { user.giftSeen = 1; saveUser(); $("giftBox").remove(); }
    else if ("regift" in b.dataset) { b.disabled = true; b.textContent = "لحظة، بنطلبها ليك"; NET.track("book_delivery_requested"); const r = await NET.post({ type: "resend", id: user.id }), g = r && r.gift;
      const t = g === "sent" ? "أرسلناها ليك تاني، راجع الـ<bdi>Inbox</bdi> والـ<bdi>Spam</bdi>" : g === "soon" ? `اترسلت ليك قبل شوية. استنى ${mix("10 دقائق")} وراجع الـ<bdi>Spam</bdi>` : g === "limit" ? "أرسلناها ليك أكتر من مرة. اتأكد من إيميلك في تعديل بيانات المشروع، أو كلمنا" : !r ? "ما قدرنا نوصل للسيرفر، راجع الإنترنت وجرب تاني" : "ما قدرنا نرسلها هسه، كلمنا ونرسلها ليك";
      if (g !== "sent") NET.track("book_delivery_failed"); b.outerHTML = `<p>${t}</p>${g === "sent" || g === "soon" ? "" : `<a class="txt" href="${wa(C.messages.gift)}" target="_blank" rel="noopener">تواصل معانا في الواتساب</a>`}`; }
    else if ("edit" in b.dataset) openEdit();
    else if ("cert" in b.dataset) cert();
    else if ("copy" in b.dataset) {
      const p = b.closest(".ai").querySelector(".p"); let ok = true;
      try { await navigator.clipboard.writeText(p.textContent); } catch (x) { const r = document.createRange(); r.selectNodeContents(p); getSelection().removeAllRanges(); getSelection().addRange(r); try { ok = document.execCommand("copy"); } catch (y) { ok = false; } }
      if (ok) NET.track("ai_prompt_copied"); b.closest(".ai").querySelector("[role=status]").textContent = ok ? "تم النسخ، يلا افتح ChatGPT وابدأ التدريب" : "النص متحدد، انسخه من جهازك"; b.textContent = ok ? "تم النسخ" : "انسخه يدويا";
      setTimeout(() => b.innerHTML = "<bdi>Copy Prompt</bdi>", 2200);
    } else if ("share" in b.dataset) share();
    else if (b.dataset.result) { $(b.dataset.result).checked = true; form.dispatchEvent(new Event("input", { bubbles: true })); $("go").scrollIntoView({ block: "center" }); NET.track("level_selected", ["A1", "A2", "B1", "B2"][+b.dataset.result.slice(2)]); }
    else if (b.dataset.level) { user.level = b.dataset.level; user.done = {}; user.short = {}; saveUser(); plan(); scrollTo(0, 0); }
    else if (b.dataset.jump) {
      if (b.dataset.jump === "out") { user = null; write(local, KEY, null); location.hash = "start"; return; }
      user.done = {}; for (let i = 1; i <= +b.dataset.jump; i++) user.done[i] = "full"; saveUser(); plan(); scrollTo(0, 0);
    }
  });

  /* الاستمارة */
  const CODES = [["249", "السودان"], ["966", "السعودية"], ["971", "الإمارات"], ["974", "قطر"], ["968", "عمان"], ["965", "الكويت"], ["973", "البحرين"], ["20", "مصر"], ["218", "ليبيا"], ["211", "جنوب السودان"], ["256", "أوغندا"], ["251", "إثيوبيا"], ["254", "كينيا"], ["250", "رواندا"], ["90", "تركيا"], ["60", "ماليزيا"], ["91", "الهند"], ["44", "بريطانيا"], ["353", "أيرلندا"], ["49", "ألمانيا"], ["31", "هولندا"], ["1", "أمريكا وكندا"], ["61", "أستراليا"], ["", "دولة تانية"]];
  // الأرقام الوطنية بدون الصفر الأول، للتأكد من طول الرقم وبدايته
  const NAT = { 249: /^[19]\d{8}$/, 966: /^5\d{8}$/, 971: /^5\d{8}$/, 974: /^[3567]\d{7}$/, 968: /^[79]\d{7}$/, 965: /^[4569]\d{7}$/, 973: /^[36]\d{7}$/, 20: /^1[0125]\d{8}$/, 218: /^9\d{8}$/, 211: /^9\d{8}$/, 256: /^7\d{8}$/, 251: /^[79]\d{8}$/, 254: /^[17]\d{8}$/, 250: /^7\d{8}$/, 90: /^5\d{9}$/, 60: /^1\d{7,9}$/, 91: /^[6-9]\d{9}$/, 44: /^7\d{9}$/, 353: /^8\d{8}$/, 49: /^1\d{9,10}$/, 31: /^6\d{8}$/, 1: /^[2-9]\d{9}$/, 61: /^4\d{8}$/ };
  const OTHER_F = "تخصص تاني", OTHER_G = "هدف آخر", latin = v => String(v || "").replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/[۰-۹]/g, d => "۰۱۲۳۴۵۶۷۸۹".indexOf(d));
  $("code").innerHTML = CODES.map(([c, n]) => `<option value="${c}">${n}${c ? " \u2066+" + c + "\u2069" : ""}</option>`).join("");
  $("field").innerHTML = opts(FIELDS, "اختار تخصصك");
  $("goal").innerHTML = opts(GOALS, "اختار هدفك");
  $("levels").innerHTML = [...LEVELS, ["ما عارف مستواي", "", ""]].map(([x, en, d], i) => `<label class="${i < 4 ? "" : "q"}"><input type="radio" name="level" id="lv${i}" value="${i < 4 ? x : "?"}"><span><b>${i < 4 ? `<bdi>${x}, ${en}</bdi>` : x}</b>${d ? `<small>${d}</small>` : `<small>اعرفه باختبار <bdi>EF SET</bdi> في ${mix(minutes(15))}</small>`}</span></label>`).join("");
  $("res").innerHTML = [["Beginner", "ولسه ما بعرف أكون جمل", 0], ["Beginner", "لكن بقدر أتكلم عن نفسي وعن يومي", 1], ["Intermediate", "متوسط", 2], ["Advanced", "متقدم", 3]].map(([en, ar, i]) => `<button class="btn line" type="button" data-result="lv${i}"><bdi>${en}</bdi> ${ar}</button>`).join("");
  const F = ["name", "code", "dial", "phone", "email", "field", "fieldText", "goal", "goalText", "consent"], form = $("form");
  const level = () => (form.querySelector("[name=level]:checked") || {}).value || "";
  const values = () => { const v = { level: level() }; F.forEach(k => v[k] = k === "consent" ? $(k).checked : $(k).value.trim().replace(/\s+/g, " ")); return v; };
  const sync = () => { const q = level() === "?"; $("go").hidden = q; $("unknown").hidden = !q; $("dialRow").hidden = $("code").value !== ""; $("fieldRow").hidden = $("field").value !== OTHER_F; $("goalRow").hidden = $("goal").value !== OTHER_G;
    $("bookNote").hidden = !giftOn() || $("field").value !== OTHER_F; };
  const draft = read(session, DRAFT);
  if (draft) { F.forEach(k => k === "consent" ? $(k).checked = draft[k] : draft[k] !== undefined && ($(k).value = draft[k])); const r = [...form.querySelectorAll("[name=level]")].find(x => x.value === draft.level); if (r) r.checked = true; }
  sync();
  $("lvl").href = wa(C.messages.level);

  // رسالة الخطأ تحت الخانة نفسها
  const row = el => el.closest(".f"), wipe = el => { const r = row(el); if (!r) return; const m = r.querySelector(".err"); if (m) m.remove(); r.querySelectorAll("[aria-invalid]").forEach(x => { x.removeAttribute("aria-invalid"); x.removeAttribute("aria-describedby"); }); };
  const fail = (id, text) => { const el = $(id), r = row(el); wipe(el); const m = document.createElement("p"); m.className = "err"; m.id = id + "Err"; m.setAttribute("role", "alert"); m.textContent = text; r.append(m); el.setAttribute("aria-invalid", "true"); el.setAttribute("aria-describedby", m.id); };
  form.addEventListener("input", e => { write(session, DRAFT, values()); wipe(e.target); sync(); });
  form.addEventListener("change", e => { if (e.target.name === "level") NET.track(e.target.value === "?" ? "level_assistance_click" : "level_selected", e.target.value === "?" ? "" : e.target.value); });

  // بيرجع الرقم الدولي كامل: بيشيل الصفر الأول، وما بيكرر المفتاح
  const phone = v => { const code = v.code || latin(v.dial).replace(/\D/g, ""), p = latin(v.phone).replace(/[^\d+]/g, "");
    let full = p.startsWith("+") ? p.slice(1) : p.startsWith("00") ? p.slice(2) : "";
    if (!full) { if (!code) return ""; let n = p.replace(/^0+/, ""); if (n.startsWith(code) && (NAT[code] ? NAT[code].test(n.slice(code.length).replace(/^0/, "")) : n.length > 10)) n = n.slice(code.length).replace(/^0/, ""); full = code + n; }
    else { const c = Object.keys(NAT).sort((a, b) => b.length - a.length).find(c => full.startsWith(c)); if (c) full = c + full.slice(c.length).replace(/^0/, ""); }
    const c = Object.keys(NAT).sort((a, b) => b.length - a.length).find(c => full.startsWith(c)); return /^\d{9,15}$/.test(full) && (!c || NAT[c].test(full.slice(c.length))) ? "+" + full : ""; };
  const mailOk = m => m.length <= 120 && /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@.<>"',;]{2,}$/.test(m) && !/\.\.|@\.|@-/.test(m);
  const check = v => [!v.name && ["name", "اكتب اسمك"], !v.code && !/^\d{1,4}$/.test(latin(v.dial).replace(/\D/g, "")) && !/^(\+|00)/.test(latin(v.phone)) && ["dial", "اكتب مفتاح دولتك، زي 33 أو 46"],
    !v.phone ? ["phone", "اكتب رقم الواتساب"] : !phone(v) && ["phone", "راجع الرقم ومفتاح الدولة، فيه أرقام ناقصة أو زايدة"],
    (giftOn() || v.email) && (!v.email ? ["email", "اكتب إيميلك عشان الهدية توصلك"] : !mailOk(v.email) && ["email", "راجع الإيميل، الصيغة ما مكتملة"]),
    !v.field ? ["field", "اختار تخصصك الهندسي"] : v.field === OTHER_F && !v.fieldText && ["fieldText", "اكتب تخصصك"],
    !v.level && ["lv0", "اختار مستواك"], !v.goal ? ["goal", "اختار هدفك الأساسي"] : v.goal === OTHER_G && !v.goalText && ["goalText", "اكتب هدفك"]].filter(Boolean);
  const other = (v, t) => t && (v === OTHER_F || v === OTHER_G) ? `${v}: ${t}` : v;
  // id عشوائي طويل، هو المفتاح الوحيد البيعدل بيانات المسجل
  const newId = () => Date.now().toString(36) + [...crypto.getRandomValues(new Uint8Array(12))].map(b => (b % 36).toString(36)).join("");
  const record1 = (v, id) => ({ id, date: new Date().toISOString(), start: today(), name: v.name, phone: phone(v), cc: v.code || latin(v.dial), email: v.email, field: other(v.field, v.fieldText), level: v.level, goal: other(v.goal, v.goalText), consent: v.consent });
  $("lvl").addEventListener("click", () => { NET.track("level_assistance_click"); const v = values(); if (C.sheetEndpoint && !check(v).length) NET.register(record1(v, newId())); });

  const giftFrom = r => !r || r.status === "error" ? "wait" : r.status === "bad" ? "no email" : r.gift || "unknown";
  addEventListener("registered", e => { if (!user || e.detail.id !== user.id) return; user.gift = giftFrom(e.detail.res); saveUser(); const ok = ["sent", "already sent"].includes(user.gift); NET.track(e.detail.res.status === "bad" ? "registration_failed" : "registration_completed", user.level); if (giftOn()) NET.track(ok ? "book_delivery_requested" : "book_delivery_failed"); if (location.hash === "#plan") plan(); });
  let sending = false;
  form.addEventListener("submit", async e => {
    e.preventDefault(); if (sending || level() === "?") return;
    const v = values(), bad = check(v);
    form.querySelectorAll(".err").forEach(m => wipe(m));
    if (bad.length) { bad.forEach(b => fail(...b)); $(bad[0][0]).focus(); return; }
    sending = true; $("go").disabled = true; $("go").innerHTML = `<span class="spin" aria-hidden="true"></span>بنجهز خطتك`;
    const id = newId(), me = { id, name: v.name, level: v.level, field: v.field, fieldText: v.fieldText, goal: v.goal, goalText: v.goalText, start: today(), done: {}, gift: "wait" };
    // رقم الهاتف والإيميل ما بيفضلوا في المتصفح بعد ما الشيت يأكد الاستلام
    user = me; write(local, KEY, user);
    const sent = NET.register(record1(v, id)); await Promise.race([sent, new Promise(r => setTimeout(r, 9000))]);
    sending = false; $("go").disabled = false; $("go").textContent = "افتح الخطة"; write(session, DRAFT, null); form.reset(); sync(); location.hash = "plan";
  });

  /* تعديل بيانات المشروع */
  let want = "";
  function openEdit() {
    want = user.level; const o = (l, v) => Object.keys(l).map(x => `<option ${x === v ? "selected" : ""}>${x}</option>`).join("");
    $("editBody").innerHTML = `<h2>تعديل بيانات المشروع</h2>
      <div class="f"><label for="eName">الاسم</label><input type="text" id="eName" maxlength="40" value="${esc(user.name)}"></div>
      <div class="f"><label for="eField">التخصص الهندسي</label><select id="eField">${user.field ? "" : `<option value="">اختار تخصصك</option>`}${o(FIELDS, user.field)}</select></div>
      <div class="f" id="eFieldRow"><label for="eFieldText">اكتب تخصصك</label><input type="text" id="eFieldText" maxlength="50" value="${esc(user.fieldText || "")}"></div>
      <div class="f"><label for="eGoal">الهدف المهني</label><select id="eGoal">${user.goal ? "" : `<option value="">اختار هدفك</option>`}${o(GOALS, user.goal)}</select></div>
      <div class="f" id="eGoalRow"><label for="eGoalText">اكتب هدفك</label><input type="text" id="eGoalText" maxlength="60" value="${esc(user.goalText || "")}"></div>
      <fieldset class="f"><legend>المستوى</legend><div class="pick">${LEVELS.map(([x, en, d]) => `<label><input type="radio" name="eLevel" value="${x}" ${x === user.level ? "checked" : ""}><span><b><bdi>${x}, ${en}</bdi></b><small>${d}</small></span></label>`).join("")}</div></fieldset>
      <details class="lev"><summary>غير رقمك أو إيميلك</summary><p class="note">خلي الخانة فاضية لو ما داير تغيرها. الرقم يبدأ بعلامة + ومفتاح الدولة</p>
        <div class="f"><label for="ePhone">رقم الواتساب</label><input type="tel" id="ePhone" dir="ltr" inputmode="tel" maxlength="20" autocomplete="off"></div>
        <div class="f"><label for="eMail">الإيميل</label><input type="email" id="eMail" dir="ltr" inputmode="email" maxlength="120" autocomplete="off"></div></details>
      <div class="gift" id="eSure" hidden></div><p class="err" id="eErr" role="alert"></p>
      <button class="btn wide" type="button" id="eSave">احفظ التعديل</button><button class="txt" type="button" id="eClose">رجوع</button>`;
    const show = () => { $("eFieldRow").hidden = $("eField").value !== OTHER_F; $("eGoalRow").hidden = $("eGoal").value !== OTHER_G; }; show();
    $("editBody").onchange = () => { show(); want = $("editBody").querySelector("[name=eLevel]:checked").value; $("eSure").hidden = true; $("eSave").textContent = "احفظ التعديل"; };
    $("eClose").onclick = () => $("edit").close(); $("eSave").onclick = saveEdit; $("edit").showModal(); $("edit").scrollTop = 0;
  }
  async function saveEdit() {
    const g = id => $(id).value.trim().replace(/\s+/g, " "), err = (t, id) => { $("eErr").textContent = t; $(id).focus(); }, name = g("eName"), mail = g("eMail"), tel = g("ePhone") ? phone({ code: "", dial: "", phone: g("ePhone") }) : "";
    $("eErr").textContent = "";
    if (!name) return err("اكتب اسمك", "eName"); if (!g("eField") || (g("eField") === OTHER_F && !g("eFieldText"))) return err("اكتب تخصصك", g("eField") ? "eFieldText" : "eField"); if (!g("eGoal") || (g("eGoal") === OTHER_G && !g("eGoalText"))) return err("اكتب هدفك", g("eGoal") ? "eGoalText" : "eGoal");
    if (g("ePhone") && !tel) return err("راجع الرقم، ولازم يبدأ بعلامة + ومفتاح الدولة", "ePhone"); if (mail && !mailOk(mail)) return err("راجع الإيميل", "eMail");
    if (want !== user.level && $("eSure").hidden) { const old = (user.past || {})[want], n = Object.keys((old || {}).done || {}).length; $("eSure").innerHTML = `<p><b>حتنتقل لخطة ${mix(want)}</b></p><p>تقدمك في ${mix(user.level)} محفوظ، ولو رجعت ليه بتلقاه زي ما خليته. ${n ? `وفي ${mix(want)} بتكمل من محل وقفت، أنجزت فيه ${mix(days(n))}` : `وخطة ${mix(want)} بتبدأ من اليوم الأول`}</p>`; $("eSure").hidden = false; $("eSave").textContent = "تأكيد وانتقال"; $("eSure").scrollIntoView({ block: "center" }); return; }
    const field = g("eField"), goal = g("eGoal"), next = { ...user, name, field, goal, fieldText: field === OTHER_F ? g("eFieldText") : "", goalText: goal === OTHER_G ? g("eGoalText") : "" };
    if (want !== user.level) { const keepOld = {}; PER.forEach(k => keepOld[k] = user[k]); const past = { ...user.past, [user.level]: keepOld }, back = past[want] || {}; Object.assign(next, { level: want, past, done: back.done || {}, short: back.short || {}, start: back.start || today(), end: back.end || "", assess: back.assess || {} }); NET.track("level_selected", want); }
    const sendIt = C.sheetEndpoint ? { type: "update", id: user.id, name, field: other(field, next.fieldText), goal: other(goal, next.goalText), ...(tel && { phone: tel }), ...(mail && { email: mail }) } : null;
    if (sendIt) { $("eSave").disabled = true; $("eSave").textContent = "لحظة"; const r = await NET.post(sendIt, 15000); $("eSave").disabled = false; $("eSave").textContent = "احفظ التعديل";
      if ((tel || mail) && (!r || r.status !== "ok")) { $("eErr").textContent = "الرقم أو الإيميل ما اتحدث، راجع الإنترنت وجرب تاني"; return; } if (mail) { next.giftSeen = 0; if (next.gift && next.gift !== "wait") next.gift = "already sent"; } }
    user = next; saveUser(); $("edit").close(); location.hash === "#plan" ? plan() : location.hash = "plan"; $("wa").href = wa(say()); scrollTo(0, 0);
  }

  /* المشاركة والشهادة */
  let blob, url, kind, pdfBlob;
  const fileName = () => kind === "cert" ? "engineer-plan-certificate.png" : "engineer-english-plan.png";
  const shareNote = t => $("shareNote").textContent = t;
  const site = () => C.publicUrl.replace(/^https?:\/\//, "").replace(/\/$/, "");
  async function story() { const s = stats(), last = Math.max(1, s.done), phase = phaseOf(last); return CARDS.story({ done: s.done, pct: s.pct, phase, level: user.level, name: $("hideName").checked ? "" : user.name, bars: C.phases.map(p => [p.to - p.from + 1, inPhase(p)]), site: site() }); }
  function openShot(title) { if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(blob); $("shot").src = url; $("shot").alt = title; shareNote("");
    let can = false; try { can = !!(navigator.canShare && navigator.canShare({ files: [new File([blob], fileName(), { type: "image/png" })] })); } catch (e) {}
    $("send").hidden = !can || !!window.claude; $("savePdf").hidden = kind !== "cert"; $("hideRow").hidden = kind === "cert"; $("save").textContent = kind === "cert" ? "حمل الشهادة صورة" : "حمل الصورة"; if (!$("share").open) $("share").showModal(); }
  async function share() { kind = "story"; try { blob = await story(); openShot("صورة إنجازك"); } catch (e) { alert("ما قدرنا نجهز الصورة، جرب تاني"); } }
  async function cert() {
    const box = $("certName"); if (!box.value) box.value = user.name; $("certAsk").showModal();
  }
  $("certGo").onclick = async () => { const name = $("certName").value.trim().replace(/\s+/g, " "); if (!name) return $("certName").focus(); if (stats().done < 30) return; kind = "cert";
    const d = (user.end || today()).split("-").map(Number), date = `${d[2]} ${["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"][d[1] - 1]} ${d[0]}`;
    try { const c = await CARDS.certificate({ name, level: user.level, date }); blob = c.png; pdfBlob = await CARDS.pdf(c); $("certAsk").close(); openShot("شهادة إتمام الخطة"); } catch (e) { $("certErr").textContent = "ما قدرنا نجهز الشهادة، جرب تاني"; } };
  $("certClose").onclick = () => $("certAsk").close();
  $("hideName").onchange = async () => { try { blob = await story(); openShot("صورة إنجازك"); } catch (e) {} };
  $("send").onclick = () => navigator.share({ files: [new File([blob], fileName(), { type: "image/png" })] }).then(() => NET.track("progress_shared")).catch(() => {});
  const download = async (b, name) => {
    NET.track(kind === "cert" ? "certificate_downloaded" : "progress_shared");
    if (window.claude) { try { const d = await Promise.race([window.claude.use("downloads"), new Promise(r => setTimeout(r, 4000, null))]); if (!d) throw 0; await d.save({ filename: name, data: b }); } catch (e) { shareNote("اضغط على الصورة ضغطة طويلة عشان تحفظها"); } return; }
    const u = URL.createObjectURL(b), a = document.createElement("a"); a.href = u; a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); shareNote("لو التحميل ما بدأ، اضغط على الصورة ضغطة طويلة واحفظها، أو افتح الموقع من Chrome أو Safari");
  };
  $("save").onclick = () => download(blob, fileName()); $("savePdf").onclick = () => download(pdfBlob, "engineer-plan-certificate.pdf");
  $("close").onclick = () => $("share").close();

  /* عام */
  // زر الواتساب بيختفي وقت الكتابة عشان ما يغطي الخانات
  // الرجوع بعد لحظة، عشان ما يظهر تحت الأصبع في نص الضغطة
  let back; const typing = e => { clearTimeout(back); if (e.type === "focusin" && /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName) && !/radio|checkbox|range/.test(e.target.type)) $("wa").classList.add("off"); else back = setTimeout(() => $("wa").classList.remove("off"), 500); };
  document.addEventListener("focusin", typing); document.addEventListener("focusout", typing);
  document.addEventListener("input", e => { if ("rate" in e.target.dataset) e.target.closest("label").querySelector("output").textContent = e.target.value; });
  document.addEventListener("click", e => { const a = e.target.closest("a"); if (!a) return; if (a.dataset.ev) NET.track(a.dataset.ev, a.dataset.ev === "lesson_link_click" ? "day " + location.hash.slice(5) : ""); if (a.href.startsWith("https://wa.me/")) NET.track("whatsapp_click"); if ("cta" in a.dataset) NET.track("start_plan_click"); });
  const paint = () => $("mode").innerHTML = document.documentElement.dataset.mode === "dark" ? I.sun : I.moon;
  $("mode").onclick = () => { const m = document.documentElement.dataset.mode === "dark" ? "light" : "dark"; document.documentElement.dataset.mode = m; try { localStorage.setItem("eng30.mode", m); } catch (e) {} paint(); };
  paint();
  $("books").innerHTML = C.books.map(([f, t]) => `<li><img src="img/books/${f}.webp" alt="غلاف كتاب ${t}" width="360" height="509" loading="lazy"><b>${t}</b></li>`).join("");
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
