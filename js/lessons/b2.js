// خطة B2، 30 يوم: English for Career Advancement. كل يوم = المصدر + التعبيرات + تمرين الـAI + المراجعة
{
  const { X } = window.KIT("B2");
  const yt = id => "https://www.youtube.com/watch?v=" + id;
  const BC = "https://learnenglish.britishcouncil.org/free-resources/", MIT = "https://mitcommlab.mit.edu/meche/commkit/";

  /* الـPrompt: الثابت هنا، والموقف نفسه مختلف في كل يوم. {field} و{goal} بيتبدلوا من بيانات المهندس */
  const me = "I am a B2 English learner working towards C1. My engineering specialisation is: {field}. My professional goal is: {goal}.";
  const close = "Do not judge my pronunciation unless you can hear my audio.";
  const talk = ({ as, scene, aim, twist, judge, n = 6 }) => `Act as ${as}. ${me}

Situation: ${scene} Adapt the details to my specialisation.

My objective: ${aim}

During the conversation: use natural B2 to C1 English. Ask one question at a time and wait for my answer. Build every follow-up question on what I actually said. If my answer is vague, challenge it and ask for details. ${twist} Do not correct my English or give me model answers until we finish.

After ${n} exchanges, stop and evaluate: ${judge}. Give each one a score out of 10. Correct my important mistakes and explain them. Suggest five advanced, natural expressions I could have used. Then ask me to try my two weakest answers again, and only after that show me a C1 version of them. ${close}`;
  const write = ({ as, scene, aim, twist, judge }) => `Act as ${as}. ${me}

Situation: ${scene} Adapt the details to my specialisation.

My objective: ${aim}

Start by asking me two short questions, one at a time, so that the case fits my work. Then give me the facts of the case in a few lines and wait for my text. Do not write it for me and do not show me a model answer before I try. ${twist}

After I send my text, ask me about one part that is vague or unconvincing and wait for my answer. Then evaluate: ${judge}. Give each one a score out of 10. Correct my important mistakes and explain them. Suggest five advanced, natural expressions in B2 to C1 English. Finally, ask me to rewrite my weakest paragraph, and compare it with a C1 version. ${close}`;

  /* التعبيرات: الإنجليزي | المعنى | تعريف بسيط | مثال | طبقها عليك */
  const bank = {};
  const voc = (n, text) => bank[n] = text.trim().split("\n").map(l => l.split("|").map(x => x.trim()));
  voc(1, `Have a proven track record in | لديه سجل إنجازات مثبت في | to have been successful at something many times | She has a proven track record in delivering complex projects. | I have a track record in ...
    Specialise in | يتخصص في | to focus your work on one particular area | He specialises in designing control systems. | I specialise in ...
    Take ownership | يتحمل المسؤولية | to accept full responsibility for a task and its results | I took ownership of the testing phase. | I once took ownership of ...
    Contribute to | يساهم في | to help something succeed | My redesign contributed to a 10% cut in costs. | In my last project, I contributed to ...
    Broaden my expertise | يوسع خبرته | to learn skills in more areas | I joined the team to broaden my expertise. | I want to broaden my expertise in ...`);
  voc(2, `Bridge the gap between | يسد الفجوة بين | to connect two groups or ideas that are far apart | I bridge the gap between designers and site teams. | In my work, I bridge the gap between ...
    Streamline a process | يبسط إجراءات العمل | to make a process faster and simpler | We streamlined the approval process. | A process I would like to streamline is ...
    Add value to | يضيف قيمة إلى | to make something more useful or successful | Good documentation adds value to any project. | I can add value to a team by ...
    In a nutshell | باختصار شديد | in very few words | In a nutshell, we make buildings use less energy. | In a nutshell, my job is ...
    Explore opportunities | يستكشف الفرص | to look for possible jobs or partnerships | I would love to explore opportunities to work together. | I am exploring opportunities in ...`);
  voc(3, `Walk someone through | يشرح لشخص خطوة بخطوة | to explain something step by step | Let me walk you through the drawings. | I can walk you through ...
    Get back to someone on | يرد على شخص لاحقا بشأن | to reply later with an answer | I'll get back to you on the final cost. | I need to get back to my colleague on ...
    Look into | يبحث في أمر ما | to examine a problem or question | We are looking into the cause of the noise. | This week I should look into ...
    Touch on | يتطرق إلى | to mention a subject briefly | I'd like to touch on safety before we finish. | In my next meeting, I will touch on ...
    As far as I'm concerned | من وجهة نظري | used to give your personal opinion | As far as I'm concerned, the design is ready. | As far as I'm concerned, the best way to learn is ...`);
  voc(4, `Clarify expectations | يوضح التوقعات | to make clear what each person should do | We clarified expectations on the first day. | I should clarify expectations with ...
    Be on the same page | يكون على توافق في الفهم | to share the same understanding | Let's make sure we are on the same page. | My team is not always on the same page about ...
    Read between the lines | يفهم المعنى الضمني | to understand what is meant but not said | You have to read between the lines in her emails. | I had to read between the lines when ...
    Avoid a misunderstanding | يتجنب سوء الفهم | to prevent people from understanding something wrongly | I wrote a summary to avoid a misunderstanding. | To avoid a misunderstanding, I usually ...
    Adapt to | يتكيف مع | to change your behaviour to fit a new situation | He adapted quickly to the new team. | The hardest thing I had to adapt to was ...`);
  voc(5, `Carry out a test | يجري اختبارا | to do a planned test | The pressure test was carried out twice. | In my field, tests are carried out to ...
    Conduct a feasibility study | يجري دراسة جدوى | to study whether a plan is possible and worth doing | A feasibility study was conducted before the design stage. | A feasibility study should be conducted before ...
    Meet the specifications | يستوفي المواصفات | to match the technical requirements | All parts must meet the specifications. | We check that ... meets the specifications by ...
    Be subject to approval | يكون خاضعا للموافقة | to need permission before it is final | The budget is subject to approval. | In my company, ... is subject to approval.
    Be put into operation | يدخل حيز التشغيل | to start being used | The new line was put into operation in March. | The last system I saw put into operation was ...`);
  voc(8, `Set the agenda | يضع جدول الأعمال | to decide what a meeting will cover | I set the agenda two days before the meeting. | If I set the agenda for our next meeting, I would start with ...
    Get buy-in from | يكسب تأييد | to get people to support an idea | We need to get buy-in from the operations team. | To get buy-in from my manager, I would ...
    Key stakeholders | أصحاب المصلحة الرئيسيون | the most important people affected by a project | We invited the key stakeholders to the review. | The key stakeholders in my project are ...
    Align with objectives | يتوافق مع الأهداف | to support the same goals | This change aligns with our objectives. | My daily work aligns with the objective of ...
    Follow up on | يتابع أمرا ما | to check what happened after a discussion | I'll follow up on the action points tomorrow. | I need to follow up on ...`);
  voc(9, `Raise a concern | يطرح تخوفا | to say that something worries you | She raised a concern about the schedule. | I would raise a concern if ...
    Find common ground | يجد أرضية مشتركة | to find something both sides agree on | We found common ground on quality. | My colleague and I found common ground on ...
    Reach a compromise | يتوصل إلى حل وسط | to agree after both sides give up something | They reached a compromise on the budget. | We reached a compromise when ...
    I see your point, but | أتفهم وجهة نظرك ولكن | a polite way to disagree | I see your point, but the data shows something else. | I see your point, but in my experience ...
    Back up a claim | يدعم ادعاء بالأدلة | to give evidence for what you say | You need numbers to back up that claim. | I can back up my claim about ... with ...`);
  voc(10, `Evaluate trade-offs | يقيم المفاضلات | to compare what you gain with what you lose | We evaluated the trade-offs between cost and weight. | A trade-off I often evaluate is ...
    Outweigh the drawbacks | يفوق العيوب | to be more important than the disadvantages | The benefits clearly outweigh the drawbacks. | The benefits of ... outweigh the drawbacks because ...
    Cost-effective | مجد من حيث التكلفة | giving good results for the money spent | Repairing it is more cost-effective than replacing it. | The most cost-effective solution I have used is ...
    Justify a decision | يبرر قرارا | to give good reasons for a choice | You will have to justify the decision to the client. | I had to justify my decision to ...
    Whereas | في حين أن | used to compare two different facts | Steel is strong, whereas aluminium is light. | Option A is ..., whereas option B is ...`);
  voc(11, `To put it simply | بعبارة أبسط | used before an easy explanation | To put it simply, the pump moves water uphill. | To put it simply, my project ...
    Give an overview of | يقدم نظرة عامة على | to describe the main points | I'll give an overview of the system first. | Let me give you an overview of ...
    Draw your attention to | يلفت انتباهك إلى | to ask someone to look at something important | I'd like to draw your attention to this result. | I would draw the client's attention to ...
    Highlight the main findings | يبرز أهم النتائج | to show the most important results | The last slide highlights the main findings. | The main finding I would highlight is ...
    Tailor to the audience | يكيف المحتوى مع الجمهور | to change content to suit the listeners | We tailored the talk to a non-technical audience. | For a non-technical audience, I would remove ...`);
  voc(12, `Meet a tight deadline | يلتزم بموعد تسليم ضيق | to finish on time when there is little time | We worked in two teams to meet a tight deadline. | To meet a tight deadline, I usually ...
    Manage expectations | يدير التوقعات | to make sure people expect something realistic | Regular updates help us manage expectations. | I manage my client's expectations by ...
    Allocate resources | يوزع الموارد | to decide how to use people, time and money | We allocated more resources to testing. | If I had more resources, I would allocate them to ...
    Make a concession | يقدم تنازلا | to give the other side something they want | We made a concession on the delivery date. | One concession I could make is ...
    A win-win solution | حل يرضي الطرفين | an answer that is good for both sides | Delivering in stages was a win-win solution. | A win-win solution for my client would be ...`);
  voc(15, `Break down a concept | يقسم المفهوم إلى أجزاء بسيطة | to explain a difficult idea in small parts | He breaks down each concept with a simple model. | A concept I can break down is ...
    The underlying principle | المبدأ الأساسي | the basic idea behind how something works | The underlying principle is easy to understand. | The underlying principle of ... is ...
    Be analogous to | يماثل | to be similar to something in a useful way | A battery is analogous to a water tank. | In my field, ... is analogous to ...
    Serve as | يعمل بمثابة | to be used for a purpose | This layer serves as protection. | In my design, ... serves as ...
    Account for | يأخذ في الحسبان | to consider something when planning | The design accounts for changes in temperature. | My calculations must account for ...`);
  voc(16, `Come up with | يبتكر | to think of an idea or answer | She came up with a cheaper method. | I once came up with ...
    Think outside the box | يفكر بطريقة غير مألوفة | to think in a new, creative way | The budget forced us to think outside the box. | I had to think outside the box when ...
    Propose an alternative | يقترح بديلا | to suggest another option | If you reject the plan, please propose an alternative. | Instead of ..., I would propose ...
    Build a prototype | يبني نموذجا أوليا | to make a first version for testing | We built a prototype in one week. | I would build a prototype to test ...
    Secure funding | يؤمن التمويل | to succeed in getting money for a project | They secured funding for the second phase. | To secure funding, I would show ...`);
  voc(17, `Identify the root cause | يحدد السبب الجذري | to find the real reason for a problem | It took two days to identify the root cause. | I identified the root cause of ... by ...
    Rule out | يستبعد | to decide that something is not the cause | We can rule out human error. | The first cause I would rule out is ...
    Be bound to | لا بد أن | to be almost certain to happen | Old cables are bound to fail. | Without maintenance, ... is bound to ...
    It is highly likely that | من المرجح جدا أن | used when you are almost sure | It is highly likely that the sensor is faulty. | It is highly likely that my project will ...
    Jump to conclusions | يتسرع في الاستنتاج | to decide before you know the facts | Let's not jump to conclusions before the test. | People often jump to conclusions about ...`);
  voc(18, `Show a steady increase | يظهر ارتفاعا مطردا | to go up slowly and regularly | Output showed a steady increase from May. | In my work, ... has shown a steady increase.
    Fall short of the target | يقل عن المستوى المستهدف | to be less than what was planned | Production fell short of the target by 5%. | We fell short of the target because ...
    Be attributed to | يعزى إلى | to be caused by | The delay can be attributed to late deliveries. | This result can be attributed to ...
    A significant discrepancy | تباين ملحوظ | an important difference between two numbers | There is a significant discrepancy between the two readings. | I noticed a discrepancy between ... and ...
    Outperform | يتفوق أداؤه على | to do better than something else | The new filter outperformed the old one. | ... outperforms ... in terms of ...`);
  voc(19, `Address an issue | يعالج مشكلة | to start dealing with a problem | We addressed the issue before it grew. | An issue we should address soon is ...
    Assess the implications | يقيم الآثار المترتبة | to think about possible effects | We must assess the implications of this change. | Before changing ..., I would assess the implications for ...
    A contributing factor | عامل مساهم | one of several causes | Poor training was a contributing factor. | A contributing factor to most delays is ...
    Within the constraints of | ضمن قيود | inside the limits of something | We found a solution within the constraints of the budget. | Within the constraints of my time, I can ...
    Prioritise tasks | يرتب المهام حسب الأولوية | to decide what must be done first | We prioritised tasks by risk. | When everything is urgent, I prioritise tasks by ...`);
  voc(22, `With all due respect | مع كامل الاحترام | used before disagreeing politely | With all due respect, this plan carries a serious risk. | With all due respect, I think ...
    Voice a reservation | يبدي تحفظا | to say you are not completely sure about a plan | He voiced a reservation about the supplier. | I would voice a reservation about ...
    From a technical standpoint | من الناحية الفنية | looking only at the technical side | From a technical standpoint, both options work. | From a technical standpoint, my main concern is ...
    Weigh the risks | يوازن بين المخاطر | to think carefully about possible dangers | We weighed the risks before signing. | Before I accept ..., I weigh the risks of ...
    Reconsider an approach | يعيد النظر في نهج | to think again about a way of working | The results made us reconsider our approach. | We should reconsider our approach to ...`);
  voc(23, `Apologise for the inconvenience | يعتذر عن الإزعاج | to say sorry for causing trouble | We apologise for the inconvenience this has caused. | I would apologise for the inconvenience if ...
    Take corrective action | يتخذ إجراء تصحيحيا | to do something to fix a mistake | We took corrective action the same day. | The corrective action I would take is ...
    Offer compensation | يقدم تعويضا | to give something back for a loss | The company offered compensation for the delay. | Fair compensation for a late delivery is ...
    Restore confidence | يستعيد الثقة | to make people trust you again | Weekly reports helped restore confidence. | To restore a client's confidence, I would ...
    Rest assured that | كن مطمئنا إلى أن | used to promise something calmly | Rest assured that the work will be finished on Monday. | Rest assured that we ...`);
  voc(24, `Point out that | يشير إلى أن | to mention an important fact | She pointed out that the drawings were old. | In our last meeting, I pointed out that ...
    Object to | يعترض على | to say you are against something | The client objected to changing the material. | I would object to ...
    Insist on | يصر على | to demand something firmly | The inspector insisted on seeing the results. | I always insist on ...
    Urge someone to | يحث شخصا على | to strongly advise someone to act | He urged the team to report small faults. | I would urge new engineers to ...
    Reach a consensus | يتوصل إلى إجماع | to come to an agreement as a group | The team reached a consensus after an hour. | We reached a consensus on ...`);
  voc(25, `Come to light | ينكشف | to become known | The fault came to light during the inspection. | A problem came to light when ...
    Be under investigation | يكون قيد التحقيق | to be officially examined | The cause is still under investigation. | While it is under investigation, we should ...
    Take preventive measures | يتخذ تدابير وقائية | to act so that a problem does not happen again | We have taken preventive measures. | A preventive measure I would take is ...
    Minimise disruption | يقلل التعطيل إلى أدنى حد | to keep problems to normal work as small as possible | We worked at night to minimise disruption. | To minimise disruption, I would ...
    Resume operations | يستأنف العمل | to start working again after stopping | We expect to resume operations tomorrow. | We can only resume operations after ...`);
  voc(26, `Give constructive feedback | يقدم ملاحظات بناءة | to comment in a way that helps someone improve | Good leaders give constructive feedback early. | The best constructive feedback I received was ...
    Room for improvement | مجال للتحسين | a chance to become better | The report is good, but there is room for improvement. | There is room for improvement in my ...
    Have an impact on | يؤثر في | to change or affect something | Late files have an impact on the whole team. | When I am late, it has an impact on ...
    Hold someone accountable | يحمل شخصا المسؤولية | to expect someone to answer for their actions | We hold each other accountable for quality. | I hold myself accountable for ...
    Resolve a conflict | يحل خلافا | to end a disagreement | She resolved the conflict in one meeting. | I resolved a conflict by ...`);

  /* القوالب */
  const DAYS = [];
  // يوم عادي. r: المصدر، look: التحليل اللغوي، a: تمرين الـAI، check: مراجعة اليوم
  const study = (title, goal, ex, r, look, a, check) => { const n = DAYS.length + 1; DAYS.push({ title, goal, ex, tasks: [
    { min: 15, ...r },
    { skill: "Vocabulary", title: "تعبيرات اليوم", min: 10, steps: ["افتح كل تعبير واقرا معناه ومثاله بصوت عالي", "كمل جملة Your turn بحاجة حقيقية من شغلك", look], vocab: bank[n], task: "اختار تعبيرين من الخمسة، وقرر حتستخدمهم وين في تمرين اليوم" },
    { min: 15, main: true, ...a },
    X("Review", "راجع نفسك", 5, ["قول التعبيرات الخمسة من راسك بدون ما تفتحها", "اكتب أهم خطأين من تصحيح الـAI، والنسخة الصحيحة جنبهم"], check) ] }); };
  const sim = (title, goal, ex, tasks, review) => DAYS.push({ title, goal, ex, tasks, review });
  const VOICE = "انسخ الـPrompt التحت، وافتح المحادثة الصوتية في ChatGPT أو أي أداة ذكاء اصطناعي متاحة عندك";
  const FREE = "حاول تتكلم بدون ما تكتب إجابتك مسبقا";
  const AGAIN = "بعد ما تخلص، راجع أخطاءك وعيد أضعف جزء بالتعبيرات الجديدة";
  const say = [VOICE, FREE, AGAIN], pen = ["انسخ الـPrompt التحت، وجاوب على السؤالين الأوائل", "اكتب النص براك من غير ترجمة ولا مساعدة", "أرسله، وبعد التصحيح عيد كتابة أضعف فقرة"];
  // مراجعة الأسبوع: تعبيرات الأسبوع كلها، ومعاها 10 من الأسابيع الفاتت
  const week = (from, to) => { let l = []; for (let d = from; d <= to; d++) l = l.concat(bank[d] || []); return l; };
  const old = to => week(1, to).filter((x, i) => i % Math.ceil(week(1, to).length / 10) === 0);
  const recall = (from, to) => ({ skill: "Vocabulary", title: "تعبيرات الأسبوع", min: 15, test: true, vocab: week(from, to), steps: ["اقرا التعبير وقول معناه قبل ما تفتحه", "علم على التعبيرات النسيتها، واكتب لكل واحد جملة جديدة", "انسخ الـPrompt واختبر نفسك"], task: "اختار 5 تعبيرات تستخدمها في شغلك الأسبوع الجاي",
    prompt: `Act as my professional vocabulary examiner. ${me}

Test me on these expressions from this week: ${week(from, to).map(v => v[0]).join("; ")}.${from > 1 ? `\n\nAlso test me on these from earlier weeks: ${old(from - 1).map(v => v[0]).join("; ")}.` : ""}

Choose 12 of them. For each one, describe a short situation from my engineering field and wait for me to answer with a full sentence that uses the right expression. Do not tell me which expression you expect. If I choose the wrong one, give me a hint and let me try again. At the end, list the expressions I should revise and write one new situation for each.` });

  /* الأسبوع 1 */
  study("عرف نفسك في 90 ثانية", "تعرف نفسك في الإنترفيو بخبرتك وإنجازك وطموحك", "I specialise in quality control, and I have a proven track record in reducing errors.",
    { skill: "Listening", title: "Tell Me About Yourself", source: "Harvard Business Review", len: "6:43", url: yt("YEt2DVQnzLM"), steps: ["شوف الفيديو مرة كاملة وركز على ترتيب الإجابة", "اكتب من الفيديو نصيحتين بتنطبق عليك، وما محتاج تشوفه تاني", "اكتب نقاط إجابتك: خبرتك، إنجاز واحد، وطموحك"], task: "اكتب إنجاز واحد من شغلك فيه رقم أو نتيجة واضحة" },
    "اختار جملتين من الفيديو، ولاحظ المتحدثة بتربط الماضي بالحاضر كيف",
    { skill: "Speaking", title: "إنترفيو قصير", steps: ["سجل تعريفك في 90 ثانية، واحفظ التسجيل لليوم 30 عشان تقارن", ...say], task: "تخيل إنك داخل إنترفيو في شركة عالمية، وأول سؤال كان Tell me about yourself. المطلوب منك تتكلم عن خبرتك وإنجازاتك وطموحك، من غير ما تحكي قصة حياتك كلها",
      prompt: talk({ as: "a hiring manager at an international engineering company", scene: "This is the first ten minutes of a job interview. You have my CV in front of you, and your first question is: Tell me about yourself.", aim: "give a clear 90-second introduction that covers my experience, one real achievement and my career ambitions, then defend it.", twist: "After my introduction, tell me that another candidate has more experience and ask why you should still choose me.", judge: "structure of the introduction, evidence for my achievements, professional vocabulary, grammar accuracy and confidence of my wording" }) },
    "اكتب أول جملة وآخر جملة في تعريفك بعد التعديل");
  study("عرف بنفسك في دقيقة", "تقدم نفسك في مؤتمر أو مناسبة مهنية في أقل من دقيقة", "In a nutshell, I help factories streamline their processes.",
    { skill: "Reading", title: "Elevator Pitch", source: "MIT Mechanical Engineering Communication Lab", url: MIT + "elevator-pitch/", steps: ["اقرا المقال من Criteria for Success لحد Skills", "اكتب 3 حاجات بتخلي الـPitch ينجح", "لاحظ إن المقال بيتكلم عن نسخة قصيرة جدا، حوالي 20 ثانية"], task: "اكتب منو ممكن تقابله في مؤتمر، وشنو البيهمه في كلامك" },
    "اختار جملة من المقال فيها مصطلح صعب، وعيد كتابتها بكلمات بسيطة",
    { skill: "Writing", title: "اكتب الـPitch واتكلم بيه", steps: ["اكتب تعريفك في 5 جمل أو 6", "اقراه بصوتك بمؤقت التلفون، ولازم يكون أقل من 60 ثانية", ...say.slice(0, 2)], task: "انت واقف في استراحة مؤتمر دولي، وجنبك مدير شركة بتتمنى تشتغل فيها. عندك دقيقة واحدة قبل ما يرجع القاعة، فخليه يطلب منك تواصلوا بعدين",
      prompt: talk({ as: "a busy director whom I meet by chance during the coffee break of an international conference", scene: "You have one minute before the next session starts, and you have already heard many introductions today.", aim: "introduce myself in under 60 seconds, make you curious and end with a natural reason to stay in contact.", twist: "Interrupt me once with a question from someone who does not know my field, so that I have to simplify an idea.", judge: "clarity, brevity, simple wording of technical ideas, how memorable I was and how natural my closing was", n: 5 }) },
    "قول الـPitch مرة أخيرة في 20 ثانية بس");
  study("انطق بصورة طبيعية", "تربط الكلمات ببعض وتركز على الكلمات المهمة في الجملة", "I'll get back to you on that as soon as I've looked into it.",
    { skill: "Pronunciation", title: "English Pronunciation Analysis", source: "Rachel's English", len: "28:54", url: yt("R-rP8mItme4"), steps: ["الفيديو طويل، شوف منه أول 10 دقائق بس", "اختار مقطع من 20 لـ30 ثانية، وعلم على الكلمات البتتقال بقوة والكلمات البتتاكل", "كرر المقطع مع المتحدثة 5 مرات بنفس السرعة والنغمة"], task: "سجل آخر محاولة ليك، وقارنها مع الفيديو" },
    "قول كل تعبير في نفس واحد، واربط آخر الكلمة بأول الكلمة البعدها",
    { skill: "Speaking", title: "اتكلم بجمل متصلة", steps: say, task: "زميلك الأجنبي اتصل بيك فجأة وعايز تحديث سريع عن الشغل. المطلوب منك تتكلم بجمل طبيعية ومتصلة، زي أي مكالمة عادية بين زملاء",
      prompt: talk({ as: "a friendly colleague from our London office who calls me without warning", scene: "You need a quick spoken update on my work because you are about to walk into a meeting. The tone is relaxed and fast.", aim: "answer in natural spoken English with contractions and phrasal verbs, not in textbook sentences.", twist: "Say that you missed one important detail and ask me to say it again in a different way.", judge: "natural spoken phrasing, use of contractions and phrasal verbs, fluency of my sentences and grammar accuracy. If you can hear my audio, also comment on sentence stress and linking" }) },
    "اكتب أصعب جملة عليك، وقولها 5 مرات");
  study("الشغل مع فريق دولي", "تحل سوء فهم بين زملاء من خلفيات مختلفة بصورة مهنية", "Let me clarify expectations so that we are all on the same page.",
    { skill: "Listening", title: "Leading an International Team", source: "Erin Meyer, Scottish Enterprise", len: "7:01", url: yt("Q3X7legs3gM"), steps: ["اسمع مرة كاملة وحدد الفكرة الأساسية", "اكتب من الفيديو مثالين عن اختلاف أسلوب التواصل", "فكر في موقف حصل ليك فيه سوء فهم مع زميل"], task: "اكتب جملتين: انت مباشر ولا غير مباشر في كلامك، وده بيأثر على شغلك كيف" },
    "اختار جملة مباشرة شديد من عندك، وعيد كتابتها بصورة ألطف",
    { skill: "Business English", title: "سوء فهم في الفريق", steps: say, task: "زميل في فريقكم كتب ليك تعليق مباشر شديد على شغلك، وزميلة تانية افتكرت إنك زعلان لأنك سكت في الاجتماع. المطلوب منك توضح قصدك، وتقترح طريقة تواصل تناسب الكل",
      prompt: talk({ as: "two members of a multicultural engineering team. One is very direct and one is indirect and careful. Write the speaker's name before each message", scene: "The direct colleague criticised my work openly in a group message. The indirect colleague thinks that my silence in the last meeting meant I was angry. The project is suffering from it.", aim: "clear up the misunderstanding, adapt my style to each person and suggest one communication rule for the team.", twist: "Halfway through, let one of them misunderstand something I wrote.", judge: "diplomacy, adapting my style to each person, clarity, professional vocabulary and grammar accuracy", n: 7 }) },
    "اكتب جملة واحدة تقدر تبدأ بيها أي توضيح");
  study("المبني للمجهول المتقدم", "تشرح مشروع من التصميم لحد التقييم بأسلوب تقني رسمي", "The system is believed to have been tested before it was put into operation.",
    { skill: "Grammar", title: "Advanced Passives Review", source: "British Council, C1", url: BC + "grammar/c1/advanced-passives-review", steps: ["اقرا الشرح، وركز على It is believed that وعلى is believed to", "اكتب مثال من شغلك على كل تركيب", "حل أول تمرين في نفس الصفحة"], task: "حول 3 جمل عن مشروعك من المعلوم للمجهول" },
    "حدد في الأمثلة منو العمل الفعل، ولو مجهول اسأل نفسك ليه ما اتذكر",
    { skill: "Writing", title: "تقرير عن مشروع", steps: pen, task: "شركتك طلبت منك فقرة رسمية عن مشروع خلص، بتوضح اتصمم كيف، واتنفذ كيف، واتختبر كيف، وشنو كانت النتيجة. التركيز على الشغل نفسه، ما على الأشخاص",
      prompt: write({ as: "the technical editor of an engineering company's annual report", scene: "The report needs a formal paragraph of about 150 words on a finished project: how it was designed, implemented, tested and evaluated.", aim: "write the paragraph with a range of passive structures, including a modal passive and an impersonal passive such as 'is believed to' or 'is expected to'.", twist: "Tell me in the case that one test result is still uncertain, so that I need careful, impersonal language.", judge: "accuracy of passive forms, variety of structures, formal tone, logical order and vocabulary range" }) },
    "اكتب جملة واحدة بـIt is expected that عن مشروعك");
  sim("إنترفيو دولي", "تدخل إنترفيو كامل وتجاوب على أسئلة ما متوقعة", "One project I am proud of is... My role was... As a result...", [
    X("Writing", "جهز 3 قصص", 10, ["قصة عن مشروع ناجح", "قصة عن مشكلة حليتها", "قصة عن موقف صعب مع زميل أو مدير"], "اكتب كل قصة في 3 نقاط: الموقف، العملته، والنتيجة"),
    { ...X("Speaking", "الإنترفيو", 25, say, "الشركة دي بتشتغل في كذا دولة، والمسؤول قدامك داير يعرف خبرتك وشخصيتك وطريقة تفكيرك. جاوب زي ما بتجاوب في إنترفيو حقيقي، ولو السؤال ما واضح اطلب توضيح", talk({ as: "a senior recruiter at an international company that is hiring for a position in my field", scene: "This is a full 20-minute interview. Cover my professional background, a previous project, how I explain technical work, an achievement, a strength and a real weakness, one behavioural question and one problem-solving question.", aim: "answer with specific examples from my own experience and show that I fit the role and my professional goal.", twist: "Challenge one of my examples, and ask one question I could not have prepared for.", judge: "relevance of my answers, use of concrete examples, professional communication, vocabulary range and grammar accuracy", n: 8 })), main: true },
    X("Review", "عيد أضعف إجابتين", 10, ["ارجع لتصحيح الـAI وحدد أضعف إجابتين", "قولهم تاني بصوتك من غير ما تقرا", "سجل النسخة الأحسن"], "اكتب سؤال واحد لسه مخوفك، وجهز ليه إجابة")]);
  sim("مراجعة الأسبوع الأول", "تقدم نفسك وتجاوب في الإنترفيو بأخطاء أقل", "I took ownership of the project, and it contributed to better results.", [
    recall(1, 5),
    X("Grammar", "صحح أخطاءك", 10, ["اجمع كل الأخطاء الكتبتها الأيام الفاتت", "حدد خطأ واحد اتكرر أكتر من مرة", "اكتب 3 جمل صحيحة عليه"], "كمل أي مصدر ما كملته، زي فيديو Rachel's English"),
    { ...X("Speaking", "اختبار الأسبوع", 20, ["قول تعريفك في 90 ثانية تاني من غير ورقة", "انسخ الـPrompt وكمل الاختبار", "اكتب 3 أولويات تحسنها الأسبوع الجاي"], "اختار أهم أولوية، واكتب حتشتغل عليها كيف", `Act as an English assessor for engineers. ${me}

Give me a short assessment of my first week, one part at a time, and wait for my answer each time:
1. Ask me to introduce myself professionally, then ask one follow-up question.
2. Give me three active sentences about a project in my field and ask me to rewrite them with advanced passives.
3. Describe a misunderstanding between two international colleagues and ask me what I would say to each of them.

Push me when an answer is too general. Do not show me model answers before I try. At the end, score my speaking structure, grammar and professional vocabulary out of 10, correct my important mistakes, and name exactly three improvement priorities with one short exercise for each. ${close}`), main: true }], true);

  /* الأسبوع 2 */
  study("قود الاجتماع", "تجهز أجندة وتدير اجتماع متابعة من البداية للنهاية", "Let's set the agenda and follow up on last week's actions.",
    { skill: "Listening", title: "The Real Meeting Happens Before the Meeting", source: "Harvard Business Review", len: "2:47", url: yt("vOM3m26pNXM"), steps: ["شوف الفيديو مرتين، لأنه قصير", "لخص الفكرة الأساسية في جملتين", "اكتب أسماء الناس المفروض تتكلم معاهم قبل اجتماعك الجاي، وليه"], task: "اكتب أجندة لاجتماع مشروع فيها 4 نقاط، وقدام كل نقطة زمنها" },
    "اكتب 3 جمل بتستخدمها عشان تفتح الاجتماع وتنقل من نقطة لنقطة وتقفله",
    { skill: "Leadership", title: "اجتماع متابعة", steps: say, task: "انت الليلة البتدير اجتماع المتابعة، والفريق فيه زول بيتكلم كتير وزول ساكت. المطلوب منك تمشي بالأجندة، وتدي كل زول فرصة، وتطلع بخطوات واضحة",
      prompt: talk({ as: "three people in a project progress meeting: a talkative team member, a quiet specialist and a sceptical finance officer. Write the speaker's name before each message", scene: "I am chairing the meeting. The project is on schedule, but one decision has been postponed twice.", aim: "open the meeting, follow my agenda, involve the quiet specialist, control the talkative person and close with clear actions, names and dates.", twist: "Let the finance officer raise a point that is not on the agenda.", judge: "control of the meeting, turn-taking language, summarising decisions, professional vocabulary and grammar accuracy", n: 8 }) },
    "اكتب جملة واحدة بتوقف بيها زول بأدب");
  study("اختلف بأدب", "تعترض على اقتراح زميلك بدليل وتقترح حل وسط", "I see your point, but the figures suggest a different approach.",
    { skill: "Listening", title: "How to Disagree Productively", source: "TED, Julia Dhar", len: "14:56", url: yt("phgjouv0BUA"), steps: ["شوف أول 10 دقائق بس، وشغل الـCaptions بالإنجليزي. الباقي اختياري", "اكتب فكرتين بيخلوا النقاش مفيد بدل ما يبقى مشكلة", "علم على فكرة ممكن تجربها في شغلك"], task: "اكتب نقاش حصل ليك قريب، وشنو كان ممكن يتقال بصورة أحسن" },
    "لاحظ الفرق بين انتقاد الفكرة وانتقاد الشخص، واكتب مثال على كل واحد",
    { skill: "Critical Thinking", title: "ناقش اقتراح زميلك", steps: say, task: "زميلك مقتنع بفكرة انت شايف فيها مشكلة، وهو تعب فيها شديد. المطلوب منك توضح تخوفك بدليل، وتقترح حل وسط من غير ما تحرجه",
      prompt: talk({ as: "a colleague who has worked for three weeks on a proposal and is proud of it", scene: "You are presenting a proposal that would change how our team works. It has one real advantage and one serious weakness that you have not noticed.", aim: "disagree with the idea without attacking you, support my position with evidence and lead us to a compromise.", twist: "Become a little defensive at first, and ask for proof. Only accept a compromise if I recognise what is good in your proposal.", judge: "diplomatic language, quality of my evidence, critical thinking, quality of the compromise and grammar accuracy" }) },
    "اكتب جملتين تبدأ بيهم أي اعتراض من غير ما تقول You are wrong");
  study("قارن بين حلين", "تقارن بين حلين هندسيين وتدافع عن توصيتك", "Option A is cheaper, whereas option B is easier to maintain.",
    { skill: "Reading", title: "Concepts of Design", source: "MIT OpenCourseWare", len: "PDF", url: "https://ocw.mit.edu/courses/2-017j-design-of-electromechanical-robotic-systems-fall-2009/resources/mit2_017jf09_design/", steps: ["افتح ملف الـPDF من الصفحة", "ركز على الجزء بتاع trade-offs والجزء بتاع decision matrix بس، والباقي ما مطلوب", "اكتب 5 مصطلحات جديدة ومعناها من السياق"], task: "ارسم جدول بسيط لحلين من مجالك، وقارنهم في التكلفة والكفاءة وإمكانية التنفيذ والعيوب" },
    "اكتب 3 مقارنات بـwhereas وon the other hand وdespite",
    { skill: "Speaking", title: "دافع عن اختيارك", steps: say, task: "الإدارة خيرتك بين حلين، وعايزة توصية واحدة بس. المطلوب منك تقارن بينهم في التكلفة والكفاءة وإمكانية التنفيذ والعيوب، وتبرر اختيارك",
      prompt: talk({ as: "the head of a technical committee that must choose between two solutions", scene: "Describe two realistic engineering solutions to one problem in my field, with short data on cost, efficiency, feasibility and limitations. Neither one should be perfect.", aim: "compare both with advanced contrasting expressions, recommend one and justify it.", twist: "After my recommendation, change the weight of one criterion, for example the budget is cut, and ask whether my choice still stands.", judge: "logic of the comparison, range of contrasting expressions, justification, technical vocabulary and grammar accuracy" }) },
    "قول توصيتك النهائية في جملتين");
  study("اشرح لزول ما مهندس", "تقدم مشروع تقني لعميل ما عنده خلفية هندسية", "To put it simply, this system saves you money every month.",
    { skill: "Reading", title: "Technical Presentation", source: "MIT Mechanical Engineering Communication Lab", url: MIT + "technical-presentation/", steps: ["المقال طويل، اقرا منه Identify Your Message وAnalyze Your Audience بس", "بعدهم اقرا Each Slide Should Convey a Single Point", "اكتب رسالة العرض بتاعك في جملة واحدة"], task: "رتب عرض 3 دقائق: المشكلة، الحل، والفايدة للعميل" },
    "اختار 3 مصطلحات من مجالك، واشرح كل واحد لزول عمره 12 سنة",
    { skill: "Presentation", title: "عرض 3 دقائق", steps: say, task: "العميل قدامك تاجر ناجح لكنه ما مهندس، وحيقرر بعد العرض يدفع ولا لا. اشرح مشروعك في 3 دقائق من غير تعقيد، وخليه يفهم الفايدة ليه هو",
      prompt: talk({ as: "a successful business owner with no technical background who may pay for my project", scene: "I will present a technical project to you for about three minutes. Let me finish the presentation first, then start asking.", aim: "explain what the project does, why it matters to you and what you will get, without technical jargon.", twist: "Pretend to misunderstand one technical idea, and ask me to explain it with a comparison from daily life.", judge: "clarity for a non-technical listener, structure, signposting language, vocabulary range and grammar accuracy", n: 5 }) },
    "اكتب المقارنة الاستخدمتها، وحسنها");
  study("فاوض على الموعد", "تفاوض على موعد التسليم من غير ما تخسر الجودة ولا العميل", "We can meet the deadline if we agree on a smaller first phase.",
    { skill: "Listening", title: "The Art of Negotiation", source: "Stanford Graduate School of Business", len: "16:10", url: yt("t6KDsnhYUpQ"), steps: ["شوف أول 10 دقائق، والباقي ممكن تكمله يوم المراجعة", "اكتب نصيحتين عن التحضير قبل التفاوض", "حدد شنو البتقدر تتنازل عنه وشنو لا"], task: "اكتب أقل نتيجة بتقبل بيها في تفاوض عن موعد التسليم" },
    "اكتب 3 عروض بـIf you... , we could...",
    { skill: "Negotiation", title: "العميل مستعجل", steps: say, task: "تخيل إنك داخل اجتماع مع عميل أجنبي، والعميل ده طلب منك تسلم المشروع قبل الموعد المتفق عليه بأسبوعين. انت عارف إنه الزمن ما كافي، وفي نفس الوقت ما داير تخسر العميل. اشرح ليه المشكلة، ووضح الخيارات، واقترح حل يرضي الطرفين",
      prompt: talk({ as: "an important international client who is polite but firm", scene: "You want our project delivered two weeks earlier than the agreed date, because you have already promised it to your own management.", aim: "protect quality, explain what is realistic, offer options with conditions and keep a positive relationship.", twist: "Reject my first offer, and mention that a competitor promised a faster delivery.", judge: "negotiation strategy, conditional offers, managing expectations, diplomacy and grammar accuracy", n: 7 }) },
    "اكتب أحسن عرض قدمته في التفاوض، وصيغته بعد التصحيح");
  sim("مشروع تحت الضغط", "تتفاوض على حل واقعي وتلخص الاتفاق كتابة", "Given the budget, I suggest we prioritise the essential requirements.", [
    { ...X("Listening", "جهز موقفك", 10, ["اكتب 3 حلول ممكنة لمشروع متأخر وميزانيته محدودة", "رتبهم من الأحسن للأسوأ", "لو عندك زمن، اسمع أول 5 دقائق من Negotiating Solutions في الرابط الاختياري. المطلوب الـAudio بس، لأن الـTranscript والتمارين محتاجة اشتراك"], "اكتب جملة افتتاح هادية للاجتماع"), also: { note: "اختياري", title: "Business English Pod", url: "https://www.businessenglishpod.com/2018/09/01/bep-328-english-for-project-management-8-negotiating-solutions/" } },
    { ...X("Negotiation", "اجتماع الأزمة", 25, say, "المشروع متأخر، والميزانية محدودة، والعميل ضاف طلبات جديدة ما كانت في الاتفاق. المطلوب منك تهدي الوضع، وتحدد الأولويات، وتطلع باتفاق واضح", talk({ as: "a demanding client and, from time to time, my own finance manager. Write the speaker's name before each message", scene: "The project is one month late, the remaining budget is limited, the client has just added two new requirements, and another team needs the same engineers.", aim: "set priorities, negotiate a realistic plan and finish by summarising the agreed actions with names and dates.", twist: "Let the finance manager disagree with something I offer the client.", judge: "setting priorities, negotiation, staying calm under pressure, accuracy of my final summary and grammar", n: 8 })), main: true },
    X("Writing", "لخص الاتفاق", 10, ["اكتب إيميل قصير فيه القرارات المتفق عليها", "قدام كل قرار اكتب المسؤول والموعد", "صحح الإيميل في نفس المحادثة"], "الإيميل ما يزيد عن 120 كلمة")]);
  sim("مراجعة الأسبوع التاني", "تدير نقاش وتفاوض بتعبيرات طبيعية", "Let's find common ground before we discuss the budget.", [
    recall(8, 12),
    X("Grammar", "الأخطاء المتكررة", 10, ["قارن أخطاء الأسبوع ده مع أخطاء الأسبوع الأول", "حدد خطأ اختفى وخطأ لسه بيتكرر", "اكتب 3 جمل شرطية بتستخدمها في التفاوض"], "كمل باقي فيديو Stanford لو ما كملته"),
    { ...X("Speaking", "محاكاة الأسبوع", 20, say, "مديرك وزميلك مختلفين قدامك على قرار، وانت الوحيد البيفهم الجانبين. المطلوب منك تدير النقاش وتوصلهم لاتفاق", talk({ as: "a manager and an engineer who disagree about whether to outsource part of a project. Write the speaker's name before each message", scene: "Both of them have a reasonable argument, and they have asked me to help them decide before the end of the day.", aim: "summarise both positions fairly, disagree politely where needed and lead them to a decision they can both accept.", twist: "Let one of them accuse me of taking sides.", judge: "meeting language, professional disagreement, negotiation vocabulary, fairness and grammar accuracy. Also list the mistakes I repeated", n: 7 })), main: true }], true);

  /* الأسبوع 3 */
  study("اشرح مفهوم معقد", "تشرح فكرة هندسية من تخصصك بطريقة أي زول بيفهمها", "The underlying principle is simple: the load has to go somewhere.",
    { skill: "Listening", title: "Why Bridges Don't Sink", source: "Practical Engineering", len: "17:30", url: yt("XpTs1V2NQ24"), steps: ["شوف أول 10 دقائق. الموضوع عن الجسور، لكن ركز على طريقة الشرح مهما كان تخصصك", "اكتب بدأ الشرح كيف، ووضح الفكرة الصعبة بشنو", "علم على كلمات الربط البتنقل من فكرة لفكرة"], task: "اختار مفهوم من تخصصك، واكتب سؤال تفتح بيه شرحك زي عنوان الفيديو" },
    "اكتب جملتين من الفيديو فيهم سبب ونتيجة",
    { skill: "Speaking", title: "اشرح مفهوم من تخصصك", steps: say, task: "طلبوا منك تشرح مفهوم من تخصصك لمهندسين من مجالات تانية في 3 دقائق. ابدأ بسؤال يشدهم، واستخدم مثال من الحياة اليومية، وبعده ادخل في التفاصيل",
      prompt: talk({ as: "an engineer from a completely different discipline who is curious but knows nothing about my field", scene: "We are in an internal knowledge-sharing session, and I will explain one complex concept from my specialisation.", aim: "open with an interesting question, build the idea step by step, use an analogy and explain cause and effect.", twist: "Test my analogy by asking where it stops being true.", judge: "logical sequence, quality of the analogy, cause and effect language, technical vocabulary and grammar accuracy" }) },
    "اكتب التشبيه الاستخدمته في جملة واحدة قوية");
  study("فكرة جديدة", "تقدم فكرة تحسين لمشكلة حقيقية في شغلك", "We came up with a simple prototype to test the idea.",
    { skill: "Listening", title: "How to Build Your Creative Confidence", source: "TED, David Kelley", len: "11:47", url: yt("16p9YRF0l-g"), steps: ["شوف المحاضرة مرة واحدة واكتب الفكرة الأساسية", "حدد مثال واحد من المحاضرة أثر فيك", "اكتب مشكلة بتتكرر في شغلك وما حد حلها"], task: "اكتب 5 حلول للمشكلة في دقيقتين، حتى لو غريبة، وبعدها اختار واحد" },
    "لاحظ المتحدث بيستخدم القصة كيف عشان يوصل الفكرة، واكتب بداية قصة من عندك",
    { skill: "Critical Thinking", title: "أقنع المستثمر", steps: say, task: "عندك 3 دقائق قدام مستثمر بيسمع أفكار كتيرة كل يوم. قدم ليه المشكلة، وفكرتك، وحتجربها كيف بأقل تكلفة",
      prompt: talk({ as: "an investor who hears twenty ideas a week and has little patience", scene: "I will pitch an improvement that solves a real problem at my workplace. You care about evidence, cost and how the idea can be tested quickly.", aim: "present the problem, my idea, a cheap first test and the expected benefit in a persuasive way.", twist: "Say that a similar idea has failed before, and ask what makes mine different.", judge: "persuasiveness, originality of the solution, answering objections, professional vocabulary and grammar accuracy" }) },
    "اكتب جملة واحدة بتلخص فكرتك كلها");
  study("الاحتمالات والشك", "تفرق بين الحقيقة والاحتمال والافتراض لمن تناقش مشكلة", "It might well be the sensor, but we can't rule out the software.",
    { skill: "Grammar", title: "Modals: Probability", source: "British Council, C1", url: BC + "grammar/c1/modals-probability", steps: ["اقرا الشرح، وركز على must وbe bound to وcan't وmight well", "اكتب جملة عن شغلك بكل واحدة", "حل أول تمرين في نفس الصفحة"], task: "رتب التعبيرات من الأكيد للأقل احتمال" },
    "قول نفس الجملة 3 مرات: مرة وانت متأكد، ومرة وانت شاكك، ومرة وانت بتستبعد",
    { skill: "Speaking", title: "حقق في المشكلة", steps: say, task: "في عطل حصل والكل عنده رأي، لكن ما في زول متأكد. المطلوب منك تناقش الأسباب الممكنة، وتوضح شنو حقيقة وشنو مجرد احتمال",
      prompt: talk({ as: "the leader of a technical investigation team", scene: "Describe a hypothetical technical problem in my field with four pieces of evidence. Two of them point in different directions.", aim: "discuss several possible explanations and make clear what is a fact, a strong possibility, an assumption or an uncertainty, with advanced modal structures.", twist: "Give me one new piece of evidence that weakens my favourite explanation.", judge: "accuracy of modal verbs, separating facts from assumptions, logical reasoning, technical vocabulary and clarity" }) },
    "اكتب 4 جمل: حقيقة، احتمال قوي، افتراض، وحاجة مستبعدة");
  study("اقرا الأرقام", "توصف بيانات وتشرح سبب الفروقات وتقدم توصية", "Output fell short of the target in June, which can be attributed to two shutdowns.",
    { skill: "Reading", title: "Figure Design", source: "MIT Mechanical Engineering Communication Lab", url: MIT + "figure-design/", steps: ["اقرا Criteria for success والجزء البيتكلم عن اختيار الرسم المناسب", "اكتب متين بتستخدم line plot ومتين بتستخدم scatter plot", "اقرا Maximize your signal-to-noise ratio"], task: "اختار رسم بياني من شغلك أو من النت، واكتب رسالته في جملة واحدة" },
    "اكتب 3 جمل عن أرقام: وحدة فيها زيادة، ووحدة فيها نقصان، ووحدة فيها مقارنة",
    { skill: "Writing", title: "تقرير أداء", steps: ["انسخ الـPrompt التحت، وجاوب على السؤالين الأوائل", "الـAI حيديك جدول بأرقام خيالية، اقراه كويس قبل ما تكتب", "اكتب تقريرك براك، وبعد التصحيح عيد أضعف فقرة"], task: "الإدارة عندها دقيقة واحدة تقرا فيها تقريرك. وضح الاتجاه العام، وأهم فرق، وسببه المحتمل، وتوصيتك",
      prompt: write({ as: "a performance analyst who prepares data for senior management", scene: "Create a small fictional project performance table with four months and three indicators. Say clearly that the numbers are invented. Include one trend, one surprising result and one missed target.", aim: "write a report of about 150 words that describes the trends, compares the results, explains the most important difference and gives one recommendation.", twist: "Do not tell me which result is surprising. I should notice it.", judge: "accuracy in reading the data, language of trends, cautious explanation of causes, strength of the recommendation and grammar accuracy" }) },
    "قول أهم رقم في التقرير بصوتك في جملة كاملة");
  study("فكك المشكلة", "تقسم مشكلة كبيرة لأجزاء وتوضح العلاقة بين الأسباب والحلول", "Poor planning was a contributing factor, but the root cause was the supply chain.",
    { skill: "Listening", title: "Tell Me How You Make Toast", source: "TED, Tom Wujec", len: "9:06", url: yt("_vS_b7cJn2A"), steps: ["قبل ما تشوف الفيديو، ارسم خطوات عمل التوست في ورقة", "شوف الفيديو وقارن رسمتك مع الأفكار الفيه", "اكتب الفايدة من رسم المشكلة قبل حلها"], task: "ارسم مشكلة من شغلك في 6 خطوات أو أقل، ووصلهم بأسهم" },
    "اكتب 3 جمل سبب ونتيجة بـdue to وas a result وwhich leads to",
    { skill: "Problem-Solving", title: "حلل مشكلة معقدة", steps: say, task: "المشكلة كبيرة وكل قسم بيلوم التاني. المطلوب منك تفككها لأجزاء، وتوضح الأسباب والقيود، وتقترح تبدأ من وين",
      prompt: talk({ as: "a problem-solving coach who works with engineering teams", scene: "Present a complicated workplace problem from my field in which several departments blame each other. Give me the information slowly, only when I ask good questions.", aim: "break the problem into parts, explain how causes and constraints are connected, and choose where to start.", twist: "Reveal a constraint that makes the most obvious solution impossible.", judge: "quality of my questions, cause and effect language, logical structure, realism of my solution and grammar accuracy", n: 7 }) },
    "اكتب المشكلة وسببها الجذري وأول خطوة في 3 جمل");
  sim("تحدي العرض التقني", "تقدم عرض تقني وتدافع عنه قدام أسئلة صعبة", "That's a fair question. Let me break it down.", [
    X("Presentation", "جهز العرض", 15, ["اختار مشروع أو فكرة من تخصصك", "رتبه: المشكلة، الطريقة، النتيجة، والحدود", "اتمرن مرة واحدة بمؤقت، ولازم ما يزيد عن 3 دقائق"], "توقع أصعب سؤالين، وجهز ليهم إجابة"),
    { ...X("Speaking", "قدام الإدارة", 25, say, "قدامك مسؤول كبير بيسأل عن كل تفصيلة، وما بيقبل كلام عام. قدم عرضك، ولو ما عارف إجابة قول إنك حترجع ليه بيها", talk({ as: "a senior stakeholder with a strong technical background and many responsibilities", scene: "I will give a three-minute technical presentation. Listen until I finish, and take notes on every claim that has no evidence.", aim: "present clearly, answer challenging questions and stay honest about what I do not know.", twist: "Ask for clarification twice, challenge one of my assumptions directly, and ask what happens if my main result is wrong.", judge: "clarity, structure, handling of difficult questions, technical vocabulary and grammar accuracy", n: 6 })), main: true },
    X("Review", "قيم نفسك", 5, ["اكتب سؤال جاوبت عليه كويس", "اكتب سؤال وقفت فيه، وإجابته الأحسن"], "سجل الإجابة الأحسن بصوتك")]);
  sim("مراجعة الأسبوع التالت", "تشرح معلومات معقدة وتتكلم عن الاحتمالات بدقة", "It is highly likely that the delay will have an impact on the cost.", [
    recall(15, 19),
    X("Grammar", "تعبيرات الاحتمال", 10, ["راجع must وcan't وmight well وbe bound to", "اكتب 4 توقعات عن مشروعك، كل واحد بدرجة تأكد مختلفة", "حل التمرين التاني في صفحة British Council لو ما حليته"], "اكتب أكتر خطأ اتكرر منك الأسبوع ده"),
    { ...X("Speaking", "اختبار التواصل التقني", 20, ["انسخ الـPrompt وجاوب على جزء جزء", FREE, "اكتب الأخطاء المتكررة في كراستك"], "اختار أضعف جزء، وعيده بكرة قبل ما تبدأ اليوم الجديد", `Act as an examiner of technical communication. ${me}

Test me in four short parts, one at a time, and wait for my answer each time:
1. Name a concept from my field and ask me to explain it to a non-engineer in five sentences.
2. Give me three invented figures from a project and ask me what they show.
3. Describe a fault with an unknown cause and ask me how certain I am about each possible explanation.
4. Give me a complex problem and ask me to divide it into parts.

If an answer is vague, ask one more question before you move on. Do not show model answers before I try. At the end, score clarity, technical vocabulary, modal verbs and grammar out of 10, list my recurring mistakes, and let me repeat the weakest part. ${close}`), main: true }], true);

  /* الأسبوع 4 */
  study("اختلف مع مديرك", "تعترض على قرار مديرك باحترام وتقدم بديل", "With all due respect, I'd like to voice a reservation about the timeline.",
    { skill: "Listening", title: "How to Disagree with Someone More Powerful", source: "Harvard Business Review", len: "7:16", url: yt("FbtHJm8vFpE"), steps: ["شوف الفيديو مرة كاملة", "اكتب من الفيديو خطوة قبل الكلام وخطوة أثناء الكلام", "فكر في قرار كنت داير تعترض عليه وسكت"], task: "اكتب المخاطرة لو اتكلمت، والمخاطرة لو سكت" },
    "حول جملة I disagree لـ3 صيغ أكتر احترام",
    { skill: "Leadership", title: "اعترض باحترام", steps: say, task: "مديرك قرر يختصر مرحلة مهمة عشان يوفر زمن، وانت عارف إن ده ممكن يرجع عليكم بمشكلة. اطلب إذنه تتكلم، ووضح تخوفك بدليل، واقترح بديل عملي",
      prompt: talk({ as: "my senior manager, who is experienced, busy and used to quick agreement", scene: "You have decided to shorten an important stage of a project in order to save time, and you are about to announce it.", aim: "ask for permission to disagree, explain my concerns with evidence and recommend a constructive alternative without damaging our relationship.", twist: "Remind me that the decision is yours and that time is short, and see whether I can stay respectful and clear.", judge: "respectful disagreement, strength of evidence, usefulness of my alternative, tone and grammar accuracy" }) },
    "اكتب جملة الاستئذان البتبدأ بيها");
  study("رد على شكوى عميل", "تكتب رد مهني على عميل زعلان وتستعيد ثقته", "We apologise for the inconvenience and have already taken corrective action.",
    { skill: "Reading", title: "A Response to a Complaint", source: "British Council, C1", url: BC + "writing/c1/response-complaint", steps: ["اقرا الرد النموذجي والـTips", "حدد وين الاعتذار، ووين التفسير، ووين الحل", "حل Task 1، وTask 2 اختياري لو عندك زمن"], task: "اكتب كلمتين رسميتين بيخففوا حدة الكلام، وكلمتين بيزيدوها" },
    "حول 3 جمل فيها لوم لجمل بتركز على الحل",
    { skill: "Writing", title: "اكتب الرد", steps: pen, task: "عميل استلم شغل ما زي المتفق عليه، وكتب ليكم رسالة فيها زعل واضح. اعترف بالمشكلة، ووضح الحصل من غير أعذار، واقترح خطوات واقعية",
      prompt: write({ as: "the customer relations manager of an engineering company", scene: "Show me a realistic complaint of about 100 words from a client who received something different from what was agreed. The client is partly right and partly mistaken.", aim: "write a professional reply that acknowledges the complaint, explains the situation without blaming anyone and proposes realistic next steps.", twist: "Check that I do not promise anything the company cannot do.", judge: "tone, structure, formal vocabulary, honesty of the explanation and grammar accuracy" }) },
    "اقرا ردك كأنك العميل، وغير جملة واحدة ما عجبتك");
  study("انقل الحصل في الاجتماع", "تكتب محضر اجتماع مهني بأفعال نقل دقيقة", "The client insisted on a new test and objected to the extra cost.",
    { skill: "Grammar", title: "Patterns with Reporting Verbs", source: "British Council, C1", url: BC + "grammar/c1/patterns-reporting-verbs", steps: ["اقرا الشرح، ولاحظ كل فعل بيجي بعده شنو", "اكتب جدول فيه 3 مجموعات: فعل مع to، وفعل مع ing، وفعل مع that", "حل أول تمرين في نفس الصفحة"], task: "حول 3 جمل قالوها زملاءك الأسبوع ده بأفعال نقل مختلفة" },
    "بدل said في 4 جمل بأفعال أدق زي admitted وsuggested وrefused",
    { skill: "Writing", title: "محضر الاجتماع", steps: ["انسخ الـPrompt التحت، وجاوب على السؤالين الأوائل", "اقرا حوار الاجتماع، واكتب المحضر من غير ما تنقل الكلام حرفيا", "بعد التصحيح، عيد كتابة أضعف جزء"], task: "كنت الوحيد البيكتب في اجتماع طويل، والمدير طلب المحضر. وضح منو اقترح، ومنو وافق، ومنو اعترض، وشنو القرار",
      prompt: write({ as: "the secretary of a project board", scene: "Write a short meeting dialogue of about ten lines between four people. It must contain one recommendation, one agreement, one objection, one refusal and one final decision.", aim: "turn the dialogue into professional meeting minutes with at least six different reporting verbs and the correct pattern after each one.", twist: "Include one sentence with an unclear speaker's intention, so that I have to choose the reporting verb carefully.", judge: "accuracy of reporting verb patterns, precision of meaning, neutral tone, organisation and grammar accuracy" }) },
    "اكتب فعلين بتغلط في التركيب البعدهم، ومثال صحيح على كل واحد");
  study("اشرح حادث في الشغل", "تكتب إيميل واضح عن مشكلة حصلت وعن الحلول", "The fault came to light this morning, and operations have now resumed.",
    { skill: "Reading", title: "An Email Explaining an Incident", source: "British Council, C1", url: BC + "writing/c1/email-explaining-incident", steps: ["اقرا الإيميل النموذجي والـTips", "حدد الجملة البتوضح المطلوب من القارئ", "حل Task 1، وTask 2 اختياري لو عندك زمن"], task: "اكتب ترتيب المعلومات في الإيميل: الحصل، الأثر، العملناه، والجاي" },
    "خفف 3 جمل فيها أخبار سيئة من غير ما تخبي الحقيقة",
    { skill: "Business English", title: "إيميل الحادث", steps: pen, task: "حصلت مشكلة وقفت الشغل ساعات، ومديرك مسافر وعايز يعرف كل حاجة من إيميل واحد. وضح الحصل وأثره، والخطوات العملتوها، وحتمنعوا تكراره كيف",
      prompt: write({ as: "an operations director who is travelling and reads emails quickly on a phone", scene: "Invent a workplace incident in my field that stopped the work for several hours. Nobody was hurt, and one cause is still unknown.", aim: "write an email of about 150 words that explains the incident, its impact, the actions taken and the preventive measures I propose.", twist: "After reading, ask me a question that my email should have answered.", judge: "clear order of information, honest but calm tone, language for causes and results, concision and grammar accuracy" }) },
    "احذف جملة واحدة من إيميلك ما بيأثر غيابها");
  study("ملاحظات بتفيد", "تدي زميلك ملاحظات واضحة ومحترمة عن مشكلة متكررة", "When the files arrive late, it has an impact on the whole team.",
    { skill: "Listening", title: "The Secret to Giving Great Feedback", source: "TED, LeeAnn Renninger", len: "5:02", url: yt("wtl5UrrgU8c"), steps: ["شوف الفيديو مرتين", "اكتب خطوات الملاحظة الجيدة زي ما اتشرحت", "طبق الخطوات على موقف من شغلك"], task: "حول ملاحظة عامة زي You are careless لملاحظة محددة فيها موقف وأثر" },
    "اكتب سؤالين بتفتح بيهم الكلام بدل ما تبدأ بالنقد",
    { skill: "Leadership", title: "كلم زميلك", steps: say, task: "زول شاطر في فريقك فات مواعيد التسليم 3 مرات، والباقين بدوا يتضايقوا. اتكلم معاه بوضوح واحترام، واسمع أسبابه، واتفقوا على خطوة",
      prompt: talk({ as: "a talented member of my team who has missed three deadlines", scene: "I have asked you for a private talk. You have a personal reason that you do not mention at first, and you feel that your good work is not noticed.", aim: "be specific about the behaviour and its impact, listen with empathy and agree on a clear next step.", twist: "Become quiet or defensive if I sound general or cold, and open up if I ask good questions.", judge: "specific feedback, empathy, questions I asked, clarity of the agreement and grammar accuracy" }) },
    "اكتب الملاحظة النهائية في 3 جمل");
  sim("العميل الصعب", "تدير محادثة كاملة مع عميل زعلان وتقفلها بصورة مهنية", "I understand your frustration. Here is what we can realistically do.", [
    { ...X("Listening", "جهز ردودك", 10, ["اكتب 3 جمل بتهدي عميل زعلان", "اكتب 3 جمل بترفض طلب من غير ما تقول No مباشرة", "لو عندك زمن، اسمع المقطع الاختياري من BBC، مدته 6 دقائق"], "حدد حاجتين ممكن تتنازل عنهم وحاجة واحدة لا"), also: { note: "اختياري", title: "Are You Good at Complaining", len: "6:32", url: yt("0VPwGqiWT04") } },
    { ...X("Negotiation", "المكالمة الصعبة", 25, say, "العميل أجنبي وزعلان، وتوقعاته أعلى من الاتفاق، والميزانية ما بتسمح، وكل أسبوع بيغير طلباته. حافظ على هدوئك، ووضح الحدود، وقدم بدائل، واقفل المكالمة باتفاق", talk({ as: "an unhappy international client on a video call", scene: "You expected much more than the contract says, you have changed the requirements three times, your budget is fixed, and your own launch date is close.", aim: "stay calm, explain the limits, negotiate alternatives and close the call with an agreed next step.", twist: "Threaten to take the project to another company, and later try to get something extra for free.", judge: "calm and professional tone, explaining limits, negotiation, closing the conversation and grammar accuracy", n: 9 })), main: true },
    X("Review", "بعد المكالمة", 10, ["اكتب أصعب جملة قالها العميل، وردك عليها", "حسن الرد بتعبير من تعبيرات الأسبوع", "قول الرد الجديد بصوت عالي 3 مرات"], "اكتب جملة ختام مهنية لأي مكالمة صعبة")]);
  sim("المراجعة الشاملة", "تعرف أكتر 5 أخطاء بتتكرر منك وتجهز قائمة مراجعة خاصة بيك", "My most frequent mistake used to be..., but now I...", [
    { ...recall(22, 26), min: 15 },
    X("Grammar", "راجع القواعد وكتاباتك", 10, ["راجع المبني للمجهول، والاحتمالات، وأفعال النقل", "اقرا كل التصحيحات من كتاباتك في الخطة", "اكتب أكتر 5 أخطاء اتكررت"], "جهز قائمة الأخطاء دي، لأنك حتلصقها في الـPrompt الجاي"),
    { ...X("Speaking", "المحادثة الشاملة", 20, ["انسخ الـPrompt، وألصق تحته أخطاءك الخمسة", FREE, "احفظ قائمة المراجعة البتطلع ليك في الآخر"], "ثبت القائمة في محل بتشوفه كل يوم", `Act as a demanding but fair English mentor for engineers. ${me} I will paste my five most frequent mistakes below this message. If I forget, ask me for them.

Have a challenging conversation with me about one difficult week at work in my field. In that week I had to run a meeting, explain a technical fault, disagree with my manager and answer a client's complaint. Move from one scene to the next, ask one question at a time and react to my real answers. Add an unexpected problem in the third scene. Create chances for me to use the structures I usually get wrong, but do not tell me when you do it. Do not correct me and do not give me model answers during the conversation.

After ten exchanges, tell me which of my five mistakes appeared again and which ones I avoided. Score fluency of expression, grammar, vocabulary and professional communication out of 10. Then create a personal revision list with my five most frequent mistakes, one correct example and one short exercise for each, and let me repeat the weakest scene. ${close}`), main: true }], true);

  /* التسليم */
  sim("العرض النهائي", "تقدم مشروع كامل في 5 دقائق قدام لجنة دولية", "Today I'd like to give you an overview of our project and its expected results.", [
    X("Presentation", "جهز 5 دقائق", 15, ["اكتب نقاط قصيرة لـ: فكرة المشروع، أهدافه، والتحديات التقنية", "كمل بـ: الحلول، الميزانية والزمن، النتايج المتوقعة، والحدود", "اختار 5 تعبيرات من الخطة، واستخدمهم في العرض"], "اتمرن مرة واحدة بمؤقت، ولو زدت عن 5 دقائق اختصر"),
    { ...X("Speaking", "قدام اللجنة", 25, ["انسخ الـPrompt، وافتح المحادثة الصوتية", "قدم عرضك كامل، وسجل صوتك", "جاوب على أسئلة اللجنة من غير ما ترجع للنقاط"], "قدامك 3 أشخاص من 3 دول، وكل واحد بيهمه شي مختلف: المال، والتقنية، والناس. أقنعهم كلهم بمشروعك", talk({ as: "an international panel of three stakeholders: a finance director, a technical expert and a community representative. Write the speaker's name before each message", scene: "I will give a five-minute presentation of an engineering project: overview, objectives, technical challenges, proposed solutions, budget and timeline, expected results and limitations. Do not interrupt it.", aim: "convince all three of you, answer unexpected questions and defend my choices honestly.", twist: "Ask questions I could not expect, raise at least two objections, and request one clarification about a limitation I mentioned too quickly.", judge: "presentation structure, professional vocabulary, clarity, grammar and persuasiveness", n: 8 })), main: true },
    X("Review", "بعد العرض", 5, ["اكتب أقوى جزء في عرضك", "اكتب جزء واحد حتغيره لو قدمته تاني"], "احفظ التسجيل، ده دليل على شغلك في الشهر ده")]);
  sim("الإنترفيو الأخير", "تدخل إنترفيو كامل لوظيفة دولية وتقارن نفسك باليوم الأول", "I'm ready to take ownership and contribute to your team.", [
    X("Speaking", "قارن بداية ونهاية", 10, ["سجل تعريفك في 90 ثانية من غير ما تسمع تسجيل اليوم الأول", "بعده اسمع التسجيلين ورا بعض", "قارن في 4 حاجات: التوقف، التعبيرات، الأخطاء، ووضوح الترتيب"], "اكتب حاجتين اتحسنوا وحاجة واحدة لسه محتاجة شغل"),
    { ...X("Speaking", "الإنترفيو الكامل", 25, say, "دي الوظيفة الكنت بتتمناها، في شركة دولية، ومعاك المسؤول الحيقرر. ابدأ بتعريفك الجديد، وجاوب بأمثلة حقيقية، ولمن تجي للراتب اتكلم بثقة واحترام", talk({ as: "the head of recruitment for an international engineering position in my field", scene: "This is the final interview. Move in this order: professional introduction, HR questions, explaining a technical topic simply, a behavioural question, leadership, resolving a conflict, solving a problem, salary negotiation and career ambitions.", aim: "show that I am the right person, support every answer with a real example and negotiate my salary politely.", twist: "Offer a salary lower than I ask for, and mention a real doubt about my profile that I have to answer.", judge: "relevance and depth of answers, leadership and conflict language, negotiation, vocabulary range and grammar accuracy", n: 10 })), main: true },
    X("Review", "التقييم النهائي", 10, ["في نفس محادثة الإنترفيو، انسخ الـPrompt التاني ده", "اقرا التقييم بهدوء، واكتب أهم 3 توصيات", "اختار توصية واحدة تبدأ بيها بكرة"], "مبروك يا باشمهندس، انت التزمت 30 يوم وسط شغلك ومسؤولياتك، وده ما ساهل. الخطة ما بتوعدك إنك بقيت C1، لكن هسه انت عارف مستواك وعارف خطوتك الجاية",
      `Now stop being the recruiter and become my English assessor. Use only the interview above as evidence. If something cannot be observed from it, say so instead of guessing.

Assess me on: fluency, grammar accuracy, vocabulary range, professional communication, clarity, and confidence in delivery where it can be observed. For each one, quote a short example from my answers, give a score out of 10 and explain it in one or two sentences.

Then list the areas that need improvement, in order of importance, and give me a personalised four-week plan to progress towards C1, with one weekly goal that fits my specialisation ({field}) and my goal ({goal}). Ask me to retry my weakest answer once before you show me a better version. Do not tell me that I have reached C1. ${close}`)]);

  window.LESSONS.B2 = DAYS;
  // فقرة زيادة في رسالة التسليم لمستوى B2
  DAYS.end = "<p>من تعريف نفسك في <bdi>90</bdi> ثانية لحد إنترفيو كامل وعرض قدام لجنة، انت اشتغلت على الإنجليزي البتحتاجه في شغلك فعلا. الطريق لـ<bdi>C1</bdi> لسه فيه خطوات، لكن هسه خطوتك الجاية واضحة</p>";
}
