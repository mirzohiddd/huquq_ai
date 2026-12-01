"use strict";
/** VAZIYATLAR · Xarid va kafolat. Avvalgi 2 vaziyat `situations.js` da. */
const step = require("./sit-step");
const old = require("./situations");
const pick = (id) => old.find((s) => s.id === id);

module.exports = [
  pick("s-phone"),
  pick("s-wrongitem"),
  {
    id: "s-late-delivery", icon: "Truck",
    ask: "Oldindan to'lagan tovarimni sotuvchi kelishilgan muddatda yetkazmadi, nima qilaman?",
    title: "Yetkazish kechikdi",
    refs: [{ code: "IHQ", article: "12-1" }],
    steps: [
      step("Divan kechikib keldi. Sotuvchi penyani to'ladi va: «Penya to'landi, endi boshqa zarar talab qila olmaysiz», dedi. Siz kechikish sababli vaqtincha karavot ijaraga olgansiz.", "Ijara xarajatini talab qila olasizmi?",
        ["Ha — penya zararni qoplashdan ozod qilmaydi", "Qonun penya to'langanda ham zararni qoplash majburiyatini saqlaydi."],
        ["Yo'q — penya zararning o'rnini to'liq bosadi", "Penya zarar o'rniga emas, unga qo'shimcha."],
        ["Ha — lekin faqat penyadan voz kechsangiz", "Ular orasidan tanlash talab qilinmaydi."],
        ["Yo'q — tovarni qabul qilgach, talab huquqi tugaydi", "Qabul qilish zararni talab qilish huquqini yo'qotmaydi."]),
      step("Boshqa do'kon shartnomasida penya qonundagidan ancha kam yozilgan, siz esa imzolagansiz.", "Bu shart amal qiladimi?",
        ["Yo'q — penya qonundagi miqdordan kam belgilanmaydi", "Shartnoma va savdo qoidalarida penyani qonundagidan kamaytirish mumkin emas."],
        ["Ha — miqdorni taraflar erkin kelishadi", "Bu yerda erkinlik iste'molchi foydasiga cheklangan."],
        ["Ha — agar xaridor shart bilan imzo ostida tanishgan bo'lsa", "Imzo qonunga zid shartni haqiqiy qilmaydi."],
        ["Yo'q — kam penya sababli butun shartnoma haqiqiy emas", "Haqiqiy bo'lmaydigani — shartning o'zi, butun shartnoma emas."]),
    ],
  },
  {
    id: "s-price", icon: "Receipt",
    ask: "Sotuvchi tovar haqida noto'g'ri ma'lumot berdi, men aldanib oldim, nima qilaman?",
    title: "«Original» deb sotishdi",
    refs: [{ code: "IHQ", article: "6" }, { code: "IHQ", article: "7" }],
    steps: [
      step("«Suv o'tkazmaydi» deb sotilgan soatga suv kirdi. Sotuvchi: «Soatsoz emassiz-ku, lekin texnik belgisiga qarab o'zingiz bilishingiz kerak edi», dedi.", "Xaridorning maxsus bilimi haqida qonun nimadan kelib chiqadi?",
        ["Iste'molchida tovar xossalari haqida maxsus bilim yo'q deb faraz qilinadi", "Talablar aynan shu taxminga asosan ko'riladi."],
        ["Iste'molchi texnik belgilarni bilishi shart deb faraz qilinadi", "Qonun teskari taxminni belgilagan."],
        ["Bilim darajasini har safar iste'molchining o'zi isbotlaydi", "Taxmin iste'molchi foydasiga, isbot talab qilinmaydi."],
        ["Bilim faqat qimmat tovarlar uchun hisobga olinadi", "Narx bo'yicha bunday farq yo'q."]),
      step("Noto'g'ri ma'lumot sababli kerakli xossasi yo'q soat olganingiz aniqlandi. Sotuvchi: «Avval to'g'ri yo'riqnoma beraman, yechim shu», demoqda.", "Qaysi talab asosli?",
        ["Shartnomani bekor qilib, zararni qoplash", "Zarur xossasi yo'q tovar olingan bo'lsa, darhol shu talab qo'yiladi."],
        ["Avval yangi yo'riqnomani kutish, keyin talab qilish", "Ma'lumotni kutish — foydalana olmaslik holatiga xos, bu yerda shart emas."],
        ["Faqat narxning bir qismini qaytarish", "Huquq narxni kamaytirish bilan cheklanmaydi."],
        ["Faqat sotuvchiga jarima qo'llashni so'rash", "Jarima iste'molchining o'z talabini almashtirmaydi."]),
    ],
  },
  {
    id: "s-no-return", icon: "BadgeAlert",
    ask: "Do'konda «sotilgan tovar qaytarilmaydi» degan yozuv bor, bu qonuniymi?",
    title: "«Tovar qaytarilmaydi»",
    refs: [{ code: "IHQ", article: "21" }, { code: "IHQ", article: "14" }],
    steps: [
      step("Siz imzolagan chekda: «Nuqsonli tovar ham qaytarilmaydi» deb yozilgan. Dazmol birinchi kuni ishlamadi.", "Imzolangan shartning taqdiri qanday?",
        ["Shart haqiqiy emas, undan kelgan zarar ham qoplanadi", "Huquqni cheklovchi shart haqiqiy emas; qo'llanishidan kelgan zararni sotuvchi qoplaydi."],
        ["Shart haqiqiy, chunki xaridor uni imzolagan", "Imzo qonunga zid shartga kuch bermaydi."],
        ["Shart faqat sud uni bekor qilguncha majburiy", "Qonun uni to'g'ridan-to'g'ri haqiqiy emas deb hisoblaydi."],
        ["Shart haqiqiy emas, lekin zarar qoplanmaydi", "Zararni qoplash ham alohida yozilgan."]),
      step("Sotuvchi almashtirishga rozi, ammo aynan shu model yo'q. U: «Qimmatroq modelni olasiz, farqini to'laysiz», deb majburlamoqda.", "Qonunga mos tartib qaysi?",
        ["Boshqa modelga almashtirish faqat sizning roziligingiz bilan", "Boshqa markaga almashtirish iste'molchi roziligi va narxni qayta hisoblash bilan bo'ladi."],
        ["Shu model yo'q bo'lsa, qimmatrog'ini olishga majbursiz", "Majburlash mumkin emas — roziligingiz shart."],
        ["Boshqa model beriladi, narx farqi hech qachon hisoblanmaydi", "Rozilik bo'lsa, narx tegishincha qayta hisoblanadi."],
        ["Model yo'qligi sotuvchini almashtirishdan ozod qiladi", "Qonun bunday holat uchun ham muddat belgilagan."]),
    ],
  },
];
