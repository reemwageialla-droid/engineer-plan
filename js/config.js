// كل الإعدادات البتتغير في مكان واحد
window.CONFIG = {
  // true = نسخة المراجعة. غيرها إلى false قبل النشر
  preview: false,

  // الرابط الثابت البيتكتب في بطاقة الإنجاز. لو اتغير لازم الـQR في js/cards.js يتغير معاه
  publicUrl: "https://reemwageialla-droid.github.io/engineer-plan/",

  // رابط Google Apps Script البيستقبل التسجيل ويكتبه في الشيت
  // ما فيه مفاتيح ولا بيانات عملاء، بيستقبل بس
  sheetEndpoint: "https://script.google.com/macros/s/AKfycbz6KWZEjGXU0v-aF1jr4sZHXQ3Ow2lDQcWuYSDddz7BaU8cpa2DePWWcD_J_Zamf10fUg/exec",

  // كتاب الهدية. on: false بتخفي الهدية كلها من الموقع
  // الملف نفسه بيتحدد في google/Code.gs. الهدية ما بتظهر للزوار إلا بعد ربط الشيت
  gift: { on: true, title: "إنجليزي خاص بتخصصك" },

  // أغلفة الكتب الموجودة فعليا في img/books
  books: [["civil", "الهندسة المدنية"], ["architecture", "الهندسة المعمارية"], ["electrical", "الهندسة الكهربائية"], ["mechanical", "الهندسة الميكانيكية"], ["electronics-telecom", "الإلكترونيات والاتصالات"], ["software", "الحاسوب والبرمجيات"], ["oil-mining", "النفط والتعدين"], ["chemical", "الهندسة الكيميائية"], ["biomedical", "الهندسة الطبية"], ["agricultural", "الهندسة الزراعية"], ["surveying", "هندسة المساحة"], ["industrial", "الهندسة الصناعية"], ["all-fields", "لكل التخصصات التانية"]],

  // Google Analytics اختياري: رقم القياس زي "G-XXXXXXX". فاضي = ما بيشتغل
  analytics: { ga4: "" },

  whatsapp: "201557349945",
  messages: {
    before: "السلام عليكم يا ريم، أنا مهتم بخطة المهندسين وعايز أعرف تفاصيل أكتر عن تطوير الإنجليزي معاكم",
    level: "السلام عليكم يا ريم، أنا مهندس ومهتم بخطة الـ30 يوم وعايز أعمل اختبار تحديد المستوى عشان أبدأ الخطة المناسبة لي",
    gift: "السلام عليكم يا ريم، أنا سجلت في خطة المهندسين والكتاب الهدية ما وصلني على الإيميل"
  },

  minutesFull: 45,
  minutesShort: 10,

  phases: [
    { ar: "الأساس", en: "Foundation", from: 1, to: 7 },
    { ar: "الهيكل", en: "Structure", from: 8, to: 14 },
    { ar: "التوصيلات", en: "Systems", from: 15, to: 21 },
    { ar: "التشطيب", en: "Finishing", from: 22, to: 28 },
    { ar: "التسليم", en: "Handover", from: 29, to: 30 }
  ],

  // تجارب مهندسين حقيقية بتظهر بعد اليوم 21. فاضية = ما بيظهر شي
  // الشكل: { name: "", field: "", text: "", image: "img/...", audio: "audio/...", for: ["ممارسة المحادثة"] }
  stories: [],

  // تقييمات حقيقية بس، بالشكل ده: { text: "", name: "", field: "" }
  reviews: [
    { text: "الكورس ممتاز جدا خصوصا المواد مفيده ودسمه جدا\nوتيم الاساتذة ماشا الله تبارك الله عليهم ممتاز\nونادي المخاطبة فرصه حلوه لكل حد عاوز يحسن الspeaking حقه\nكورس متكامل صراحه", name: "أبو سارية", field: "مهندس في السعودية" }
  ]
};
window.LESSONS = {};

// تمرين الدرس: المهندس بيشوف الفيديو، ينسخ النص ده ويلصقه في ChatGPT. التعديل هنا بيتغير في كل الأيام
window.AI_STEP = "انسخ الـPrompt التحت، والصقه في ChatGPT أو أي أداة ذكاء اصطناعي عندك، وحل التمرين";
window.DRILL = (level, kind, topic, words) => `Act as my English ${kind} teacher. My English level is ${level}. I have just watched a lesson about ${topic}. Give me 10 exercises about it in this order: 3 multiple choice, 3 fill in the blank, 2 correct the mistake, and 2 where I write my own sentence.${words ? ` Try to use these words: ${words}.` : ""} Use simple words for my level. Give me one exercise at a time and wait for my answer. Do not show me the answer before I try. If I make a mistake, explain it simply${level === "B1" ? "" : ", add one short line in Arabic"}, and let me try again. At the end, give me my score out of 10 and tell me the one thing I should review.`;
