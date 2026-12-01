"use strict";
/**
 * Birinchi (to'g'ri) variantni A/B/C/D o'rinlariga TENG taqsimlaydi.
 * Tartib qat'iy (tasodifsiz) — skript qayta ishlasa ham natija o'zgarmaydi.
 * `start` har testda boshqa: ikki test bir xil javob naqshiga ega bo'lmasin.
 */
const SPOTS = [2, 0, 3, 1, 3, 2, 1, 0, 1, 3, 0, 2, 0, 1, 2, 3];

module.exports = (questions, start = 0) =>
  questions.map(({ options, ...rest }, i) => {
    const [right, ...wrong] = options;
    const at = SPOTS[(start + i) % SPOTS.length];
    const out = [...wrong];
    out.splice(at, 0, right);
    return { ...rest, options: out, correct: at };
  });
