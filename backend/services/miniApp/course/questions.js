"use strict";
/**
 * KURS SAVOLLARI — saytdagi dars mavzularidan avtomatik va saytdagi
 * testlardan (qo'lda yozilgan) olinadi.
 *
 * ⚠️ AI ISHLATILMAYDI va raqam/modda TO'QILMAYDI: har bir savolning to'g'ri
 * javobi mavzuning O'Z matnidan olinadi (misol → mavzu, asosiy xulosa,
 * ogohlantirish). Shu sabab to'g'ri javob doim haqiqiy. Chalg'ituvchi
 * variantlar SHU kursdan, lekin so'zlari kesishmaydigan mavzulardan va uzunligi
 * yaqin qilib tanlanadi (quizDistractors.js) — aks holda bir-biriga
 * yaqin ikki mavzu (umumiy va batafsil dars) ikkita "to'g'ri" javob berardi.
 */
const { tokensOf, overlap, pickTexts, selfContained } = require("../../quizDistractors");

function seeded(seed) {
  let h = 2166136261;
  for (const c of String(seed)) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => ((h = Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296;
}

const short = (s, n = 180) => (s.length > n ? `${s.slice(0, n).replace(/\s+\S*$/, "")}…` : s);
const far = (sec) => (o) => o.uid !== sec.uid && !o.generic && o.heading !== sec.heading && overlap(o.tok, sec.tok) < 0.12;

/** Uchta chalg'ituvchi: avval shu kursdan, yetmasa boshqa kurslardan. `[matn, manba mavzu]`. */
function wrongFor(sec, right, pools, textsOf, seed) {
  const r = seeded(seed);
  const pick = (pool, n, skip) => {
    const src = new Map();
    for (const o of pool) if (far(sec)(o)) for (const t of textsOf(o)) if (!skip.has(t)) src.set(t, o);
    return pickTexts(right, sec.tok, [...src.keys()], n, r).map((t) => [t, src.get(t)]);
  };
  const own = pick(pools.course, 3, new Set());
  return own.length === 3 ? own : [...own, ...pick(pools.other, 3 - own.length, new Set(own.map((x) => x[0])))];
}

/** Bitta mavzu kartasidan bitta savol. `kind` — "case" | "point" | "warn". */
function fromSection(sec, kind, pools) {
  const kp = sec.keyPoints[0] || "";
  if (kind === "case" && sec.example && !sec.generic) {
    const wrong = wrongFor(sec, sec.heading, pools, (o) => [o.heading], `c:${sec.uid}`);
    if (wrong.length >= 2) {
      return {
        kind, q: "Bu holatning huquqiy mohiyati qaysi mavzuga oid?", text: sec.example,
        options: [
          { t: sec.heading, ok: true, why: `To'g'ri. ${kp}` },
          ...wrong.map(([t]) => ({ t, ok: false, why: `«${t}» — boshqa masala. Bu holatning mohiyati: ${kp}` })),
        ],
      };
    }
  }
  if (kind === "warn" && sec.warning) {
    const right = short(sec.warning);
    const wrong = wrongFor(sec, right, pools, (o) => (o.warning ? [short(o.warning)] : []), `w:${sec.uid}`);
    if (wrong.length >= 2) {
      return {
        kind, q: `Aynan «${sec.heading}» mavzusida qaysi xatodan saqlanish kerak?`,
        options: [
          { t: right, ok: true, why: `To'g'ri. ${kp}` },
          ...wrong.map(([t, o]) => ({ t, ok: false, why: `Bu ogohlantirish boshqa mavzudan — «${o.heading}».` })),
        ],
      };
    }
  }
  const own = sec.keyPoints.filter(selfContained);
  const list = own.length ? own : sec.keyPoints;
  const right = list[Math.floor(seeded(`p:${sec.uid}`)() * list.length)] || kp;
  const wrong = right ? wrongFor(sec, right, pools, (o) => o.keyPoints.filter(selfContained), `p:${sec.uid}`) : [];
  if (!right || wrong.length < 2) return null;
  return {
    kind: "point", q: `Aynan «${sec.heading}» mavzusiga qaysi xulosa tegishli?`,
    options: [
      { t: right, ok: true, why: `To'g'ri — bu mavzuning asosiy xulosasi.${sec.warning ? ` Diqqat: ${short(sec.warning, 140)}` : ""}` },
      ...wrong.map(([t, o]) => ({ t, ok: false, why: `Bu fikr boshqa mavzudan — «${o.heading}».` })),
    ],
  };
}

/** Saytdagi test savoli → mini savol (izoh har bir variantga). */
function fromQuiz(item) {
  const opts = item.options || [];
  const right = opts[item.correct];
  if (opts.length < 3 || right === undefined) return null;
  const why = item.explain || "";
  return {
    kind: "test", q: item.q, text: item.situation || "",
    options: opts.map((t, i) => ({ t, ok: i === item.correct, why: i === item.correct ? `To'g'ri. ${why}` : `Noto'g'ri. To'g'ri javob — «${right}». ${why}` })),
  };
}

/** Test savolini mazmunan eng yaqin darsga biriktiradi (so'zlar kesishmasi). */
function bestLesson(item, lessons) {
  const tok = tokensOf(`${item.q} ${item.options?.[item.correct] || ""} ${item.explain || ""}`);
  let best = null;
  let score = -1;
  for (const l of lessons) {
    const s = overlap(tok, l.tok);
    if (s > score) [best, score] = [l, s];
  }
  return best;
}

module.exports = { tokensOf, fromSection, fromQuiz, bestLesson, seeded };
