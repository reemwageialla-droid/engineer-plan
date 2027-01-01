// توزيع زمن البطاقة: محسوب من مدة الفيديو الحقيقية، وشنو اللازم وشنو الاختياري. المجموع دايما = دقائق البطاقة
window.TIMING = (level, t) => {
  const sec = s => { const m = /^(\d+):(\d\d)$/.exec(s || ""), w = /^(\d+) دقيقة/.exec(s || ""); return m ? +m[1] + m[2] / 60 : w ? +w[1] : 0; };
  const M = t.min, L = sec(t.len), A = sec((t.also || {}).len), up = Math.ceil(L), opt = [], has = re => t.steps.findIndex(s => re.test(s));
  const out = (plan, note) => ({ plan: plan.filter(p => p[0] > 0), opt: opt.filter(i => i >= 0), note: note || "" });
  const first = n => L > n ? `المطلوب أول ${n} دقائق بس، والباقي اختياري` : "";

  if (t.test) return out([[5, "التعبيرات"], [8, "اختبار الـAI"], [M - 13, "المهمة"]], "جاوب على 8 مواقف بس، والباقي اختياري");
  if (t.vocab) return out([[4, "قراية التعبيرات"], [4, "الجمل"], [M - 8, "المهمة"]]);
  if (/من 1:28/.test(t.steps.join())) { opt.push(has(/Death من/)); return out([[13, "أول جزئين"], [4, "تمرين الـAI"], [3, "الكتابة"]], "في تمرين الـAI جاوب على أول 4 أسئلة بس"); }

  if (level !== "B2" && t.source) {
    if (t.skill === "Grammar") { const quiz = !L && M > 15, w = quiz ? 10 : L ? Math.min(up, 12) : 8; if (!L && !quiz) opt.push(1);
      return out([[w, "الدرس"], [quiz ? 3 : 0, "الـQuiz"], [4, "تمرين الـAI"], [M - w - 4 - (quiz ? 3 : 0), "القاعدة والكتابة"]], "في تمرين الـAI جاوب على أول 4 أسئلة بس، والباقي اختياري"); }
    if (t.skill === "Vocabulary" || (t.skill === "Listening" && t.prompt)) { const w = Math.min(Math.ceil(L), 12), a = Math.ceil(A), left = M - w - a - 7, again = Math.min(Math.max(left, 0), Math.floor(L));
      if (!again) opt.push(0);
      return out([[w, "الفيديو"], [a, "الفيديو التاني"], [again, "الإعادة"], [4, "تمرين الـAI"], [M - w - a - again - 4, "الكتابة"]], (L > 12 ? "" : !again ? "شوف كل فيديو مرة واحدة بس، والإعادة اختيارية. " : "") + "في تمرين الـAI جاوب على أول 4 أسئلة بس"); }
    if (t.skill === "Listening") {
      if (M >= 15) { const w = L ? Math.min(up, 10) : 9; opt.push(1, 2); return out([[w, "الاستماع"], [M - w, "الكتابة"]], L ? first(10) : "حلقة واحدة بس كفاية"); }
      const r = Math.max(M - up - 3, 0); if (r < 2) opt.push(1); opt.push(2); return out([[up, "الاستماع"], [r, "الأجزاء الصعبة"], [M - up - r, "الكتابة"]]); }
    if (t.skill === "Reading") { const r = M > 10 ? 10 : 6, again = has(/^كمل القصة/) === 0; return out([[r, "القراية"], [M - r, again ? "الكلمات والحكي" : "الكلمات والكتابة"]]); }
    if (t.skill === "Pronunciation") { const w = Math.min(up, 10); return out([[w, "الدرس"], [M - w, "التكرار والتسجيل"]], first(10)); }
    if (t.skill === "Speaking") {
      if (/أول 5 دقائق/.test(t.steps[0])) return out([[5, "Shadowing"], [4, "تمرين الـAI"], [1, "التسجيل"]]);
      if (M === 10) return out([[3, "السماع"], [6, "التكرار مرتين"], [1, "التسجيل"]], "اشتغل على أول 3 دقائق من المقطع بس، والباقي اختياري");
      const w = Math.min(up, 8); return out([[w, "الفيديو"], [2, "العبارات"], [M - w - 2, "المحادثة"]], first(8)); }
  }
  if (t.source) { const twice = /مرتين/.test(t.steps.join()), w = L > 15 && t.skill === "Pronunciation" ? 10 : twice ? Math.ceil(L * 2) : L ? Math.min(up, L > 12 ? 10 : 12) : 10;
    if (up === 12) opt.push(1);
    return out([[w, L ? "الفيديو" : "القراية"], [M - w, "التطبيق والكتابة"]]); }
  if (t.prompt) { const end = M > 15 ? 5 : 3, talk = M - 2 - end; return out([[2, "التجهيز"], [talk, "التدريب"], [end, "مراجعة الأخطاء"]], M >= 15 ? "لو زمنك خلص قبل التقييم، اكتب: Please stop and evaluate me now" : ""); }
  return out([]);
};
