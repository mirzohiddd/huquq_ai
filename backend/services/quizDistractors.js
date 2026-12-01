"use strict";
/**
 * CHALG'ITUVCHI VARIANT TANLASH — barcha avtomatik test generatorlari uchun.
 *
 * Qiyinlik: variantlar SHU SOHANING o'zidan va uzunligi to'g'ri javobga yaqin
 * (javob na mavzu "begonaligi", na uzunlik bo'yicha bilinib qolmaydi).
 * Bir ma'nolilik: variant matni savol mavzusi bilan so'z jihatdan kesishmasin —
 * aks holda ikkinchi "to'g'ri" javob paydo bo'lardi.
 */
const WORD = /[\p{L}ʻʼ'’]{5,}/gu;
const STOP = new Set(["qanday", "bo'lsa", "bo'ladi", "kerak", "mumkin", "uchun", "bilan", "hamda", "yoki", "agar", "lekin", "shuning", "barcha", "boshqa", "qilish", "qiladi", "huquqi", "huquqlari"]);
const stem = (w) => w.toLowerCase().replace(/[ʻʼ’]/g, "'").slice(0, 6);
const tokensOf = (s) => new Set((String(s).match(WORD) || []).map(stem).filter((w) => !STOP.has(w)));
const overlap = (a, b) => {
  let n = 0;
  for (const w of a) if (b.has(w)) n++;
  return n / Math.max(1, Math.min(a.size, b.size));
};

const cache = new Map();
function tok(text) {
  if (!cache.has(text)) {
    if (cache.size > 20000) cache.clear();
    cache.set(text, tokensOf(text));
  }
  return cache.get(text);
}

const MAX_OVERLAP = 0.2;

/** Olmosh bilan boshlanmaydigan, mustaqil o'qiladigan fikr. */
const selfContained = (s) => String(s).split(/\s+/).length >= 4 && !/^(bu|u|uni|uning|unga|ular|ularni|shu|bunda|unda)\s/i.test(s);

/**
 * @param {string} right  to'g'ri variant
 * @param {Set}    topic  savol mavzusining so'zlari (tokensOf)
 * @param {string[]} texts nomzod variantlar
 * @param {() => number} rand seed'li tasodif (bir savol — bir xil variantlar)
 */
function pickTexts(right, topic, texts, n, rand) {
  const fits = [...new Set(texts)].filter((t) => t && t !== right && overlap(tok(t), topic) <= MAX_OVERLAP);
  const ranked = fits.map((t) => [Math.abs(t.length - right.length), t]).sort((x, y) => x[0] - y[0]).map((p) => p[1]);
  // Uzunligi eng yaqin nomzodlardan tasodifiy — javob uzunlikdan bilinmasin
  return ranked.slice(0, n * 3).map((t) => [rand(), t]).sort((x, y) => x[0] - y[0]).slice(0, n).map((p) => p[1]);
}

/* Dars nomi → soha (darsliklar bazada `category`siz — nomi bo'yicha). */
const BOOK_AREA = { "Mehnat huquqi": "labor", "Oila huquqi": "family", "Iste'molchi huquqlari": "consumer", "Meros huquqi": "inheritance", "Yer va ko'chmas mulk": "housing", "Jinoiy javobgarlik": "criminal" };
let areas = null;
function areaOf(lesson) {
  if (!areas) areas = new Map([...require("../scripts/lessons").NEW_LESSONS.map((l) => [l.title, l.category]), ...Object.entries(BOOK_AREA)]);
  return areas.get(lesson) || null;
}

const bodyOf = (t) => `${t.heading} ${(t.keyPoints || []).join(" ")} ${t.text || ""}`;

/** Mavzu savoli uchun variantlar: avval SHU SOHADAN, yetmasa boshqasidan. */
function pickForTopic(topic, all, right, pick, n, rand) {
  const own = tok(bodyOf(topic));
  const area = areaOf(topic.lesson);
  const far = all.filter((t) => t.lesson !== topic.lesson && overlap(tok(bodyOf(t)), own) < 0.14);
  const texts = (same) => far.filter((t) => (areaOf(t.lesson) === area) === same).map(pick).filter(Boolean);
  const out = pickTexts(right, own, texts(true), n, rand);
  return out.length === n ? out : [...out, ...pickTexts(right, own, texts(false).filter((t) => !out.includes(t)), n - out.length, rand)];
}

module.exports = { tokensOf, overlap, pickTexts, pickForTopic, selfContained };
