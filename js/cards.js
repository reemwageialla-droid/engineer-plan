// الصور البتتنزل: بطاقة الإنجاز 1080 × 1920 وشهادة الإتمام. ما بيدخل فيها إيميل ولا رقم هاتف
window.CARDS = (() => {
  const R = "#C70F2E", K = "#131313", W = "#fff", N = 37, QR = "1fc4a6a67f 1040413641 174ebd375d 174e02665d 174b44275d 1051d60341 1fd555557f 49c400 12dbd0bca0 1b80a115e1 fe9ca1d6b 131822c940 1855daabeb e2f03d0e7 c408c3435 eacdefe50 1cf749916f 236ecbbdb 14511404f3 18bd9fc60e 14c0d2ff52 16075999eb df683c583 9a0569dc1 16d68a9ca 409c11863 17d541a54d d2defbb11 1e40ccf1fd 1358ad19 1fc6000f5b 105f6ca51c 174106adfa 175015c038 174d5bcb33 104db6dda0 1fd6b99bc3".split(" ").map(h => parseInt(h, 16).toString(2).padStart(N, "0"));
  const LINES = ["Building my English, one day at a time", "Small steps, real progress", "Busy schedule, steady progress", "English is my project this month", "One more day on the plan"];
  const END = { Foundation: "The base is set", Structure: "The frame is standing", Systems: "Everything is connected", Finishing: "Only the handover is left", Handover: "30 days of work, delivered" };
  async function start(w, h) {
    const c = document.createElement("canvas"), x = c.getContext("2d"); c.width = w; c.height = h;
    await Promise.all(["700 60px Tajawal", "500 40px Tajawal", "700 60px Inter", "400 40px Inter"].map(f => document.fonts.load(f, "ريم A1")));
    const logo = new Image(); logo.src = "img/icon.svg"; await logo.decode();
    const T = (t, X, Y, font, col, al = "left", dir = "ltr", max = w - 160) => { x.font = font; x.fillStyle = col; x.textAlign = al; x.direction = dir; x.fillText(t, X, Y, max); };
    const box = (X, Y, a, b, r, col) => { x.fillStyle = col; x.beginPath(); x.roundRect(X, Y, a, b, r); x.fill(); };
    return { c, x, logo, T, box };
  }
  const qr = (x, X, Y, size) => { const q = size / (N + 6); x.fillStyle = W; x.fillRect(X, Y, size, size); x.fillStyle = K; QR.forEach((r, j) => [...r].forEach((b, i) => b === "1" && x.fillRect(Math.floor(X + (i + 3) * q), Math.floor(Y + (j + 3) * q), Math.ceil(q), Math.ceil(q)))); };
  // رسمة هندسية بسيطة لكل مرحلة
  const draw = (x, en, X, Y) => { const L = (...p) => { x.beginPath(); p.forEach(([a, b], i) => i ? x.lineTo(X + a, Y + b) : x.moveTo(X + a, Y + b)); x.stroke(); }, O = (a, b, r) => { x.beginPath(); x.arc(X + a, Y + b, r, 0, 7); x.stroke(); };
    x.save(); x.strokeStyle = "rgba(255,255,255,.55)"; x.lineWidth = 5; x.lineJoin = "round";
    if (en === "Foundation") { L([0, 260], [300, 260]); L([40, 260], [40, 190], [260, 190], [260, 260]); L([100, 190], [100, 110], [200, 110], [200, 190]); for (let i = 0; i < 6; i++) L([i * 56, 290], [i * 56 + 26, 262]); }
    if (en === "Structure") { [0, 100, 200, 300].forEach(a => L([a, 280], [a, 0])); [0, 93, 186].forEach(b => L([0, b], [300, b])); L([0, 186], [100, 93]); L([200, 93], [300, 0]); }
    if (en === "Systems") { [[30, 40], [270, 40], [150, 140], [30, 250], [270, 250]].forEach(([a, b]) => O(a, b, 24)); L([30, 64], [30, 140], [126, 140]); L([174, 140], [270, 140], [270, 64]); L([150, 164], [150, 250], [54, 250]); L([150, 250], [246, 250]); }
    if (en === "Finishing") { [0, 1, 2].forEach(j => [0, 1, 2].forEach(i => x.strokeRect(X + i * 100, Y + j * 90, 86, 76))); L([20, 40], [38, 58], [68, 20]); L([120, 130], [138, 148], [168, 110]); }
    if (en === "Handover") { L([20, 280], [20, 110], [150, 10], [280, 110], [280, 280], [20, 280]); L([90, 180], [135, 225], [215, 130]); }
    x.restore(); };
  const grid = (x, w, h, g) => { x.strokeStyle = "rgba(255,255,255,.045)"; x.lineWidth = 2; for (let i = g; i < w; i += g) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, h); x.stroke(); } for (let i = g; i < h; i += g) { x.beginPath(); x.moveTo(0, i); x.lineTo(w, i); x.stroke(); } };
  const blob = (c, type = "image/png") => new Promise((ok, no) => c.toBlob(b => b ? ok(b) : no(), type, .93));

  async function story({ done, pct, phase, level, name, bars, site }) {
    const { c, x, logo, T, box } = await start(1080, 1920);
    x.fillStyle = K; x.fillRect(0, 0, 1080, 1920); grid(x, 1080, 1920, 60);
    x.fillStyle = R; x.beginPath(); x.moveTo(0, 0); x.lineTo(430, 0); x.quadraticCurveTo(300, 190, 0, 270); x.fill();
    x.drawImage(logo, 904, 200, 96, 96); T("IELTS AND ENGLISH", 880, 240, "700 34px Inter", W, "right"); T("WITH REEM", 880, 284, "700 34px Inter", W, "right");
    if (name) T("باشمهندس " + name, 1000, 430, "700 74px Tajawal", W, "right", "rtl");
    T("MY ENGLISH DEVELOPMENT PROJECT", 1000, name ? 500 : 430, "400 36px Inter", "#9E9E9E", "right");
    const stage = done === phase.to, all = done === 30;
    box(80, 560, 920, 560, 56, R); draw(x, phase.en, 650, 610);
    x.font = "700 230px Inter"; const w = x.measureText(done + "").width;
    T(done + "", 140, 850, "700 230px Inter", W); T("/ 30", 140 + w + 20, 850, "700 76px Inter", W);
    T(all ? "PROJECT DELIVERED" : stage ? phase.en.toUpperCase() + " COMPLETED" : done ? `DAY ${done} COMPLETED` : "STARTING TODAY", 148, 985, "700 62px Inter", W, "left", "ltr", 800);
    T(stage ? END[phase.en] : LINES[done % LINES.length], 148, 1055, "400 38px Inter", "#FAE3E7", "left", "ltr", 800);
    let X = 80; bars.forEach(([days, f]) => { const pw = 872 * days / 30; box(X, 1170, pw, 28, 14, "#3a3a3a"); if (f) box(X, 1170, Math.max(28, pw * f / 100), 28, 14, W); X += pw + 12; });
    T(pct + "% PROGRESS", 80, 1296, "700 70px Inter", W);
    box(80, 1340, 160, 92, 46, "#272727"); T(level, 160, 1403, "700 46px Inter", W, "center");
    T("مرحلة " + phase.ar, 1000, 1400, "700 54px Tajawal", W, "right", "rtl");
    box(80, 1480, 920, 290, 40, "#272727"); qr(x, 110, 1510, 230);
    T("ابدأ مشروعك انت كمان مجانا", 960, 1600, "700 50px Tajawal", W, "right", "rtl", 580);
    T("30 يوم إنجليزي للمهندسين", 960, 1664, "500 38px Tajawal", "#FAE3E7", "right", "rtl", 580);
    T(site, 960, 1724, "700 26px Inter", W, "right", "ltr", 580);
    return blob(c);
  }

  async function certificate({ name, level, date }) {
    const { c, x, logo, T } = await start(1754, 1240);
    x.fillStyle = W; x.fillRect(0, 0, 1754, 1240); x.strokeStyle = "rgba(19,19,19,.05)"; x.lineWidth = 2; for (let i = 58; i < 1754; i += 58) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 1240); x.stroke(); x.beginPath(); x.moveTo(0, i); x.lineTo(1754, i); x.stroke(); }
    x.fillStyle = K; x.fillRect(0, 0, 1754, 190); x.fillStyle = R; x.beginPath(); x.moveTo(0, 0); x.lineTo(430, 0); x.quadraticCurveTo(330, 150, 0, 190); x.fill();
    x.drawImage(logo, 1560, 47, 96, 96); T("IELTS AND ENGLISH", 1536, 88, "700 30px Inter", W, "right"); T("WITH REEM", 1536, 128, "700 30px Inter", W, "right");
    T("Certificate of Completion", 877, 370, "700 84px Inter", K, "center"); T("30-Day English Development Plan for Engineers", 877, 440, "400 38px Inter", R, "center");
    T("This certifies that", 877, 550, "400 32px Inter", "#555", "center");
    T(name, 877, 665, "700 92px Tajawal, Inter", K, "center", /[\u0600-\u06FF]/.test(name) ? "rtl" : "ltr", 1400);
    x.strokeStyle = R; x.lineWidth = 4; x.beginPath(); x.moveTo(477, 705); x.lineTo(1277, 705); x.moveTo(477, 692); x.lineTo(477, 718); x.moveTo(1277, 692); x.lineTo(1277, 718); x.stroke();
    T(`completed all 30 days of the ${level} plan`, 877, 785, "400 36px Inter", K, "center");
    T("Date of completion", 240, 930, "400 26px Inter", "#555"); T(date, 240, 975, "700 36px Inter", K);
    T("Reem Alrasheed", 1514, 930, "700 36px Inter", K, "right"); T("English Coach", 1514, 975, "400 28px Inter", "#555", "right");
    T("Self-study completion certificate. It is not an accredited English level or test result.", 877, 1100, "400 25px Inter", "#555", "center");
    T("شهادة إتمام خطة تدريب ذاتي، وما هي شهادة اعتماد لمستوى اللغة", 877, 1148, "500 27px Tajawal", "#555", "center", "rtl");
    x.fillStyle = R; x.fillRect(0, 1216, 1754, 24);
    return { png: await blob(c), jpg: await blob(c, "image/jpeg"), w: 1754, h: 1240 };
  }
  // PDF بصفحة A4 واحدة فيها الصورة، بدون مكتبات
  async function pdf({ jpg, w, h }) {
    const img = new Uint8Array(await jpg.arrayBuffer()), e = new TextEncoder(), parts = [], at = []; let size = 0;
    const add = d => { const b = typeof d === "string" ? e.encode(d) : d; parts.push(b); size += b.length; }, obj = (n, d) => { at[n] = size; add(n + " 0 obj\n"); add(d); };
    const draw = "q 842 0 0 595 0 0 cm /I Do Q";
    add("%PDF-1.4\n"); obj(1, "<</Type/Catalog/Pages 2 0 R>>\nendobj\n"); obj(2, "<</Type/Pages/Kids[3 0 R]/Count 1>>\nendobj\n");
    obj(3, "<</Type/Page/Parent 2 0 R/MediaBox[0 0 842 595]/Resources<</XObject<</I 4 0 R>>>>/Contents 5 0 R>>\nendobj\n");
    obj(4, `<</Type/XObject/Subtype/Image/Width ${w}/Height ${h}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${img.length}>>\nstream\n`); add(img); add("\nendstream\nendobj\n");
    obj(5, `<</Length ${draw.length}>>\nstream\n${draw}\nendstream\nendobj\n`);
    const x = size; add("xref\n0 6\n0000000000 65535 f \n" + [1, 2, 3, 4, 5].map(n => String(at[n]).padStart(10, "0") + " 00000 n \n").join("") + `trailer\n<</Size 6/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`);
    return new Blob(parts, { type: "application/pdf" });
  }
  return { story, certificate, pdf };
})();
