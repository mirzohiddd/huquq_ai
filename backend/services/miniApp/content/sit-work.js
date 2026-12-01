"use strict";
/** VAZIYATLAR · Birinchi ish. Avvalgi 2 vaziyat `situations.js` da. */
const step = require("./sit-step");
const old = require("./situations");
const pick = (id) => old.find((s) => s.id === id);

module.exports = [
  pick("s-probation"),
  pick("s-vacation"),
  {
    id: "s-no-contract", icon: "FileX",
    ask: "Ish beruvchi meni mehnat shartnomasisiz, rasmiylashtirmasdan ishlatyapti, nima qilaman?",
    title: "Shartnomasiz ish",
    refs: [{ code: "MK", article: "106" }, { code: "MK", article: "127" }],
    steps: [
      step("Kafe egasi buyruq chiqardi-yu, shartnoma imzolatmadi: «Buyruq bor, shartnoma ortiqcha», dedi.", "Shartnoma va buyruq munosabati qanday?",
        ["Buyruqqa shartnoma asos bo'ladi va mazmuni unga mos kelishi kerak", "Buyruq chiqarish uchun xodim bilan tuzilgan shartnoma asos bo'ladi."],
        ["Buyruq shartnomaning o'rnini bosadi, agar xodim u bilan tanishgan bo'lsa", "Tanishish yozma shartnoma o'rnini bosmaydi."],
        ["Shartnoma faqat sinov muddati tugagandan keyin, buyruq asosida tuziladi", "Ketma-ketlik teskari: avval shartnoma."],
        ["Ikkalasidan bittasi yetarli — tanlov ish beruvchi ixtiyorida qoladi", "Qonun ikkalasini ham talab qiladi."]),
      step("Nihoyat shartnoma bitta nusxada imzolandi. Ega: «Nusxa menda saqlanadi, senga surati yetadi», dedi.", "Qonun talabi qanday?",
        ["Kamida ikki imzolangan nusxa bo'lib, biri xodimga beriladi", "Nusxalar bir xil kuchga ega va biri xodimda qoladi."],
        ["Bitta nusxa yetarli, xodim undan ko'chirma olishi mumkin", "Ko'chirma teng kuchli nusxa o'rnini bosmaydi."],
        ["Xodimga nusxa faqat uning yozma arizasi bo'lsa beriladi", "Nusxa berish arizaga bog'lanmagan."],
        ["Xodimga nusxa faqat u ishdan bo'shayotganda topshiriladi", "Nusxa shartnoma tuzilganda beriladi."]),
    ],
  },
  {
    id: "s-minor", icon: "Sparkles",
    ask: "Necha yoshdan ishga kirish mumkin va o'smirlar uchun qanday cheklovlar bor?",
    title: "Yozgi ish o'smir uchun",
    refs: [{ code: "MK", article: "118" }, { code: "MK", article: "417" }],
    steps: [
      step("15 yoshli maktab o'quvchisi yozda do'konda yengil ishda ishlamoqchi. Otasi yozma rozi, onasi esa xabarsiz.", "Ota-ona roziligi bo'yicha qaysi fikr to'g'ri?",
        ["Ota-onadan birining yozma roziligi yetarli", "O'quvchining bo'sh vaqtdagi yengil ishi uchun ota-onadan birining yozma roziligi yetadi."],
        ["Ota-onaning ikkisi ham rozi bo'lishi shart", "Ikkala rozilik ijodiy va sport faoliyatidagi yoshi kichikroqlarga oid."],
        ["Og'zaki rozilik ham yetarli hisoblanadi", "Rozilik yozma bo'lishi kerak."],
        ["Rozilik o'rniga vasiylik organi ruxsati kerak", "Bu holatda bunday ruxsat talab qilinmagan."]),
      step("Do'kon egasi o'smirni bayram kuni ishga chiqardi: «Ikki barobar to'layman, o'zi ham, otasi ham yozma rozi».", "Bu qonuniymi?",
        ["Yo'q — rozilik ham, qo'shimcha haq ham taqiqni yo'qotmaydi", "Voyaga yetmagan xodimni bayram kuni ishga jalb qilish taqiqlangan."],
        ["Ha — o'smir va ota-ona yozma rozilik bergani uchun", "Taqiq rozilikka bog'liq emas."],
        ["Ha — haq oshirilgan miqdorda to'lanayotgani uchun", "Haq miqdori taqiqni bekor qilmaydi."],
        ["Yo'q — lekin kunduzi va qisqa vaqtga bo'lsa, mumkin", "Bayram kuniga umumiy taqiq, vaqti ahamiyatsiz."]),
    ],
  },
  {
    id: "s-study-work", icon: "BookOpen",
    ask: "Ishlab turib o'qiyotgan talabaga imtihon sessiyasi uchun ta'til beriladimi?",
    title: "Ish va sessiya",
    refs: [{ code: "MK", article: "386" }, { code: "MK", article: "383" }],
    steps: [
      step("Siz bir vaqtda ikki universitetda sirtqi o'qiysiz va ikkala sessiyaga ham o'quv ta'tili so'radingiz.", "Kafolat qanday beriladi?",
        ["Faqat bittasi bo'yicha, uni siz tanlaysiz", "Kafolat faqat bitta ta'lim tashkiloti bo'yicha, xodimning tanloviga ko'ra."],
        ["Ikkalasi bo'yicha ham to'liq beriladi", "Qonun bitta tashkilot bilan cheklagan."],
        ["Faqat bittasi bo'yicha, uni ish beruvchi tanlaydi", "Tanlov xodimniki."],
        ["Ikkalasida o'qilgani uchun umuman berilmaydi", "Huquq yo'qolmaydi, faqat bittasiga bog'lanadi."]),
      step("O'quv ta'tilidan qaytganingizda kadrlar bo'limi: «Bu davr ish stajiga kirmaydi», dedi.", "Qaysi javob qonunga mos?",
        ["O'quv ta'tili ish stajiga qo'shib hisoblanadi", "Qonunda o'quv ta'tili stajga qo'shilishi aytilgan."],
        ["U faqat haqsiz berilgan bo'lsa stajga kiradi", "Bunday shart yo'q; bu ta'til haq saqlangan holda beriladi."],
        ["U faqat imtihonlar topshirilsa stajga kiradi", "Imtihon natijasi staj hisobiga ta'sir qilmaydi."],
        ["U faqat ish beruvchi roziligi bilan stajga kiradi", "Staj hisobi ish beruvchi ixtiyorida emas."]),
    ],
  },
];
