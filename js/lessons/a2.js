// خطة A2، 30 يوم بنفس ترتيب خطة ريم. لتعديل درس أو رابط غير السطر بتاعه هنا بس
{
  const { G, L: Lx, R: Rx, P: Px, S: Sx, X, talk, teach } = window.KIT("A2");
  const L = (t, id, len, task) => Lx(t, id, len, "Listening Time", task);
  const P = (t, id, len, task) => Px(t, id, len, "Shaw English Online", task || "اكتب جملتين فيهم الصوتين واقراهم 5 مرات");
  const S = (t, id, len, task, about) => Sx(t, id, len, "Lingua Marina", task, talk(about));
  const LIB = "مكتبة عبدالرحمن حجازي";
  const ST = [["The Unexpected Landing", 791874], ["The Space Visitor", 792076], ["Adventure on the Lost Island", 792636], ["The Unseen Force", 792723], ["A Recipe for Success", 792809], ["The Lake of Secrets", 792878]];
  const R = (n, again) => Rx(...ST[n - 1], LIB, again);
  const review = (title, about, words, task, prompt) => [
    X("Grammar", "مراجعة القواعد", 15, ["ارجع لكراستك واقرا قواعد المرحلة", "لو في درس ما كملته، كمله هسه", AI_STEP], "اكتب جملة صحيحة على كل قاعدة", teach("Give me 10 mixed exercises about", about, "At the end, list my repeated mistakes.")),
    X("Writing", "سجل المفردات", 15, ["اختبر نفسك في 20 لـ25 كلمة من كلمات المرحلة", "الكلمة النسيتها اكتبها في جملة جديدة"], "اختار 8 كلمات عن " + words + " واكتب بيها فقرة مترابطة"),
    X("Speaking", title, 15, ["جاوب على الـPrompt بدون ما ترجع للكراسة", "سجل صوتك دقيقتين في نفس الموضوع", "اسمع التسجيل وحدد خطأين تصلحهم"], task, prompt)
  ];

  window.LESSONS.A2 = [
    { title: "التعريف بالنفس وربط الجمل", goal: "تعرف نفسك في فقرة مترابطة بدل جمل متفرقة", ex: "I work as an engineer, and I enjoy solving problems.",
      tasks: [G("Present Simple", "present-simple-tense", "Rebecca", "اكتب فقرة تعريف بنفسك من 8 لـ10 جمل، واربطها بـand وbut وbecause", "background, interests, goals"), L("Motivation", "lVhk7UP3taY", "5:46"), P("/ɪ/ و/iː/ زي live وleave", "gme2kr9hhXg", "12:53")] },
    { title: "الحديث عن الماضي", goal: "تحكي عن موقف حصل وانتهى باستخدام الـPast Simple", ex: "Yesterday I visited a client. We didn't finish the work.",
      tasks: [G("Past Simple", "past-simple-tense", "Rebecca", "اكتب 8 جمل عن موقف سابق", "yesterday, visited, studied"), L("Travel", "gOMypAhVaXE", "3:32"), R(1)] },
    { title: "التجارب والخبرات", goal: "تتكلم عن تجاربك في الحياة باستخدام الـPresent Perfect", ex: "I have never worked abroad. Have you ever been to Dubai?",
      tasks: [G("Present Perfect", "present-perfect-tense", "Rebecca", "اكتب 6 جمل عن تجاربك", "ever, never, already, yet"), L("Road Trips", "wUKvSlx95xc", "3:34"), P("نهايات الكلمات t وd وعلاقتها بـed", "DFMX4aoNVY0", "16:03", "اقرا worked وplayed وwanted 5 مرات، ولاحظ إن النهاية بتتنطق بـ3 طرق")] },
    { title: "الفرق بين الزمنين", goal: "تختار بين الـPast Simple والـPresent Perfect بدون ما تتردد", ex: "I have changed jobs twice. I changed my job in 2024.",
      tasks: [G("Past Simple or Present Perfect", "present-perfect-or-past-simple", "Rebecca", "اكتب 6 جمل مقارنة بين حياتك قبل وهسه", "changes, recently, since"), L("Childhood", "F1S8TBRNIU0", "5:11"), R(1, true)] },
    { title: "قدم نفسك بثقة", goal: "تقدم نفسك وخبراتك لزول جديد لمدة دقيقتين", ex: "Let me introduce myself. I have worked in this field since 2020.",
      tasks: [S("Best ways to introduce yourself", "keZnAtBxO-c", "12:08", "سجل صوتك دقيقتين عن نفسك وخبراتك", "my background, my hobbies and my experience"), P("/æ/ و/ʌ/ زي man وlove", "_QLUpQ0H6is", "13:38"), R(2)] },
    { title: "ابدأ محادثة", goal: "تفتح كلام مع زول ما بتعرفه وتكمل معاه", ex: "How long have you worked here?",
      tasks: [S("Best Conversation Starters", "Fo82S6CC7V4", "11:35", "سجل نسخة محسنة من تسجيل أمس، وصلح فيها خطأين", "meeting someone new at an event"), L("Sports", "xL3jQzi7q_M", "5:57"), X("Writing", "عوض الفاتك", 20, ["ارجع لمهام الأيام 1 لـ4 وكمل الناقص", "صحح كتاباتك بالـPrompt واكتب النسخة النهائية"], "اكتب النسخة النهائية من فقرة التعريف بنفسك", "Act as my English writing teacher. My English level is A2. I will send you a short paragraph about myself. Correct my mistakes, explain each one simply, then give me a more natural version.")] },
    { title: "مراجعة الأساس", review: true, goal: "تتكلم عن نفسك وماضيك وتجاربك بجمل مترابطة", ex: "I am... Last year I... I have never...",
      tasks: review("اتكلم عن خبراتك", "the present simple, the past simple and the present perfect", "نفسك وخبراتك", "احكي عن تجربة غيرت فيك حاجة", talk("my life experiences and what changed in my life", "Ask follow-up questions. ")) },

    { title: "الواجبات والالتزامات", goal: "تتكلم عن الحاجات اللازم تعملها في الشغل والبيت", ex: "I have to submit the report. You must wear a helmet.",
      tasks: [G("must and have to", "english-grammar-must-have-to", "Ronnie", "اكتب 8 جمل عن واجباتك", "rules, duties, schedule"), L("Manners", "xoqX3VYD8No", "6:41"), P("B وP زي big وpig", "Ueelu-2SalU", "16:29")] },
    { title: "تقديم النصيحة", goal: "تنصح زول بأدب وتشرح ليه السبب", ex: "You should rest because you look tired.",
      tasks: [G("should and shouldn't", "modal-should-in-english", "Rebecca", "اكتب 6 نصائح لصديق مضغوط في الشغل", "advice, healthy habits"), L("Stress", "BiZ72VMogIk", "6:33"), R(2, true)] },
    { title: "الخطط المقررة", goal: "تتكلم عن خطط قررتها للشهر الجاي", ex: "I am going to start a new course next month.",
      tasks: [G("going to and will", "future-tense-will-going-to", "Ronnie", "اكتب فقرة عن خططك الجاية", "plans, next month"), L("Weddings", "AR1fMdWGUPk", "5:05"), P("B وV زي best وvest", "NJCwIYwScpA", "13:59")] },
    { title: "التوقع ودرجة اليقين", goal: "تقول توقعاتك وتوضح انت متأكد منها قدر شنو", ex: "It will probably rain. We might be late.",
      tasks: [G("will and might", "modals-3-easy-rules", "Rebecca", "اكتب 6 جمل توقعات عن السنة الجاية", "maybe, probably"), L("Seasons", "GH7x5w7mtjE", "4:34"), R(3)] },
    { title: "كلام اليوم العادي", goal: "تستخدم عبارات طبيعية عن يومك وشغلك", ex: "I'm running late. I have a busy schedule today.",
      tasks: [S("20 common phrases about your day", "HOUuvfkrogk", "8:40", "سجل صوتك دقيقتين عن واجباتك وخططك", "my duties, my plans and advice for a friend"), P("/æ/ و/e/ زي bad وbed", "iZGvNsLTGko", "10:22"), R(3, true)] },
    { title: "رد بطريقة طبيعية", goal: "تبدأ وترد على التحية بأكتر من طريقة", ex: "How's it going? Not bad, thanks. And you?",
      tasks: [S("Alternatives to How are you", "_tvdbQN1sMs", "7:40", "سجل حوار قصير بصوتك فيه 4 عبارات جديدة", "greetings and small talk at work"), L("Job Interviews", "qu66xCXhxy4", "6:35"), X("Writing", "نقاط ضعفك", 20, ["ارجع لأخطائك في الأيام 8 لـ12", "اختار أكتر خطأين بيتكرروا"], "اكتب 5 جمل صحيحة على كل خطأ", teach("Help me practise my two weakest points. First ask me what they are, then give me 8 short exercises about", "those two points"))] },
    { title: "مراجعة الهيكل", review: true, goal: "تتكلم عن مسؤولياتك وعاداتك وخططك بشكل طبيعي", ex: "I have to... I'm going to... I might...",
      tasks: review("خططك ومسؤولياتك", "must, have to, should, going to, will and might", "الواجبات والخطط", "اتكلم عن خطتك للسنة الجاية وشنو اللازم تعمله عشانها", talk("my responsibilities and my plans for next year", "Ask me to give reasons. ")) },

    { title: "الوصف بدرجته", goal: "توصف شخص أو مكان بدقة باستخدام very وquite وreally", ex: "The office is quite modern, but it is really crowded.",
      tasks: [G("adjectives with very, quite and really", "is-that-word-an-adjective-grammar-trick", "Ronnie", "اوصف شخص ومكان في 8 جمل، واستخدم very وquite وreally", "modern, crowded, friendly"), L("Neighborhoods", "LZUM9y0qF3I", "5:37"), P("S وTh زي sink وthink", "eqGG3yyRb5g", "13:32")] },
    { title: "المقارنة والتفضيل", goal: "تقارن بين حاجتين وتقول الأحسن منهم", ex: "This project is bigger, but the first one was the best.",
      tasks: [G("comparatives and superlatives", "comparative-superlative-adjectives-english", "Rebecca", "اكتب 8 جمل مقارنة", "bigger, the best"), L("Cars and Driving", "uvkY-UGeCmk", "4:11"), R(4)] },
    { title: "التعبير عن التفضيل", goal: "تتكلم عن الحاجات البتحبها وتشرح السبب", ex: "I enjoy reading, but I prefer watching documentaries.",
      tasks: [G("like, enjoy and prefer with -ing", "gerund-or-infinitive", "Ronnie", "اكتب فقرة عن الأشياء البتحبها", "opinions, preferences"), L("Reading and Books", "DTvgAxi5mVA", "4:23"), P("Th وZ زي then وzen", "AjGi0bEYVtw", "11:26")] },
    { title: "ربط الأفكار", goal: "تربط أفكارك بـbecause وso وalthough وbut", ex: "Although I was tired, I finished the work.",
      tasks: [G("because, so, although and but", "how-to-use-although-correctly-for-fluent-english", "Rebecca", "اكتب فقرة مترابطة من 8 جمل", "reasons, results"), L("Complaining", "AlJ5w1oP1Gc", "5:25"), R(4, true)] },
    { title: "جامل بلباقة", goal: "تمدح شغل زول أو ذوقه بعبارات طبيعية", ex: "You did a great job on that presentation.",
      tasks: [S("How to give compliments", "KkJVd9pf_HQ", "9:01", "سجل صوتك واوصف مكانك المفضل في دقيقتين", "my favourite place and people I admire"), P("F وV زي fan وvan", "PXWi8cMqc-Y", "13:00"), R(5)] },
    { title: "قول رأيك", goal: "تعبر عن رأيك في موضوع بسيط وتدي سبب ومثال", ex: "In my opinion, working from home is better because it saves time.",
      tasks: [S("Top phrases for small talk", "MuHLPNlkz-s", "13:35", "سجل رأيك في الشغل من البيت في دقيقة", "my opinions about work, cities and free time"), L("Emotions", "QQlen7x2aFs", "4:46"), X("Writing", "عوض الفاتك", 20, ["كمل أي مهمة كتابة ناقصة من الأيام 15 لـ18", "صححها بالـPrompt"], "اكتب رأيك في 6 جمل واستخدم although مرة واحدة على الأقل", "Act as my English writing teacher. My English level is A2. I will send you a short opinion paragraph. Correct my mistakes, explain each one simply, then give me a more natural version.")] },
    { title: "مراجعة التوصيلات", review: true, goal: "توصف وتقارن وتعبر عن رأيك بوضوح", ex: "It is more expensive, but I prefer it because...",
      tasks: review("قارن واختار", "adjectives, comparatives, superlatives, verbs with -ing and linking words", "الوصف والرأي", "قارن بين مدينتين سكنت فيهم واختار واحدة", talk("two cities I know and which one I prefer", "Ask me to compare them and give reasons. ")) },

    { title: "سرد الأحداث المتوازية", goal: "تحكي قصة فيها حدث مستمر وحدث قاطعه", ex: "I was driving when my phone suddenly rang.",
      tasks: [G("Past Continuous with while and when", "past-continuous", "Rebecca", "اكتب قصة قصيرة من 6 لـ8 جمل", "while, when, suddenly"), L("Fears", "M25ieTfZ1eI", "3:56"), P("S وSh زي see وshe", "oxWxft6i9E4", "15:18")] },
    { title: "الجمل الموصولة", goal: "تطول جملك بـwho وwhich وwhere", ex: "This is the company where I started my career.",
      tasks: [G("who, which and where", "who-that-which", "Rebecca", "اكتب 6 جمل مترابطة عن ناس وأماكن في حياتك", "people, things, places"), L("Museums", "vkOhudt_Ye8", "3:58"), R(5, true)] },
    { title: "القدرة والاحتمال", goal: "تعبر عن القدرة والاحتمال بـcan وcould وmay وmight", ex: "I could swim when I was five. She may be busy.",
      tasks: [G("can, could, may and might", "can-or-could-whats-the-difference", "Rebecca", "اكتب 8 جمل احتمالات", "ability, possibility"), L("Dentist", "irGnL5nzR0Y", "4:23"), P("N وNG زي thin وthing", "KaSwTxEL45w", "12:36")] },
    { title: "عادات الماضي", goal: "تقارن بين حياتك في الطفولة وحياتك هسه", ex: "I used to play football every day, but now I don't.",
      tasks: [G("used to", "i-used-to-i-would-talking-about-the-past-in-english", "Ronnie", "اكتب فقرة عن حياتك قبل وهسه", "habits, childhood"), L("High School", "zQNWyXKkdv0", "5:48"), R(6)] },
    { title: "احكي قصة", goal: "تحكي عن تغيير كبير حصل في حياتك", ex: "I used to be shy, but everything changed when I started working.",
      tasks: [S("Better responses to Thank you", "PaQuC1LWYcg", "8:01", "سجل صوتك عن تغيير حصل في حياتك", "a big change in my life"), P("/e/ و/ɪ/ زي pen وpin", "QrRyrHFEmEE", "10:11"), R(6, true)] },
    { title: "مراجعة شاملة", goal: "تجمع 3 أزمنة في فقرة واحدة بدون لخبطة", ex: "I live in Khartoum. I moved here in 2020. I have made many friends.",
      tasks: [X("Grammar", "كل الأزمنة", 20, ["راجع قواعد الأسابيع الأربعة من كراستك", "حدد أضعف قاعدتين عندك", "افتح الـPrompt واشتغل عليهم"], "اكتب جملتين على كل زمن درسته", teach("Give me 10 mixed exercises about", "the present simple, past simple, present perfect, past continuous and going to", "At the end, list my repeated mistakes.")), L("Communication", "6kDaIzmEMpE", "4:51"), X("Writing", "فقرة بـ3 أزمنة", 15, ["اختار موضوع واحد عن حياتك", "استخدم المضارع والماضي والـPresent Perfect"], "اكتب فقرة من 8 جمل تجمع 3 أزمنة", "Act as my English writing teacher. My English level is A2. I will send you a paragraph that uses three tenses. Check every verb tense, explain my mistakes simply, then give me a more natural version.")] },
    { title: "مراجعة التشطيب", review: true, goal: "تفهم نص أو مقطع وتلخصه بكلماتك", ex: "The text is about... The main idea is...",
      tasks: [L("Learning", "Z-GfkjPXCwc", "4:40", "اكتب ملخص للمقطع في 5 جمل"), X("Reading", "تلخيص نص", 20, ["اختار أحسن قصة قريتها في الخطة وارجع ليها", "اكتب الفكرة الرئيسية في جملة واحدة", "اكتب 3 أحداث مهمة بالترتيب"], "لخص القصة في فقرة من 6 جمل"), X("Speaking", "احكي الملخص", 15, ["اقفل الكراسة واحكي الملخص بصوتك", "افتح الـPrompt وجاوب على الأسئلة"], "سجل الملخص في دقيقتين", "Act as my English speaking partner. My English level is A2. I will tell you a short summary of a story I read. Ask me five questions about it, one at a time. Correct my mistakes using simple explanations and give me a more natural version of my summary.")] },

    { title: "قيم مشروعك", goal: "تحدد اتحسنت في شنو وشنو المحتاج تكرار", ex: "I have improved my speaking, but I still need to practise writing.",
      tasks: [X("Writing", "What I improved", 15, ["قارن أول فقرة كتبتها مع آخر فقرة", "اكتب 3 حاجات اتحسنت فيها و2 محتاجين شغل"], "اكتب فقرة بعنوان What I improved"), X("Reading", "سجل المفردات كامل", 15, ["اقرا كل كلمات الأسابيع الأربعة", "اختبر نفسك وحدد النسيتها"], "اكتب أصعب 10 كلمات في جمل جديدة"), X("Speaking", "نقاط قوتك وضعفك", 15, ["افتح الـPrompt واتكلم عن تقدمك"], "سجل دقيقة عن خطوتك الجاية في الإنجليزي", talk("my strengths, my weaknesses and my progress in English"))] },
    { title: "المهمة النهائية", goal: "تعرف نفسك وتحكي خبرة وخطة وقصة في كلام واحد متصل", ex: "Let me introduce myself... I have... I'm going to... One day, I was...",
      tasks: [X("Writing", "جهز كلامك", 15, ["اكتب 3 جمل تعريف بنفسك", "اكتب 3 جمل عن خبرة و3 عن خططك", "اكتب قصة قصيرة في 4 جمل"], "اربط الأجزاء الأربعة في نص واحد"), X("Speaking", "سجل مشروعك", 15, ["اقفل الكراسة واتكلم من راسك", "كمل للنهاية حتى لو غلطت"], "سجل من دقيقتين لـ3 دقائق"), X("Grammar", "صحح مشروعك", 15, ["انسخ النص في الـPrompt", "اقرا التصحيح وافهم سبب كل خطأ"], "اكتب النسخة النهائية في كراستك", "Act as my English teacher. My English level is A2. I will send you a text with an introduction, an experience, my future plans and a short story. Correct every mistake using simple explanations, then give me a more natural version. Finally, tell me the two grammar points I should study to reach B1.")] }
  ];
}
