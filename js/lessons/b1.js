// خطة B1: خطة ريم 8 أسابيع في 30 يوم. كل أسبوع من الأصل = 3 أيام هنا، ومهام الـRevise في أيام المراجعة
{
  const K = window.KIT("B1"), { X, talk, teach } = K;
  const G = (t, slug, by, task) => K.G(t, slug, by, task, "", 20);
  const E = (t, id, len, task) => K.L(t, id, len, "Easy English", task, 15);
  const BBC = task => K.L("Office English", "https://www.bbc.co.uk/learningenglish/english/features/office-english", "", "BBC Learning English", task, 15);
  const D = (t, id) => K.R(t, id, "مكتبة عبدالرحمن حجازي", false, 10);
  const BC = (t, slug) => K.R(t, "https://learnenglish.britishcouncil.org/general-english/story-zone/a2-b1-stories/" + slug, "British Council", false, 10);
  const V = (topic, list, task) => X("Vocabulary", topic, 15, ["اختار 8 كلمات من القصة ومن المقطع بتاعين أمس، أو من الـPrompt", "اكتب الكلمة في وش ورقة، وفي الضهر المعنى وجملة ومرادف", "راجع أوراق المرات الفاتت قبل ما تضيف الجديد"], task,
    `Act as my English vocabulary coach. My English level is B1. Teach me 8 useful words and phrases about ${list}. For each one, give me a simple meaning, a synonym and an example. Then quiz me, one question at a time, and wait for my answer.`);
  const lucy = (t, id, len, extra) => K.P(t, id, len, "English with Lucy", "سجل 5 جمل فيها الكلمات الصعبت عليك واسمعها", extra);
  const zero = (t, id) => ({ text: t, url: "https://www.youtube.com/watch?v=" + id });
  const W = (title, task, check) => X("Writing", title, 15, ["اكتب المهمة في كراستك بدون مساعدة", ...check.map(c => "تأكد: " + c), "صحح كتابتك بالـPrompt واكتب النسخة النهائية"], task,
    "Act as my English writing teacher. My English level is B1. I will send you a short text. Correct my mistakes, explain the important ones simply, then give me a more natural version. Finally, give me one tip to make my writing more connected.");
  const PL = "https://www.youtube.com/playlist?list=PL7D-yPomwvWYugk2-JE8WrGcPh3t72RbP";
  const chad = (t, id, len) => K.S(t, id, len, "English Coach Chad", "سجل 30 ثانية وانت بتعمل Shadowing وقارنها مع المتحدث", undefined,
    [id === PL ? "افتح القائمة واختار مقطع جديد ما عملته قبل كده" : "اسمع المقطع مرة كاملة بدون ما تتكلم", "كرر مع المتحدث في نفس اللحظة، وركز على السرعة والنغمة", "عيد الجزء الصعب 3 مرات"], 10);
  const O = (title, task, prompt) => X("Speaking", title, 15, ["فكر دقيقتين واكتب 3 نقاط بس", "اتكلم من دقيقة لـ3 دقائق بدون ما تقيف عند الأخطاء الصغيرة", "افتح الـPrompt وكمل المحادثة"], task, prompt);
  const review = (about, a, b) => [
    X("Grammar", "مراجعة القواعد", 15, ["راجع قواعد المرحلة من كراستك", "كمل أي درس ما كملته", AI_STEP], "اكتب جملتين عنك على كل قاعدة", teach("Give me 10 mixed exercises about", about, "At the end, list my repeated mistakes.")),
    O(a.title, a.task, a.prompt), O(b.title, b.task, b.prompt)];

  window.LESSONS.B1 = [
    // الأسبوع 1 من الأصل
    { title: "تجارب حياتك", goal: "تحكي عن تجارب عملتها وتجارب ما عملتها، وتقول حصلت متين", ex: "I have worked on big projects. I finished the last one in May.",
      tasks: [G("Present Perfect or Past Simple", "confusing-english-grammar-past-simple-or-present-perfect", "Rebecca", "اكتب 6 جمل عن حاجات عملتها أو ما عملتها"), E("Conversation with Strangers", "X9O8dmvBhqA", "14:18"), BC("First Star I See Tonight", "first-star-i-see-tonight-a2/b1")] },
    { title: "كلمات التجارب", goal: "تستخدم 8 كلمات جديدة عن التجارب، وتنطق نهاية ed صح", ex: "It was a challenging experience, but I learned a lot.",
      tasks: [V("كلمات عن التجارب والخبرات", "life experiences and challenges", "اكتب جملة عنك بكل كلمة"), lucy("نطق نهاية -ed", "vv7cBMCBUdk", "14:57", zero("Roberta ran rings around the Roman ruins", "Q8yEB1i4PmE")), W("مهمة التجارب", "اكتب 6 جمل عن أشياء عملتها وما عملتها، و3 منها فيها تفاصيل زي متين ومع منو", ["كل جملة فيها have أو has مع التصريف التالت", "في جملة منفية واحدة على الأقل"])] },
    { title: "موقف صعب", goal: "تحكي عن موقف صعب مر عليك وتربط الأحداث ببعض", ex: "Although it was difficult, I stayed calm, so we solved the problem.",
      tasks: [G("because, so, although and but", "how-to-use-although-correctly-for-fluent-english", "Rebecca", "اكتب 4 جمل، كل واحدة بأداة ربط مختلفة"), chad("English Shadowing Practice", "yVPYHNslNyc", "6:24"), O("Describe a difficult situation", "سجل صوتك واحكي عن موقف صعب، حصل شنو واتعاملت معاه كيف", talk("a difficult situation I experienced, what happened and how I dealt with it", "Ask follow-up questions. "))] },
    // الأسبوع 2
    { title: "ever وnever وjust", goal: "تستخدم ever وnever وjust وalready وyet في مكانها الصحيح", ex: "I have already sent it. I haven't heard back yet.",
      tasks: [G("Present Perfect with ever, never, just, already and yet", "present-perfect-tense", "Rebecca", "اكتب 5 جمل، كل واحدة بكلمة من الخمسة"), BBC("اكتب 4 عبارات بتنفعك في شغلك واستخدمها في جمل"), D("From Books to Brains: Dr Carson", 580970)] },
    { title: "أسبوعك في فقرة", goal: "تلخص أسبوعك في فقرة متصلة، ما جمل متفرقة", ex: "This week has been busy. I have just finished a big task.",
      tasks: [V("كلمات عن الإنجاز والشغل", "work progress and achievements", "اكتب مرادف لكل كلمة وجملة"), lucy("نطق أشهر 100 كلمة إنجليزية", "R5NC9yyTeZ8", "10:41"), W("لخص أسبوعك", "لخص أسبوعك في 5 جمل بـever وnever وjust وalready وyet", ["كل كلمة مستخدمة مرة على الأقل وفي مكانها الصحيح", "النص فقرة متصلة"])] },
    { title: "اتعلمت شنو", goal: "تتكلم عن حاجة اتعلمتها قريب وأثرها عليك", ex: "I have learned how to manage my time better.",
      tasks: [G("has been or has gone", "confusing-english-grammar-has-been-or-has-gone", "Rebecca", "اكتب 6 جمل عن ناس بتعرفهم وسافروا"), chad("Repeat After Me Story", "wMwN94BSPWM", "9:43"), O("What I have learned recently", "سجل دقيقتين بعنوان What I have learned recently", talk("what I have learned recently and how it changed me", "Ask follow-up questions. "))] },
    { title: "مراجعة الأساس", review: true, goal: "تحكي عن تجربة شخصية كاملة بثقة", ex: "One experience I will never forget is...",
      tasks: review("the present perfect, the past simple and linking words",
        { title: "تجربة شخصية", task: "سجل دقيقة عن تجربة شخصية", prompt: talk("a personal experience that I will never forget", "Ask follow-up questions. ") },
        { title: "ملخص المرحلة", task: "لخص بصوتك شنو الاتعلمته في الأسبوع ده", prompt: talk("what I learned this week and what is still difficult for me") }) },

    // الأسبوع 3
    { title: "خطط ومواعيد", goal: "تفرق بين الخطة بـgoing to والموعد المرتب بـPresent Continuous", ex: "I'm going to change my job. I'm meeting the manager tomorrow.",
      tasks: [G("going to and Present Continuous for the future", "future-going-to-present-continuous", "Rebecca", "اكتب 3 خطط و3 مواعيد مرتبة"), E("English for Travel", "WNIhKv_nyl0", "17:30"), D("Journey Between Two Worlds", 795534)] },
    { title: "كلمات المستقبل", goal: "تتكلم عن خططك وأهدافك بكلمات أدق", ex: "My main goal is to get promoted by next year.",
      tasks: [V("كلمات الخطط والأهداف", "future plans, goals and deadlines", "اكتب هدفك الأساسي في 3 جمل بالكلمات الجديدة"), lucy("3 طرق عشان كلامك يكون أوضح", "jrwglP9EQOU", "16:03"), W("خططك ومواعيدك", "اكتب 6 جمل عن مواعيدك وخططك الجاية", ["going to للخطة المؤكدة وwill للقرار اللحظي أو التوقع", "في موعد مرتب بالـPresent Continuous", "الزمن محدد زي tomorrow وnext week"])] },
    { title: "قرار وتوقع", goal: "تستخدم will للقرار اللحظي والتوقع والوعد", ex: "I think English will open new doors for me.",
      tasks: [G("will or going to", "will-or-going-to", "Rebecca", "اكتب 5 توقعات عن مجالك بعد 10 سنين"), chad("Shadowing with a Story", "GkUZe1WTn24", "9:12"), O("Plans and goals", "سجل دقيقتين عن خططك وأهدافك", talk("my plans, my goals and my predictions for the next five years", "Ask me to explain why. "))] },
    // الأسبوع 4
    { title: "النصيحة", goal: "تدي نصيحة واضحة ومربوطة بسبب", ex: "You should apply now because the deadline is close.",
      tasks: [G("should for advice", "modal-should-in-english", "Rebecca", "اكتب 6 نصائح لزول بادي شغل جديد"), E("How can I help you?", "QrMLKN8bSxY", "17:46"), BC("Frank's Last Case", "franks-last-case-a2/b1")] },
    { title: "حل مشكلة", goal: "تقرا موقف واقعي وتقدم ليه حلول مختلفة", ex: "If I were you, I would talk to them first.",
      tasks: [V("كلمات النصيحة والاحتمال", "giving advice and talking about possibility", "اكتب نصيحة بكل كلمة"), lucy("الحرف الما بيتنطق في البريطاني", "K0xYMBmdUsI", "12:51", zero("Wayne went to Wales to watch walruses", "JDn6awB2Ico")), W("3 نصائح بأسبابها", "زميلك عايز يخلي شغله عشان مضغوط. اكتب ليه 3 نصائح بأسبابها", ["should للنصيحة وmay أو might للاحتمال", "كل نصيحة معاها because", "النصايح مختلفة فعلا"])] },
    { title: "الاحتمال والاعتذار", goal: "تعتذر عن موعد فات وتطلب موعد جديد", ex: "I'm sorry I missed the interview. May I request another appointment?",
      tasks: [G("may and might", "modals-3-easy-rules", "Rebecca", "اكتب 6 جمل عن حاجات ممكن تحصل بكرة"), chad("English Speaking Practice", "nrvLavmcQ0g", "11:30"), O("Call the company", "سجل المكالمة: فاتك Interview مهم، اشرح الحصل واعتذر واطلب موعد جديد", "Act as a company receptionist. My English level is B1. I missed an important job interview and I am calling to explain, apologize and request another appointment. Speak in short sentences and wait for my answer each time. At the end, correct my mistakes using simple explanations.")] },
    { title: "مراجعة الهيكل", review: true, goal: "تتكلم عن مستقبلك، وتساعد زول يحل مشكلة", ex: "You might feel nervous, but you should try.",
      tasks: review("going to, will, the present continuous for the future, should, may and might",
        { title: "خططك وأهدافك", task: "سجل دقيقتين عن خططك", prompt: talk("my plans and goals", "Ask me what might go wrong. ") },
        { title: "Give advice and solve a problem", task: "حل مشكلة واحدة من الـPrompt في دقيقتين", prompt: "Act as a friend who needs advice. My English level is B1. Tell me about a realistic problem at work or at home and ask for my advice. Reply to my advice and ask me for reasons. After five messages, correct my mistakes using simple explanations." }) },

    // الأسبوع 5
    { title: "الوصف والمقارنة", goal: "تقارن بين أماكن أو خيارات بدقة", ex: "Dubai is more expensive than Cairo, but it is the most modern city I know.",
      tasks: [G("comparatives and superlatives", "comparative-superlative-adjectives-english", "Rebecca", "قارن بين مدينتين في 6 جمل"), E("English in Social Situations", "9i4z_qXdrX4", "16:04"), D("Willows Hotel", 580959)] },
    { title: "وصف متقدم", goal: "توصف ناس وأماكن بكلمات أقوى من good وbad", ex: "She is reliable, and the atmosphere here is welcoming.",
      tasks: [V("صفات متقدمة للناس والأماكن", "describing people's personality and places", "اوصف زميل ومكان بالكلمات الجديدة"), lucy("انطق 100 كلمة يومية", "X627czLUsGY", "21 دقيقة"), W("خيارين وقرار", "قارن بين الدراسة براك والدراسة مع مجموعة، واختار واحدة", ["المقارنة مستخدمة صح", "في سببين واضحين", "الخاتمة فيها قرار نهائي"])] },
    { title: "تفضل شنو", goal: "تقول تفضيلك بـprefer وwould rather وتدافع عنه", ex: "I would rather work in a team than work alone.",
      tasks: [G("prefer and would rather", "preference-how-to-talk-about-what-you-want-in-english", "درس إضافي", "اكتب 6 جمل، 3 بـprefer و3 بـwould rather"), chad("Shadowing a Fun Story", "XjCD9ShpZrE", "9:47"), O("Studying alone or in a group", "سجل دقيقتين: بتفضل تذاكر براك ولا مع مجموعة وليه", talk("studying alone or studying in a group and which one I prefer", "Disagree with me politely and ask for reasons. "))] },
    // الأسبوع 6
    { title: "نقل الكلام", goal: "تنقل كلام قالو زول تاني بالزمن الصحيح", ex: "He said that he was busy. She told me that she had finished.",
      tasks: [G("reported speech", "english-grammar-reported-speech", "Rebecca", "انقل 6 جمل قالوها ليك ناس الأسبوع ده"), E("English for Business and Work", "LBOT2uEZgE0", "14:06"), D("The Disappearing Diamond", 580955)] },
    { title: "كلمات الرأي", goal: "تعبر عن رأيك وتوافق أو تختلف باحترام", ex: "I see your point, but I don't completely agree.",
      tasks: [V("عبارات الرأي والاتفاق والاختلاف", "expressing opinions, agreeing and disagreeing politely", "اكتب رد على رأي ما بتتفق معاه"), lucy("أصعب 100 كلمة في النطق", "AKydcBTm8xE", "18 دقيقة"), W("رأي بسببين ومثال", "اكتب رأيك في عبارة Remote work is better than office work", ["في جملة Reported Speech واحدة", "في جملة First Conditional واحدة", "الرأي معاه سببين ومثال"])] },
    { title: "لو حصل كده", goal: "تتكلم عن نتيجة متوقعة باستخدام الـFirst Conditional", ex: "If I practise every day, I will improve.",
      tasks: [G("first conditional", "zero-and-first-conditionals", "Ronnie", "اكتب 6 جمل عن مستقبلك بـif"), chad("مقطع جديد من اختيارك", PL, ""), O("Tell a story", "احكي قصة بالكلمات journey, mistake, stranger, phone, surprised", "Act as my English speaking partner. My English level is B1. I will tell you a story using these words: journey, mistake, stranger, phone, surprised. Ask me questions to help me continue the story, one at a time. At the end, correct my mistakes and give me a more natural version of the story.")] },
    { title: "مراجعة التوصيلات", review: true, goal: "تقارن وتقرر وتدافع عن رأيك في نقاش", ex: "In my opinion... because... For example...",
      tasks: review("comparatives, superlatives, prefer, would rather, reported speech and the first conditional",
        { title: "Compare and decide", task: "قارن بين عرضين شغل واختار واحد في دقيقتين", prompt: "Act as my career coach. My English level is B1. Give me two different job offers and ask me to compare them and choose one. Challenge my choice politely, one question at a time. At the end, correct my mistakes using simple explanations." },
        { title: "Express your opinion", task: "سجل رأيك في عبارة جدلية مع سببين ومثال", prompt: "Act as a friendly debate partner. My English level is B1. Give me one interesting statement and ask for my opinion. Disagree politely and ask for reasons and examples. After five messages, correct my mistakes using simple explanations." }) },

    // الأسبوع 7
    { title: "المبني للمجهول", goal: "تركز على الحدث نفسه لمن ما يكون مهم منو العمله", ex: "The report is checked every week. The road was repaired.",
      tasks: [G("passive voice", "learn-english-grammar-active-passive", "درس إضافي", "اكتب 6 جمل عن حاجات بتتعمل في شغلك بالمبني للمجهول"), BBC("اسمع حلقة جديدة واكتب 5 جمل عن الفكرة الرئيسية"), BC("The Green Wars", "green-wars-a2/b1")] },
    { title: "مواقف حياتية", goal: "تتعامل مع فندق أو مطعم وتقدم شكوى بأدب", ex: "I'm afraid the air conditioner is broken. Could you send someone?",
      tasks: [V("الفندق والمطعم والشكوى", "hotels, restaurants and polite complaints", "اكتب شكوى مؤدبة من 4 جمل"), K.P("تدريب نطق B وT", "Kh7aGhsMqOs", "14:17", "English Zero", "قول Betty Botter bought a bit of butter 5 مرات وزيد السرعة"), K.G("second conditional", "second-third-conditionals", "درس إضافي", "اكتب 5 جمل تبدأ بـIf I were أو If I had", "", 15)] },
    { title: "جمل أطول", goal: "تضيف معلومات جوه الجملة بـwho وwhich وthat", ex: "The engineer who designed this bridge lives in Khartoum.",
      tasks: [G("relative clauses with who, which and that", "who-that-which", "Rebecca", "اكتب قصة قصيرة فيها 4 جمل موصولة"), chad("مقطع جديد من اختيارك", PL, ""), O("اوصف صورة", "افتح صورة من تلفونك واوصفها: شنو البيحصل، وشنو الحصل قبلها، وشنو ممكن يحصل بعدها", "Act as my English speaking partner. My English level is B1. I will describe a photo to you. Ask me what is happening, what happened before, what might happen next and how the people feel, one question at a time. Correct my mistakes using simple explanations.")] },
    // الأسبوع 8
    { title: "عادات الماضي", goal: "تتكلم عن عادات كانت عندك زمان بـused to وwould", ex: "I used to live in Omdurman. We would meet every Friday.",
      tasks: [G("used to and would", "i-used-to-i-would-talking-about-the-past-in-english", "Ronnie", "اكتب 6 جمل عن عاداتك زمان"), E("Learn English through Real Conversations", "Rfw73jD07eo", "14:55"), D("A Tale of the Silk Road", 800182)] },
    { title: "كل كلماتك", goal: "تسترجع كلمات الخطة كلها وتستخدمها في كلامك", ex: "You've finished the plan, haven't you?",
      tasks: [V("مراجعة كل أوراقك", "the topics I studied: experiences, plans, advice, descriptions, opinions and travel", "اختار أصعب 10 كلمات واكتب بيها قصة"), K.P("اتكلم زي الأمريكان", "otUnhd8ozg8", "11:06", "Lingua Marina", "سجل دقيقة وطبق فيها نصيحتين من الفيديو"), K.G("question tags", "english-grammar-tag-questions-for-all-tenses", "درس إضافي", "اكتب 6 أسئلة بـTag في الآخر", "", 15)] },
    { title: "كل الأزمنة", goal: "تختار الزمن الصحيح في كلام طويل بدون ما تقيف", ex: "I have been here for years, but I'm moving next month.",
      tasks: [G("review of all tenses", "learn-english-tenses-review", "Rebecca", "اكتب جملة واحدة عنك على كل زمن بتعرفه"), chad("مقطع 7 دقائق من اختيارك", PL, ""), O("Role play", "اختار فندق أو مطعم أو Interview ونفذ الموقف كامل", "Act as a hotel receptionist, a waiter or a job interviewer. Ask me which one I want. My English level is B1. Stay in the role, speak naturally and wait for my answer each time. After eight messages, correct my mistakes using simple explanations.")] },
    { title: "مراجعة التشطيب", review: true, goal: "تنفذ موقف حقيقي كامل من البداية للنهاية", ex: "The room that I booked hasn't been cleaned.",
      tasks: review("the passive voice, relative clauses, the second conditional, used to and question tags",
        { title: "Role play: موقف حقيقي", task: "سجل الموقف بصوتك وفيه جملة Passive وجملة Relative Clause", prompt: "Act as a hotel manager. My English level is B1. I have a problem with my room and I want to complain politely. Encourage me to use the passive voice and relative clauses. Wait for my answer each time. At the end, correct my mistakes using simple explanations." },
        { title: "لو كنت مكاني", task: "جاوب في دقيقتين: لو عندك سنة إجازة حتعمل شنو", prompt: talk("what I would do in imaginary situations, for example if I had a free year or a million dollars") }) },

    { title: "إطار الكلام", goal: "تنظم أي كلام في مقدمة ونقاط ومثال ورأي وخاتمة", ex: "Today, I'm going to talk about... First... For example... In my opinion... Overall...",
      tasks: [X("Speaking", "إطار الـSpeaking", 15, ["المقدمة: Today, I'm going to talk about", "النقاط: First وMoreover وHowever", "المثال: For example", "الرأي: In my opinion", "الخاتمة: Overall"], "اختار موضوع بتعرفه واتكلم دقيقة بالإطار ده"), X("Writing", "جهز مشروعك", 20, ["اكتب رأيك في موضوع بـIn my opinion", "اكتب تجربة من ماضيك", "اكتب نصيحة بـIf I were you, I would", "اكتب خطتك الجاية بـI am going to"], "رتب الأجزاء الأربعة على الإطار"), X("Reading", "تقييم ذاتي", 10, ["اقرا أول كتابة وآخر كتابة ليك في الخطة", "حدد 3 حاجات اتحسنت و2 محتاجين شغل"], "اكتب خطوتك الجاية في جملتين")] },
    { title: "المشروع النهائي", goal: "تقدم عرض من 2 لـ3 دقائق بمقدمة وأفكار وخاتمة", ex: "Today, I'm going to talk about... Overall, I believe...",
      tasks: [X("Speaking", "تمرين أخير", 10, ["اقرا نقاطك مرة واحدة", "اتكلم قدام المراية بدون ورقة"], "حدد جزء واحد محتاج تحسنه"), X("Speaking", "سجل المشروع", 20, ["سجل صوت أو فيديو من 2 لـ3 دقائق", "سجل بدون توقف، الأخطاء الصغيرة عادية", "لازم يكون فيه رأي وتجربة ونصيحة وخطة"], "احتفظ بالتسجيل عندك"), X("Grammar", "صحح مشروعك", 15, ["انسخ نص مشروعك في الـPrompt", "اقرا التصحيح وافهم سبب كل خطأ"], "اكتب النسخة النهائية", "Act as my English teacher. My English level is B1. I will send you the text of my short presentation. Correct every important mistake using simple explanations, then give me a more natural version. Finally, tell me the two things I should work on to reach B2.")] }
  ];
}
