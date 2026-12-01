"use strict";
/**
 * O'RGANISH REJIMI — O'ZINI TEKSHIRISH SAVOLLARI.
 *
 * ⚠️ Savollar AI'dan so'ralmaydi va javoblar to'qilmaydi. Ikki tur:
 *
 *  1) "article" — moddaning RASMIY matnidan parcha beriladi, to'g'ri javob
 *     — shu moddaning nomi, qolgan variantlar — shu hujjatning boshqa
 *     moddalari nomlari. Ya'ni to'g'ri javob har doim manbaning o'zi.
 *  2) "case" (mini-vaziyat) — darslardagi "Hayotdan misol" matni; to'g'ri
 *     javob — o'sha mavzuning bazadan TEKSHIRILGAN modda havolasi
 *     (`lawRefs`, verifyLessonRefs.js). Faqat o'zbek tilida (darslar
 *     o'zbekcha), rus tilida faqat 1-tur.
 */
const { articlesOf, titleOf } = require("./docView");
const { importantArticles } = require("./explain");
const { tokensOf, overlap } = require("../quizDistractors");
const { getTopicIndex } = require("../localAI/lessonTopics");

function shuffle(arr, seed) {
  const a = [...arr];
  let s = seed || Date.now();
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* Matndan savol uchun parcha: dastlabki mazmunli jumlalardan modda NOMINI
   eng kam takrorlaydigani (nomi ko'rinib turgan parcha — oson savol). */
function fragment(text = "", title = "") {
  const name = tokensOf(title);
  const lines = String(text).split("\n").map((s) => s.trim()).filter((s) => s.length > 80 && /^\p{Lu}/u.test(s)).slice(0, 4);
  const best = lines.map((s) => [[...tokensOf(s)].filter((w) => name.has(w)).length, s]).sort((a, b) => a[0] - b[0])[0]?.[1];
  const t = (best || String(text).split("\n").find((s) => s.trim().length > 40) || text).trim();
  return t.length > 260 ? t.slice(0, 260).replace(/\s+\S*$/, "") + "…" : t;
}

/* Chalg'ituvchilar — eng yaqin moddalar: nomi o'xshash yoki shu bobdagi
   qo'shni. Nomi aynan bir xil modda olinmaydi (ikkita to'g'ri javob bo'lardi). */
function optionsFor(correct, pool, seed) {
  const at = pool.indexOf(correct);
  const tok = tokensOf(correct.title);
  const norm = (t) => t.toLowerCase().replace(/[^\p{L}]/gu, "");
  const own = norm(correct.title);
  const ranked = shuffle(pool.filter((p) => p.num !== correct.num && p.title && norm(p.title) !== own), seed)
    .map((p) => [overlap(tokensOf(p.title), tok) + 1 / (1 + Math.abs(pool.indexOf(p) - at) / 4), p])
    .sort((a, b) => b[0] - a[0]);
  const others = ranked.slice(0, 3).map((x) => x[1]);
  return shuffle([correct, ...others], seed + 7).map((o) => ({ num: o.num, title: o.title }));
}

async function buildQuiz(code, { lang = "uz", size = 8, seed } = {}) {
  const arts = (await articlesOf(code)).filter((d) => titleOf(d, lang));
  if (arts.length < 4) return [];
  const pool = arts.map((d) => ({ num: d.articleNumber, title: titleOf(d, lang), d }));
  const byNum = new Map(pool.map((p) => [p.num, p]));
  const s = Number(seed) || Date.now();
  const out = [];

  /* 2-tur: mini-vaziyatlar (darslardan). */
  if (lang === "uz") {
    const cases = getTopicIndex().topics.filter(
      (t) => t.example && (t.lawRefs || []).length === 1 && t.lawRefs[0].code === code && byNum.has(String(t.lawRefs[0].article)),
    );
    for (const t of shuffle(cases, s).slice(0, Math.ceil(size / 3))) {
      const correct = byNum.get(String(t.lawRefs[0].article));
      out.push({
        type: "case",
        prompt: t.example,
        topic: t.heading,
        answer: correct.num,
        options: optionsFor(correct, pool, s + out.length),
      });
    }
  }

  /* 1-tur: rasmiy matndan parcha — muhim moddalar ustun. */
  const important = importantArticles(code, 40).filter((n) => byNum.has(n));
  const order = [...shuffle(important, s), ...shuffle(pool.map((p) => p.num), s + 1)];
  const used = new Set(out.map((q) => q.answer));
  for (const num of order) {
    if (out.length >= size) break;
    if (used.has(num)) continue;
    const p = byNum.get(num);
    const text = lang === "ru" && p.d.textRu ? p.d.textRu : p.d.text;
    const frag = fragment(text, p.title);
    if (frag.length < 40) continue;
    used.add(num);
    out.push({ type: "article", prompt: frag, answer: num, options: optionsFor(p, pool, s + out.length) });
  }
  return shuffle(out, s + 3);
}

module.exports = { buildQuiz };
