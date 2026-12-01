"use strict";
/** Qiyin testlar sifati nazorati — bazaga yozishdan OLDIN ishlaydi. */
const RAW_NUMBER = /\d/;
const YEARS_OK = /\b\d{2} yoshli\b/g; // qahramon yoshi qonun raqami emas

function checkQuestion(q, at) {
  const text = [q.q, q.situation || "", q.explain, ...q.options].join(" ").replace(YEARS_OK, "");
  if (q.options.length !== 4) throw new Error(`${at}: 4 ta variant bo'lishi kerak`);
  if (new Set(q.options).size !== 4) throw new Error(`${at}: takror variant`);
  if (!(q.correct >= 0 && q.correct < 4)) throw new Error(`${at}: correct noto'g'ri`);
  if (!q.q || !q.explain) throw new Error(`${at}: savol yoki izoh yo'q`);
  if (text.includes("undefined")) throw new Error(`${at}: bo'sh maydon`);
  const numeric = text.replace(/\((\d)\)/g, ""); // (1), (2) — band belgisi
  if (RAW_NUMBER.test(numeric)) throw new Error(`${at}: matnda raqam bor`);
}

/** To'g'ri javob uzunligi yoki o'rnidan bilinib qolmasligi kerak. */
function validateTests(tests) {
  let total = 0;
  let longest = 0;
  const spots = [0, 0, 0, 0];
  for (const t of tests) {
    t.questions.forEach((q, i) => {
      checkQuestion(q, `"${t.title}" #${i + 1}`);
      const len = q.options.map((o) => o.length);
      const rivals = len.filter((_, j) => j !== q.correct);
      if (len[q.correct] > Math.max(...rivals)) longest += 1;
      spots[q.correct] += 1;
      total += 1;
    });
  }
  if (longest / total > 0.35) throw new Error(`to'g'ri javob ${longest}/${total} savolda eng uzun`);
  if (Math.max(...spots) / total > 0.35) throw new Error(`javob o'rni nomutanosib: ${spots}`);
  return { total, longest, spots };
}

module.exports = { validateTests };
