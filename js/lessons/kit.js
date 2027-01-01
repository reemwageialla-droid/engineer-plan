// قوالب البطاقات المشتركة بين A2 وB1. تعديل الدروس نفسها في ملف كل مستوى
window.KIT = level => {
  const yt = id => id.startsWith("http") ? id : "https://www.youtube.com/watch?v=" + id;
  const eng = slug => "https://www.engvid.com/" + slug + "/";
  const teach = (kind, about, n) => `Act as my English teacher. My English level is ${level}. ${kind} ${about}. Give me one exercise at a time and wait for my answer. Correct my mistakes using simple explanations. ${n || "At the end, tell me the one thing I should review."}`;
  const talk = (about, extra) => `Act as my English speaking partner. My English level is ${level}. Ask me five questions about ${about}. Ask one question at a time and wait for my answer. ${extra || ""}Correct my mistakes using simple explanations and give me a more natural version of each answer.`;
  return {
    talk, teach,
    // قواعد من engVid: العنوان، الدرس، المدرس، المهمة، الكلمات، الدقائق
    G: (title, slug, by, task, words, min = 20) => ({
      skill: "Grammar", title, min, source: "engVid, " + by, url: eng(slug),
      steps: ["شوف الدرس واكتب القاعدة ومثالين في كراستك، ولو طلع أطول من زمنك كمل الباقي في يوم المراجعة", "حل الـQuiz التحت الفيديو في نفس الصفحة", AI_STEP],
      task, words, prompt: DRILL(level, "grammar", title, words)
    }),
    L: (title, id, len, source, task, min = 10) => ({
      skill: "Listening", title, min, source, len, url: yt(id),
      steps: ["اسمع أول مرة بدون كتابة وحاول تفهم الفكرة العامة", "المرة التانية افتح الـCaptions أو الـTranscript وحدد الكلمات الجديدة", "ارجع للأجزاء الما فهمتها واسمعها تاني بدون الكتابة"],
      task: task || (level === "A2" ? "لخص المقطع في 3 جمل بكلماتك انت" : "لخص المقطع في 5 جمل، واكتب رأيك فيه في جملتين")
    }),
    R: (title, url, source, again, min = 15) => ({
      skill: "Reading", title, min, source, url: String(url).startsWith("http") ? url : "https://dalilk.com/resources/fluency/read?book=" + url,
      steps: again ? ["كمل القصة من محل وقفت، ولو خلصتها اقراها تاني أسرع", "اقرا فقرة واحدة بصوت عالي", "راجع الكلمات الكتبتها المرة الفاتت"]
        : ["اقرا " + (min > 10 ? "10 دقائق" : "6 دقائق") + "، ولو ما خلصت القصة كملها في يوم القراءة الجاي", "ما تقيف عند كل كلمة، حاول تفهمها من الجملة", "اكتب 5 كلمات جديدة مع معناها ومثال"],
      task: again ? "احكي القصة بصوتك في دقيقة واحدة" : level === "A2" ? "اكتب 4 جمل عن الحصل في الجزء القريته" : "اكتب ملخص من 5 جمل للجزء القريته، وتوقع الحيحصل بعده"
    }),
    P: (title, id, len, source, task, extra, min = 15) => ({
      skill: "Pronunciation", title, min, source, len, url: yt(id),
      steps: ["شوف الدرس وكرر كل كلمة بعد المدرسة بصوت عالي", "اكتب 5 كلمات صعبت عليك وسجلها بصوتك", "قارن تسجيلك مع الفيديو وصحح"], task, extra
    }),
    S: (title, id, len, source, task, prompt, steps, min = 15) => ({
      skill: "Speaking", title, min, source, len, url: id ? yt(id) : "",
      steps: steps || ["شوف الفيديو واكتب 5 عبارات عجبتك", "قول كل عبارة بصوت عالي 3 مرات", "افتح الـPrompt واستخدم العبارات في محادثة"], task, prompt
    }),
    X: (skill, title, min, steps, task, prompt) => ({ skill, title, min, steps, task, prompt })
  };
};
