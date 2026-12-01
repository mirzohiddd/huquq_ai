"use strict";
/**
 * Vaziyat qadami: 4 ta ishonarli variant, BIRINCHISI doim to'g'ri
 * (ko'rinish tartibini `optionView` aralashtiradi). Har variant — [matn, izoh].
 */
module.exports = (text, q, ...opts) => ({
  text,
  q,
  options: opts.map(([t, why], i) => ({ t, ok: i === 0, why: `${i === 0 ? "To'g'ri" : "Xato"}. ${why}` })),
});
