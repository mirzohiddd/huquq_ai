"use strict";
const q = require("./q");

// Sudga murojaat — FPK moddalari matni bilan tekshirilgan.
module.exports = {
  title: "Sudga murojaat va hujjatlar",
  questions: [
    q("Da'vogar Buxoroda, javobgar Toshkentda yashaydi. Nizo — Samarqanddagi uyga bo'lgan mulk huquqi. Taraflar shartnomada «barcha nizolar Buxoro sudida» deb yozgan. Ish qayerda ko'riladi?",
      ["Samarqandda", "Buxoroda", "Toshkentda", "Da'vogar tanlagan joyda"],
      "Imoratga bo'lgan huquq haqidagi da'volar imorat joylashgan yerdagi sudga tegishli va bu alohida sudlovni taraflar kelishuv bilan o'zgartira olmaydi."),
    q("Ona voyaga yetmagan bolasi uchun aliment so'ramoqda, ota uni tan olmaydi va otalik belgilanmagan. U sud buyrug'i so'radi. Sudya qanday yo'l tutadi?",
      ["Buyruq arizasini rad etadi, da'vo tartibi ochiq qoladi", "Buyruq beradi, aliment har doim nizosiz talab hisoblanadi", "Buyruq beradi va otalikni shu buyruqning o'zida belgilaydi", "Arizani rad etadi va shu talab bilan qayta murojaatni taqiqlaydi"],
      "Aliment bo'yicha buyruq faqat otalikni belgilash yoki uchinchi shaxslarni jalb etish bilan bog'liq bo'lmasa beriladi. Rad etish da'vo qo'zg'atishga to'sqinlik qilmaydi."),
    q("Qarzdor sud buyrug'i nusxasini olib, o'z vaqtida «qarzni tan olmayman» deb e'tiroz yubordi, biroq hech qanday dalil ilova qilmadi. Sudya nima qiladi?",
      ["Buyruqni bekor qilib, da'vo tartibini tushuntiradi", "Dalil yo'qligi uchun e'tirozni rad etadi", "Taraflarni chaqirib, sud majlisida e'tirozni tekshiradi", "Buyruqni o'zgartirib, summani qisqartiradi"],
      "Qarzdor belgilangan muddatda talabga qarshi e'tiroz yuborsa, sudya buyruqni bekor qiladi va talab da'vo tartibida qo'yilishi mumkinligini tushuntiradi. E'tirozning asosliligi bu bosqichda isbotlanmaydi."),
    q("Vakilning ishonchnomasida «sudda barcha ishlarni yuritish» deb yozilgan, xolos. Majlisda u da'vodan qisman voz kechdi va kelishuv bitimini imzoladi. Bu harakatlar kuchga egami?",
      ["Yo'q — bu vakolatlar ishonchnomada maxsus yozilishi kerak", "Ha — «barcha ishlar» iborasi ularni ham qamrab oladi", "Voz kechish kuchga ega, kelishuv bitimi esa yo'q", "Ha — agar vakil advokat bo'lsa, maxsus yozuv shart emas"],
      "Talablardan voz kechish, ularni o'zgartirish, tan olish, kelishuv tuzish, shikoyat qilish, pulni olish kabi vakolatlar ishonchnomada MAXSUS ko'rsatilishi kerak."),
    q("Birinchi ishda da'vogar talabidan voz kechdi va sud ishni tugatdi. Ikkinchi ishda taraflar ikki marta kelmagani uchun ariza ko'rmasdan qoldirildi. Qaysi ish bo'yicha xuddi shu da'vo bilan qayta murojaat mumkin?",
      ["Faqat ikkinchisi bo'yicha", "Faqat birinchisi bo'yicha", "Ikkalasi bo'yicha ham", "Hech biri bo'yicha"],
      "Ish yuritish TUGATILSA, o'sha taraflar, predmet va asos bo'yicha qayta murojaatga yo'l qo'yilmaydi. KO'RMASDAN QOLDIRILGANDA esa sabab bartaraf etilgach qayta murojaat mumkin."),
    q("Javobgar uyini sotib yuborishi mumkin. Da'vogar da'voni ta'minlashni so'radi. Sudya: «Avval javobgarni xabardor qilib, fikrini so'rayman», dedi. Qonuniy tartib qanday?",
      ["Ariza tushgan kuni, javobgarni xabardor qilmasdan hal qilinadi", "Javobgar xabardor qilinib, uning yozma e'tirozi kutiladi", "Faqat birinchi sud majlisida, ikki taraf ishtirokida hal qilinadi", "Faqat hal qiluv qarori chiqqandan keyin ko'rib chiqiladi"],
      "Da'voni ta'minlash arizasi tushgan kuniyoq javobgar va boshqalar xabardor qilinmasdan hal etiladi. Ta'minlashga protsessning istalgan bosqichida yo'l qo'yiladi."),
    q("Jinoyat ishi bo'yicha hukm kuchga kirgan: Davron mashinani urib yuborgani isbotlangan. Jabrlanuvchi fuqarolik sudida zarar MIQDORINI talab qildi. Hukm sud uchun nimalarda majburiy?",
      ["Harakat sodir etilgani va uni kim qilganida", "Zarar miqdorida ham, aybdor shaxsda ham", "Hech narsada — hamma holat qaytadan isbotlanadi", "Faqat zarar miqdorida, qolgani isbotlanadi"],
      "Kuchga kirgan hukm fuqarolik ishida faqat harakatlar sodir etilgan-etilmagani va ularni shu shaxs sodir etgan-etmagani masalasida majburiy. Zarar miqdori alohida isbotlanadi."),
    q("Qonun yozma shaklni talab qiladigan holatni da'vogar uch guvoh bilan isbotlamoqchi. Guvohlar ishonchli va holatga bevosita aloqador. Ularning ko'rsatuvida qaysi xossa yetishmaydi?",
      ["Maqbullik", "Aloqadorlik", "Ishonchlilik", "Yetarlilik"],
      "Qonunga ko'ra muayyan vosita bilan isbotlanishi shart bo'lgan holat boshqa vosita bilan tasdiqlana olmaydi — bu dalilning MAQBULLIGI qoidasi."),
    q("Sud da'vo talabini qisman qanoatlantirdi. Da'vogar sud xarajatlarining hammasini javobgardan undirishni so'radi, javobgar esa o'z xarajatlarini. Sud ularni qanday taqsimlaydi?",
      ["Ikkala tarafga ham qanoatlantirilgan va rad etilgan qismga mutanosib", "Hammasini javobgarga, chunki qaror asosan da'vogar foydasiga", "Teng yarmidan, chunki talab to'liq qanoatlantirilmagan", "Har bir taraf o'z xarajatini o'zi ko'taradi"],
      "Talab qisman qanoatlantirilsa, xarajatlar da'vogarga qanoatlantirilgan qismga, javobgarga esa rad etilgan qismga mutanosib undirib beriladi."),
    q("Da'vogar sudga murojaat qilgach, javobgar qarzni ixtiyoriy to'lab: «Endi sud yo'q, xarajatni da'vogar ko'taradi», dedi. Boshqa ishda esa da'vogar sababsiz da'vosidan voz kechdi. Xarajatlar kimda qoladi?",
      ["Birinchisida javobgarda, ikkinchisida da'vogarda", "Ikkalasida ham da'vogarda", "Birinchisida da'vogarda, ikkinchisida javobgarda", "Ikkalasida ham taraflar o'rtasida teng"],
      "Talab murojaatdan keyin ixtiyoriy qanoatlantirilsa, sud xarajatlari javobgar zimmasiga yuklanadi. Da'vogar talabidan voz kechsa, uning xarajatlarini javobgar qoplamaydi."),
  ],
};
