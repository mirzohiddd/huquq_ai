"use strict";
/** VAZIYATLAR · Internetdagi huquqlar. Avvalgi 2 vaziyat `situations.js` da. */
const step = require("./sit-step");
const old = require("./situations");
const pick = (id) => old.find((s) => s.id === id);

module.exports = [
  pick("s-gossip"),
  pick("s-bankcall"),
  {
    id: "s-fake-shop", icon: "Store",
    ask: "Instagramdagi do'konga pul o'tkazdim, tovar kelmadi va meni bloklashdi",
    title: "Instagram do'kon g'oyib bo'ldi",
    refs: [{ code: "JK", article: "168" }, { code: "IHQ", article: "12-1" }],
    steps: [
      step("Sahifada arzon krossovka bor, sotuvchi to'liq oldindan to'lov so'rayapti. Sahifada minglab obunachi va maqtov sharhlar ko'p.", "Qaysi belgi sotuvchiga ishonish uchun eng kuchli asos bo'ladi?",
        ["Sotuvchining tekshirsa bo'ladigan nomi, manzili va shikoyat tartibi", "Onlayn savdoda aynan shu ma'lumot shartnomagacha berilishi shart; uni tekshirish mumkin."],
        ["Obunachilar sonining ko'pligi va sahifaning bir necha yil oldin ochilgani", "Sahifa sotib olinishi, obunachi esa sun'iy oshirilishi mumkin."],
        ["Boshqa xaridorlarga jo'natilgan posilkalar chekining suratlari", "Suratni soxtalashtirish yoki boshqa joydan olish oson."],
        ["Sotuvchining pasporti suratini shaxsiy xabarda yuborgani", "O'zganing pasport surati ishlatilishi mumkin."]),
      step("Pul o'tkazildi, sotuvchi bir hafta bahona qilib, keyin bloklab qo'ydi. Sahifada boshqa xaridorlar ham shikoyat qilmoqda.", "Bu holatda firibgarlikni oddiy kechikishdan nima ajratadi?",
        ["Pul olinayotgandayoq tovarni bermaslik niyati va aldov bo'lgani", "Firibgarlik — aldash yo'li bilan mulkni qo'lga kiritish; oddiy kechikishda bunday aldov yo'q."],
        ["Kelishilgan yetkazish muddati o'tib ketgani va javob berilmagani", "Muddat buzilishining o'zi penya va zararga asos, jinoyatga emas."],
        ["Yozma shartnoma tuzilmagani va kassa cheki berilmagani", "Hujjat yo'qligi aldov niyatini o'z-o'zidan isbotlamaydi."],
        ["To'lov shaxsiy karta raqamiga o'tkazilgani", "Shaxsiy karta — tekshiruvga sabab, lekin tarkib belgisi emas."]),
    ],
  },
  {
    id: "s-blackmail", icon: "Lock",
    ask: "Kimdir mening shaxsiy suratlarimni tarqatish bilan qo'rqitib pul talab qilyapti",
    title: "Surat bilan qo'rqitish",
    refs: [{ code: "JK", article: "165" }, { code: "JK", article: "141-3" }],
    steps: [
      step("Notanish akkaunt: «Pul tashlamasang, yalang'och suratingni tarqataman» deb yozdi. Hali hech narsa tarqatmadi, siz ham pul bermadingiz.", "Hozirning o'zida jinoyat bormi?",
        ["Ha — qo'rqitib mulk talab qilishning o'zi yetarli", "Tovlamachilik talab bilan bog'liq; bunday suratni tarqatish bilan qo'rqitish ham alohida taqiqlangan."],
        ["Yo'q — jinoyat pul amalda o'tkazilganda yuzaga keladi", "Pul olinishi shart emas — talab va qo'rqitish yetarli."],
        ["Yo'q — jinoyat surat haqiqatda tarqatilganda yuzaga keladi", "Qonun tarqatish bilan qo'rqitishning o'zini ham jazolaydi."],
        ["Ha — lekin surat sizning roziligingizsiz olingan bo'lsagina", "Surat qanday olingani talab va qo'rqitishni oqlamaydi."]),
      step("U surat aslida soxta — montaj qilinganini tan oldi, ammo baribir pul so'rayapti: «Odamlar ishonadi-ku».", "Suratning soxtaligi nimani o'zgartiradi?",
        ["Sharmanda qiluvchi uydirma bilan qo'rqitish ham tovlamachilikdir", "Qonun sir ma'lumot bilan birga uydirma tarqatish bilan qo'rqitishni ham ko'rsatgan."],
        ["Tovlamachilik yo'qoladi — unga faqat haqiqiy sir kiradi", "Uydirma bilan qo'rqitish ham to'g'ridan-to'g'ri sanalgan."],
        ["Faqat tuhmat qoladi — chunki ma'lumot yolg'on ekan", "Mulk talab qilinayotgani qilmishni tuhmatdan ajratadi."],
        ["Faqat firibgarlik qoladi — chunki u sizni aldamoqchi", "Bu yerda mulk aldov bilan emas, qo'rqitish bilan talab qilinyapti."]),
    ],
  },
  {
    id: "s-data", icon: "Database",
    ask: "Ilova mening shaxsiy ma'lumotlarimni roziligimsiz uchinchi shaxslarga berdi, nima qilaman?",
    title: "Ma'lumotlar sotildi",
    refs: [{ code: "MJK", article: "46-2" }],
    steps: [
      step("Taksi ilovasi raqamingizni reklama kompaniyasiga berdi. Ilova: «Siz ro'yxatdan o'tib, safar uchun rozilik bergansiz», demoqda.", "Ilovaning vaji asoslimi?",
        ["Yo'q — safar uchun rozilik reklamaga uzatishni oqlamaydi", "Rozilik aniq maqsadga beriladi; qonunga xilof berish va uzatish javobgarlikka sabab."],
        ["Ha — bir marta berilgan rozilik barcha maqsadlarga yetarli", "Rozilik cheksiz emas, u maqsad bilan bog'langan."],
        ["Ha — telefon raqami shaxsga doir ma'lumot hisoblanmaydi", "Shaxsni aniqlash imkonini beradigan raqam shaxsga doir ma'lumot."],
        ["Yo'q — lekin faqat ma'lumot pulga sotilgan bo'lsa", "Haq olingan-olinmagani qonunga xilof uzatishni qonuniy qilmaydi."]),
      step("Ilovadan ma'lumotlaringizni o'chirishni so'radingiz. Ular: «Akkauntni o'chirsangiz bo'ldi, bazadagi nusxa bizniki», deyishdi.", "Konstitutsiyaviy huquqingiz nimaga imkon beradi?",
        ["Asossiz qolgan ma'lumotning yo'q qilinishini talab qilishga", "Huquqiy asosi qolmagan ma'lumotni yo'q qilishni talab qilish huquqi kafolatlangan."],
        ["Faqat noto'g'ri ma'lumotning tuzatilishini talab qilishga", "Tuzatishdan tashqari yo'q qilishni talab qilish ham mumkin."],
        ["Faqat ma'lumot kimlarga berilganini so'rab bilishga", "Huquq bilib olish bilan cheklanmaydi."],
        ["Faqat kelgusida yangi ma'lumot yig'ilmasligini so'rashga", "Mavjud nusxa ham huquqiy asosga muhtoj."]),
    ],
  },
];
