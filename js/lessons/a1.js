// خطة A1، 30 يوم. لتعديل درس أو رابط غير السطر بتاعه هنا بس
{
  const yt = id => "https://www.youtube.com/watch?v=" + id;
  const mins = len => +len.split(":")[0];
  const long = len => mins(len) > 12 ? "شوف أول 12 دقيقة، ووقف الفيديو كل ما تلقى مثال وكرره بصوتك. الباقي اختياري، وممكن تكمله في يوم المراجعة" : "شوف الفيديو كامل، ووقفه كل ما تلقى مثال وكرره بصوتك";

  // قواعد: عنوان، فيديو، مدته، وحدة الكتاب، مهمة، كلمات الإملاء
  const G = (topic, id, len, unit, task, spell, focus) => ({
    skill: "Grammar", title: topic, min: 20, source: "English Start", len, url: yt(id),
    steps: [focus || long(len), "اكتب القاعدة ومثالين في كراستك", AI_STEP],
    task: task, spell,
    prompt: DRILL("A1", "grammar", topic, spell)
  });
  // استماع
  const L = (topic, id, len) => ({
    skill: "Listening", title: topic, min: 10, source: "Listening Time", len, url: yt(id),
    steps: ["اسمع المقطع أول مرة بدون ترجمة وحاول تفهم الفكرة العامة", "المرة التانية شغل الـCaptions من الفيديو وحدد الكلمات الجديدة", "ارجع للأجزاء الما فهمتها واسمعها تاني بدون الكتابة"],
    task: "اختار 3 جمل من المقطع واكتبها، وغير فيها كلمة أو كلمتين عشان تكون عنك انت"
  });
  // قراءة
  const R = (n, title, book, again) => ({
    skill: "Reading", title: title, min: 15, source: "مكتبة عبدالرحمن حجازي", len: "القصة " + n, url: "https://dalilk.com/resources/fluency/read?book=" + book,
    steps: again
      ? ["كمل القصة من محل وقفت، ولو خلصتها اقراها تاني من البداية", "اقرا صفحة واحدة بصوت عالي", "راجع الكلمات الكتبتها المرة الفاتت"]
      : ["اقرا 10 دقائق، ولو ما خلصت القصة حتكملها في يوم القراءة الجاي", "ما تقيف عند كل كلمة، حاول تفهمها من الجملة", "اكتب 5 كلمات جديدة بس مع معناها"],
    task: again ? "احكي القصة بصوتك في 4 جمل إنجليزية بسيطة" : "اكتب جملتين بالإنجليزي عن الحصل في الجزء القريته"
  });
  // مفردات: العنوان، الفيديو، مدته، المصدر، كلمات الـPrompt، المهمة، more: خطوات خاصة أو فيديو تاني لنفس اليوم
  const V = (topic, id, len, source, words, task, more = {}) => ({
    skill: more.skill || "Vocabulary", title: topic, min: 20, source, len, url: yt(id) + (more.at || ""),
    steps: [...(more.steps || ["شوف الفيديو مرة كاملة، والمرة التانية وقفه وكرر كل كلمة بصوتك"]),
      more.also ? `افتح فيديو ${more.also.title} من ${more.also.source}، واكتب منه 4 كلمات جديدة` : "اختار 8 كلمات، واكتب كل كلمة في جملة كاملة", AI_STEP],
    task, also: more.also && { ...more.also, url: yt(more.also.id) },
    prompt: DRILL("A1", "vocabulary", words)
  });
  // نطق
  const TW = [["She sells seashells by the sea shore", "pbNXDj6F6Ko"], ["Red lorry, yellow lorry", "7hXIepNcy5k"], ["I scream, you scream", "e7fGQaIPPCo"], ["The sixth sick sheik", "O2XYmckWEjs"], ["Peter Piper", "-SNbS8cc-oE"], ["How much wood", "3H_-Til2_3k"], ["If Stu chews shoes", "WcnUJTgYQuI"], ["Six slippery snails", "of1_a9kEDFQ"], ["Fuzzy Wuzzy", "AImekjsix1k"], ["A big black bug", "JzgsWWdSFcs"]];
  const PH = [["804e5iDYzSc", "14:16"], ["DTZAQ9B1yIU", "14:42"], ["ac0rDm-G2wM", "12:48"], ["Lc7tVqD1Xl4", "10:03"], ["Shn-VnocabE", "12:26"], ["AH5S0i3PJ00", "15:26"], ["fDD0qKMw1iQ", "16:13"], ["JuMgujNb4sI", "17:49"], ["bnu4lt5g5RU", "18:23"], ["Gc17j2Jj46Y", "14:47"]];
  const P = n => ({
    skill: "Pronunciation", title: "كورس الصوتيات، الدرس " + n, min: 15, source: "zAmericanEnglish", len: PH[n - 1][1], url: yt(PH[n - 1][0]),
    steps: ["شوف الدرس، وكرر كل صوت بعد المدرس بصوت عالي", "اكتب 5 كلمات فيها الصوت الاتعلمته واقراها"],
    task: "قول الـTongue Twister ده 5 مرات، ابدأ ببطء وزيد السرعة",
    extra: { text: TW[n - 1][0], url: yt(TW[n - 1][1]) }
  });
  // محادثة: كل يوم المقطع البعده من قائمة ريم للـShadowing، بالترتيب
  const SHADOW = [["eZ8bpKjuQnY", "9:49"], ["ezh9j2bHjkQ", "15:11"], ["PkDt-XLFacU", "14:59"], ["t2p7lNmvcew", "14:20"], ["5jD711eyXog", "14:25"], ["v3n2kr8nHVw", "13:13"], ["_yP1an89B2c", "13:36"], ["iYoVK5K4gZQ", "14:06"], ["exBO-ydJ5D4", "13:35"], ["32LHdzqL0g4", "15:05"]];
  let turn = 0;
  const S = about => { const [id, len] = SHADOW[turn++]; return {
    skill: "Speaking", title: "English Shadowing " + turn, min: 10, source: "English Easy Practice", len, url: yt(id) + "&list=PLpODSd__yLPXEUEBuoOwAda_T1qtcZqxG",
    steps: ["شغل أول 5 دقائق من المقطع، وكرر مع المتحدث في نفس اللحظة جملة جملة", "افتح الـPrompt التحت واتكلم 5 دقائق، ولو قدرت استخدم الصوت بدل الكتابة"],
    task: "سجل صوتك وانت بتجاوب على سؤال واحد، واسمعه مرة واحدة",
    prompt: `Act as my English speaking partner. My English level is A1. Ask me five simple questions about ${about}. Ask one question at a time and wait for my answer. Correct my mistakes using simple explanations and give me a more natural version of each answer.`
  }; };
  const self = (skill, title, min, steps, task, prompt) => ({ skill, title, min, steps, task, prompt });
  const review = (units, words, topic, test, prompt) => [
    self("Grammar", "مراجعة القواعد", 15, ["ارجع لكراستك واقرا القواعد الكتبتها", AI_STEP, "اكتب كل خطأ وصححه جنبه"], "اكتب جملة واحدة صحيحة على كل قاعدة راجعتها",
      `Act as my English teacher. My English level is A1. Give me 10 mixed exercises about ${topic}. Give me one exercise at a time and wait for my answer. Correct my mistakes using simple explanations. At the end, list my repeated mistakes.`),
    self("Writing", "كلمات المرحلة من الذاكرة", 15, ["اكتب كل الكلمات البتتذكرها عن " + words + " بدون ما تفتح الكراسة", "قارن مع كراستك، والكلمة النسيتها اكتبها 3 مرات", "لو في فيديو ما كملته الأيام الفاتت، كمله هسه"], "اختار 6 كلمات واكتب بيها فقرة قصيرة"),
    self("Speaking", "اختبار ذاتي", 15, ["افتح الـPrompt وجاوب بدون ما ترجع للكراسة", "بعد ما تخلص، سجل نفسك دقيقة واحدة في نفس الموضوع", "اسمع التسجيل وحدد خطأ واحد في النطق وخطأ واحد في القاعدة"], test, prompt)
  ];

  const LI = { lang: ["Language Learning", "erjMgola4fQ", "3:43"], cook: ["Cooking", "uVGV8LG3HHM", "5:59"], pets: ["Pets", "2XRnB4wy4yA", "4:28"], daily: ["Daily Routine", "aQ0w2I0Eb9I", "4:46"], social: ["Social Media Apps", "Y6CERK3AXCw", "4:31"], ex: ["Exercise", "uxbG_tFS0Jw", "4:47"], homes: ["Homes", "ApzkloKc3Lc", "4:30"], jobs: ["Jobs", "v95eemWZ-4s", "4:37"], trans: ["Transportation", "Wlehc1l50bk", "4:25"], tech: ["Technology", "96SnY-0Ofw0", "4:38"], shop: ["Supermarket", "XWq58Abc7zk", "4:37"], money: ["Money", "h6sAX1y35Zg", "4:56"], edu: ["Education", "SXR3KPLyyt0", "6:04"], free: ["Free Time", "2hFGsSB02JY", "6:51"], net: ["The Internet", "U39JONkW2FE", "7:07"] };
  const l = k => L(...LI[k]);
  const ST = [["The House of Hilltop", 564576], ["Eddie's Journey", 571238], ["The Man Who Looked Up", 565392], ["The Old Books Mystery", 580953], ["Helen Keller: Journey to Light", 572368], ["The Secret Painting", 791581], ["The Lost Necklace", 791763], ["Designing the Future", 793861]];
  const r = (n, again) => R(n, ST[n - 1][0], ST[n - 1][1], again);

  // goal: هدف اليوم، ex: مثال خطة الـ10 دقائق
  window.LESSONS.A1 = [
    { title: "عرف نفسك", goal: "تعرف نفسك وتقول اسمك وشغلك وبلدك باستخدام am و is و are", ex: "I am an engineer. I am from Sudan.",
      tasks: [G("am / is / are", "pQwWrlLplog", "13:19", 1, "اكتب 5 جمل عن نفسك", "am, is, are, my, your"), l("lang"), r(1)] },
    { title: "العائلة", goal: "تتكلم عن أفراد عائلتك بجمل بسيطة وواضحة", ex: "This is my brother. His name is Ali.",
      tasks: [V("My family", "vZQ7awnx3Vk", "2:04", "Test-English", "family members, countries and nationalities", "اكتب 5 جمل عن عائلتك", { skill: "Listening",
        steps: ["اسمع المقطع أول مرة من غير ما تكتب، وحاول تعرف بيتكلم عن منو", "اسمعه مرة تانية، واكتب أفراد العائلة السمعتهم"], also: { title: "Countries and Nationalities", id: "Nd001QWDZfE", len: "4:03", source: "Test-English" } }), P(1), S("my family")] },
    { title: "أسئلة التعارف", goal: "تسأل زول عن اسمه وشغله وبلده وتفهم رده", ex: "What is your name? Where are you from?",
      tasks: [G("questions with am / is / are", "pQwWrlLplog", "13:19", 2, "اكتب 5 أسئلة تسألها لشخص بتعرفه", "what, where, who, name, age", "ارجع لنفس فيديو اليوم الأول، وركز على جزء السؤال"), l("cook"), r(1, true)] },
    { title: "الميلاد والزواج والوفاة", goal: "تحكي عن المناسبات المهمة في عائلتك زي الميلاد والزواج", ex: "I was born in 1995. My sister is married.",
      tasks: [V("Birth, marriage and death", "SKd2rEmj41I", "33:37", "English with Emma", "birth, marriage and death, for example: was born, get married, wedding, pass away", "اكتب 5 جمل عن مناسبات في عائلتك", { at: "&t=88s",
        steps: ["الفيديو طويل، شوف منه 3 أجزاء بس", "Birth من 1:28 لحد 6:27", "Marriage من 15:51 لحد 23:41", "Death من 29:39 لحد النهاية، ولو الزمن ما كفاك خليه ليوم المراجعة"] }), P(2), S("important family events")] },
    { title: "روتينك اليومي", goal: "تتكلم عن روتينك اليومي وتوصف الحاجات البتعملها بصورة منتظمة باستخدام الـPresent Simple", ex: "I work every day. She works on Sunday.",
      tasks: [G("Present Simple", "7nc03DZr1gY", "25:42", 5, "سجل صوتك دقيقة وعرف بنفسك وبيومك", "live, work, study, like, have"), l("daily"), r(2)] },
    { title: "شنو البيحصل هسه", goal: "توصف حاجة بتحصل في نفس اللحظة باستخدام الـPresent Continuous", ex: "He is working now. They are eating.",
      tasks: [G("Present Continuous", "QblvTGYxFsw", "15:01", 3, "اوصف شخص قدامك هسه في 6 جمل", "running, eating, sleeping, wearing"), l("pets"), r(2, true)] },
    { title: "مراجعة الأساس", review: true, goal: "تعرف نفسك وعائلتك ويومك بدون ما تقيف كتير", ex: "I am... I work... My family is...",
      tasks: review("Units 1, 2, 3 و5", "العائلة والتعارف والروتين", "am/is/are, the present simple and the present continuous", "جاوب على 10 أسئلة عن نفسك", "Act as my English speaking partner. My English level is A1. Ask me 10 simple questions about myself, my family and my daily routine. Ask one question at a time and wait for my answer. Correct my mistakes using simple explanations.") },

    { title: "جسم الإنسان", goal: "تسمي أجزاء الجسم وتوصف شكل شخص", ex: "He has big hands and brown eyes.",
      tasks: [V("Parts of the body", "wrjq8KsR2wk", "2:44", "Test-English", "parts of the body and sports", "اوصف جسم الإنسان بـ10 كلمات، واكتب جملتين عن رياضة بتحبها", { also: { title: "Sports", id: "5Qhn7wmYIiA", len: "6:15", source: "Virtually Fluent" } }), P(3), S("describing people")] },
    { title: "بتعمل في شنو", goal: "تسأل زول هو بيعمل في شنو هسه وتجاوب على نفس السؤال", ex: "What are you doing? I am reading.",
      tasks: [G("Present Continuous questions", "aHSNn__OMFM", "15:30", 4, "اوصف ملابسك اليوم", "head, hand, foot, eye, nose"), l("social"), r(3)] },
    { title: "الملابس", goal: "تتكلم عن الملابس وألوانها وتوصف لبسك", ex: "I am wearing a white shirt and black shoes.",
      tasks: [V("Clothes", "PCrJXVvR0fI", "3:40", "Test-English", "clothes, colours and the weather", "اكتب 6 قطع ملابس مع ألوانها، وقول بتلبسها في ياتو جو", { also: { title: "Weather", id: "V7-ChVK1gYM", len: "8:25", source: "BBC Learning English" } }), P(4), S("clothes and colours")] },
    { title: "عندي وما عندي", goal: "تقول شنو العندك وشنو الما عندك باستخدام have و have got", ex: "I have got a car. I haven't got a bike.",
      tasks: [G("I have / I've got", "duZWKaNlBp4", "14:12", 9, "سجل صوتك واوصف نفسك في دقيقة", "shirt, shoes, dress, hat, coat"), l("ex"), r(3, true)] },
    { title: "دايما ولا هسه", goal: "تفرق بين الحاجة البتعملها دايما والحاجة البتعملها هسه", ex: "I usually drink tea, but today I am drinking coffee.",
      tasks: [G("Present Continuous or Present Simple", "05nAEIwvZ1Y", "12:06", 8, "اوصف وجبتك المفضلة، بتاكلها متين وشنو البتاكله هسه", "kitchen, bedroom, bathroom, garden"), l("homes"), r(4)] },
    { title: "الأكل والشراب", goal: "تتكلم عن الأكل البتحبه والما بتحبه", ex: "I like fish, but I don't like eggs.",
      tasks: [V("Food and drink", "T5c-n80NDSQ", "5:36", "Habla Manana", "food and drink", "اكتب 8 أكلات ومشروبات مع وصف قصير"), P(5), S("food and drink")] },
    { title: "مراجعة الهيكل", review: true, goal: "توصف الناس والملابس والأكل، وتفرق بين زمنين المضارع بثقة أكبر", ex: "She is tall. She is wearing a blue dress.",
      tasks: review("Units 3, 4, 8 و9", "الجسم والملابس والأكل", "the present simple, the present continuous and have got", "اوصف 3 أشخاص بتعرفهم", "Act as my English teacher. My English level is A1. Ask me to describe three people I know, one at a time. Correct my description using simple explanations and give me a more natural version of each one.") },

    { title: "كنت وين", goal: "تتكلم عن الماضي وتقول كنت وين وكيف كان يومك باستخدام was و were", ex: "I was at work yesterday. They were tired.",
      tasks: [G("was / were", "3gEqv3yhHsg", "17:47", 10, "اوصف غرفتك زمان كانت كيف في 6 جمل", "was, were, yesterday, ago, last"), l("jobs"), r(4, true)] },
    { title: "في المطبخ", goal: "تسمي الحاجات الفي المطبخ وتقول مكانها", ex: "The plates are on the table.",
      tasks: [V("In the kitchen", "loDp3XNck-g", "3:00", "English with Eleanor", "kitchen utensils and appliances", "اوصف مطبخك في 6 جمل"), P(6), S("my home and my kitchen")] },
    { title: "عملت شنو أمس", goal: "تحكي عن حاجات عملتها وانتهت باستخدام الـPast Simple", ex: "I worked yesterday. I watched a film.",
      tasks: [G("Past Simple", "g8wO_hM_Cnw", "17:42", 11, "سجل صوتك واوصف بيتك وشنو العملته فيه أمس", "walked, cooked, watched, talked"), l("trans"), r(5)] },
    { title: "ما حصل وهل حصل", goal: "تنفي وتسأل عن حاجة حصلت في الماضي", ex: "I didn't go. Did you see him?",
      tasks: [G("Past Simple negative and questions", "jNrDQctv2ro", "17:25", 12, "اكتب 6 جمل عن أمس", "didn't, went, ate, saw, came"), l("tech"), r(5, true)] },
    { title: "المشاعر", goal: "تعبر عن مشاعرك وتقول السبب", ex: "I am happy because I finished my work.",
      tasks: [V("Feelings and emotions", "7uY2HrQ9qQ8", "5:25", "Easy English", "feelings, emotions and going to the cinema", "اكتب عن مشاعرك الأسبوع ده، وعن فيلم خلاك تحس بحاجة منها", { also: { title: "Cinema", id: "C7DzVTM4o6Q", len: "4:51", source: "Ellii" } }), P(7), S("my feelings this week")] },
    { title: "كنت بعمل في شنو", goal: "توصف حاجة كانت مستمرة في وقت محدد في الماضي", ex: "At 8 o'clock I was driving to work.",
      tasks: [G("Past Continuous", "dlwblH_b4Hs", "17:41", 13, "اوصف يوم من أيام دراستك", "happy, sad, tired, angry, excited"), l("edu"), r(6)] },
    { title: "مراجعة التوصيلات", review: true, goal: "تحكي قصة قصيرة حصلت ليك من البداية للنهاية", ex: "Last week I was... I went... I didn't...",
      tasks: review("Units 10, 11, 12 و13", "المطبخ والمشاعر والأفعال في الماضي", "was/were, the past simple and the past continuous", "اكتب قصة قصيرة عن حاجة حصلت ليك", "Act as my English teacher. My English level is A1. I will write a short story about something that happened to me. Ask me three simple questions to help me start, then wait for my story. Correct my mistakes using simple explanations and show me a more natural version.") },

    { title: "التواصل", goal: "تتكلم عن المكالمات والرسايل والإيميل", ex: "I send emails every day.",
      tasks: [V("Communications", "MU3I2OSYs8U", "26:33", "Daily English Studio", "phone calls and messages, for example: answer, call back, leave a message", "اكتب مكالمة قصيرة بينك وبين زميلك في 6 جمل", { steps: ["الفيديو طويل، شوف منه أول 12 دقيقة اليوم وكمل الباقي في يوم المراجعة", "وقف بعد كل جملة وكررها كأنك بتتكلم في التلفون"] }), P(8), S("phones, messages and email")] },
    { title: "كنت شغال لمن", goal: "تجمع حدثين في الماضي في جملة واحدة", ex: "I was working when you called.",
      tasks: [G("Past Continuous or Past Simple", "dlwblH_b4Hs", "17:41", 14, "سجل صوتك واحكي عن يوم مميز", "phone, message, email, call, app", "راجع فيديو الماضي المستمر، وركز على الأمثلة الفيها when و while"), l("net"), r(6, true)] },
    { title: "خططك الجاية", goal: "تتكلم عن خطة قررتها قبل كده باستخدام going to", ex: "I am going to travel next month.",
      tasks: [G("going to", "xgOWzmiprg8", "15:46", 26, "خطط لإجازتك الجاية في 5 جمل", "going to, plan, buy, tomorrow"), l("shop"), r(7)] },
    { title: "التسوق", goal: "تشتري حاجة وتسأل عن السعر بالإنجليزي", ex: "How much is this? Can I pay by card?",
      tasks: [V("Shops and shopping", "cl-OzpKbY3c", "2:12", "Test-English", "shops and shopping", "اكتب حوار في محل"), P(9), S("shopping and prices")] },
    { title: "قرار ووعد", goal: "تستخدم will لمن تقرر حاجة في نفس اللحظة أو توعد زول", ex: "I'll call you tonight. I won't be late.",
      tasks: [G("will", "xgOWzmiprg8", "15:46", 27, "قارن بين التسوق العادي والتسوق أونلاين", "will, won't, price, cheap, pay", "ارجع لفيديو المستقبل، وركز على جزء will والفرق بينها وبين going to"), l("money"), r(7, true)] },
    { title: "في المطعم", goal: "تطلب أكل في مطعم وتسأل عن الحساب", ex: "Can I have the menu, please?",
      tasks: [V("Eating out", "Knvt7tcyzOE", "2:47", "Test-English", "eating in a restaurant", "اكتب حوار في مطعم"), P(10), S("ordering food in a restaurant")] },
    { title: "مراجعة التشطيب", review: true, goal: "تتعامل مع موقف تسوق أو مطعم، وتتكلم عن خططك الجاية", ex: "I'm going to buy... I'll have the fish, please.",
      tasks: review("Units 14, 26 و27", "التواصل والتسوق والمطعم", "going to, will and the past continuous", "اعمل محادثة كاملة في محل أو مطعم", "Act as a waiter in a restaurant, then as a shop assistant. My English level is A1. Speak to me in short, simple sentences. Say one sentence at a time and wait for my answer. At the end, correct my mistakes using simple explanations.") },

    { title: "المستقبل وخططك", goal: "تتكلم عن مستقبلك وتعرض المساعدة على زول باستخدام will و shall", ex: "Shall I help you? I think I'll pass.",
      tasks: [G("will / shall", "xgOWzmiprg8", "15:46", 28, "سجل صوتك واتكلم عن خططك المستقبلية", "menu, order, bill, waiter, table", "شوف الجزء الما ثبت معاك من فيديو المستقبل، وبعده طبق على shall من الـPrompt"), l("free"), r(8)] },
    { title: "التسليم النهائي", goal: "تتكلم 3 دقائق عن نفسك وماضيك ومستقبلك", ex: "I am... Last year I... Next year I am going to...",
      tasks: [
        self("Writing", "جهز كلامك", 15, ["اكتب 4 جمل عن نفسك في المضارع", "اكتب 4 جمل عن ماضيك", "اكتب 4 جمل عن خططك الجاية"], "اقرا الـ12 جملة بصوت عالي وصحح البتحس بيها غلط"),
        self("Speaking", "تسجيل 3 دقائق", 15, ["اقفل الكراسة واتكلم من راسك", "سجل صوتك 3 دقائق عن نفسك وماضيك ومستقبلك", "لو وقفت ما تعيد التسجيل، كمل عادي"], "احتفظ بالتسجيل عندك"),
        self("Grammar", "صحح مشروعك", 15, ["انسخ الـ12 جملة في الـPrompt", "اقرا التصحيح وافهم سبب كل خطأ"], "اكتب النسخة النهائية في كراستك",
          "Act as my English teacher. My English level is A1. I will send you 12 sentences about myself, my past and my future plans. Correct every mistake using simple explanations, then give me a more natural version of the whole text. Finally, tell me the two grammar points I should study next.")
      ] }
  ];
}
