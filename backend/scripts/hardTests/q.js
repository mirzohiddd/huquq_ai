"use strict";
/**
 * Savol yozish qoidasi: BIRINCHI variant doim to'g'ri — muallif faqat mazmunga
 * qaraydi. To'g'ri javobning haqiqiy o'rnini `arrange.js` teng taqsimlaydi.
 *   q(matn, variantlar, izoh)              — oddiy test
 *   q(vaziyat, savol, variantlar, izoh)    — hayotiy test
 * ⚠️ Matnga modda raqami, muddat, foiz va summa YOZILMAYDI.
 */
module.exports = (...a) =>
  a.length === 4
    ? { situation: a[0], q: a[1], options: a[2], explain: a[3] }
    : { q: a[0], options: a[1], explain: a[2] };
