"use strict";
/**
 * MINI APP — HAYOTIY VAZIYATLAR. Har vaziyat 2 qadamdan iborat: voqea →
 * qaror → oqibat → keyingi qaror. Aniq raqam yozilmagan (lessonsA.js
 * dagi qoida); havolalar va da'volar bazadagi modda matni bilan tekshirilgan.
 */
const step = require("./sit-step");

module.exports = [
  {
    id: "s-gossip", ask: "Qo'shnim men haqimda tuhmat tarqatdi, nima qilaman?", unit: "online", title: "Qo'shni yolg'on tarqatdi",
    refs: [{ code: "MJK", article: "40" }],
    steps: [
      step("Qo'shningiz mahalla guruhida siz haqingizda «qarzini to'lamay qochib yuradi» deb yozdi. Uning yozishmalaridan bu gapning yolg'onligini oldindan bilgani ko'rinadi.", "Bu harakat tuhmat bo'lishi uchun qaysi holat hal qiluvchi?",
        ["Yozgan odam gapining uydirma ekanini bilgani", "Tuhmat — aynan bila turib yolg'on, sharmanda qiluvchi uydirma tarqatish."],
        ["Xabarni guruhning ko'pchilik a'zosi o'qigani", "O'qiganlar soni tarkib belgisi emas — tarqatish faktining o'zi yetarli."],
        ["Xabar sizga moddiy zarar yetkazgani", "Moddiy zarar tuhmat tarkibi uchun shart qilib qo'yilmagan."],
        ["Xabarda haqoratli so'zlar ishlatilgani", "Sha'nni kamsituvchi so'z — haqorat belgisi; tuhmatda gap uydirma haqida."]),
      step("Qo'shni: «Hazil edi, ustiga-ustak xabarni o'chirib tashladim», dedi. Sizda skrinshot va guvohlar bor.", "Huquqiy jihatdan eng asosli qadam?",
        ["Dalillarni ilova qilib, ichki ishlar organiga ariza berish", "Uydirma tarqatilgan paytda huquqbuzarlik tugagan; o'chirish uni yo'qqa chiqarmaydi."],
        ["Xabar o'chirilgani uchun faqat uzr so'rashni talab qilish", "Keyin o'chirish sodir bo'lgan huquqbuzarlikni bekor qilmaydi."],
        ["Darhol tuhmat uchun jinoiy ish qo'zg'atishni talab qilish", "Oddiy tuhmatda jinoiy javobgarlik avval ma'muriy jazo qo'llanganini talab qiladi."],
        ["Guruhda uning haqiqiy qarzlarini e'lon qilib, javob berish", "Birovning shaxsiy ma'lumotini oshkor qilish o'zingizni javobgar qilishi mumkin."]),
    ],
  },
  {
    id: "s-phone", ask: "Kafolatdagi telefon ta'mirdan qaytmayapti, nima qilaman?", unit: "consumer", title: "Ta'mirdan qaytmagan telefon",
    refs: [{ code: "IHQ", article: "15" }, { code: "IHQ", article: "16" }],
    steps: [
      step("Kafolatdagi telefon buzildi. Do'kon: «Servisga beramiz, muddat telefon servisga yetib borgan kundan boshlanadi», dedi.", "Bepul tuzatish muddati qachondan hisoblanadi?",
        ["Siz tuzatishni talab qilgan paytdan", "Qonun muddatni iste'molchi tegishli talabni qo'ygan paytga bog'laydi."],
        ["Servis telefonni qabul qilib olgan kundan", "Do'kon bilan servis orasidagi yo'l — ularning ichki ishi."],
        ["Servis nuqson borligini tasdiqlagan kundan", "Tekshiruv muddatning boshlanishini surmaydi."],
        ["Do'kon talabingizga yozma rozilik bergan kundan", "Muddat boshlanishi sotuvchining roziligiga bog'liq emas."]),
      step("Qonuniy muddat o'tdi, telefon tuzatilmadi. Do'kon: «Yana kuting yoki o'z hisobingizdan boshqa servisga bering», dedi.", "Qaysi talabni qo'yishga haqlisiz?",
        ["Narxni kamaytirish yoki shartnomani bekor qilib zararni qoplash", "Tuzatish talabi bajarilmasa, qonun aynan shu tanlovni beradi."],
        ["Faqat tuzatish muddatini yozma ravishda uzaytirishni", "Uzaytirish majburiy emas — yangi talab huquqi allaqachon paydo bo'lgan."],
        ["Faqat kafolat muddatini kutilgan kunlarga uzaytirishni", "Kafolat uzayadi, lekin huquqlaringiz shu bilan cheklanmaydi."],
        ["Pulni emas, faqat xuddi shu modeldagi boshqa telefonni", "Shartnomani bekor qilish talabini sotuvchi cheklay olmaydi."]),
    ],
  },
  {
    id: "s-vacation", ask: "Ish beruvchi ta'tilga chiqarmayapti, nima qilaman?", unit: "labor", title: "Ta'tilga chiqarishmayapti",
    refs: [{ code: "MK", article: "217" }, { code: "MK", article: "228" }],
    steps: [
      step("Uchinchi yil ishlayapsiz. Rahbar ta'tilni jadvalda belgilangan oyda bermay: «Jadval — men uchun tavsiya xolos», dedi.", "Ta'tillar jadvali haqida qaysi fikr to'g'ri?",
        ["U ish beruvchi uchun ham, xodim uchun ham majburiy", "Jadval ikki taraf uchun ham majburiy ekani qonunda aytilgan."],
        ["U faqat xodim uchun majburiy, ish beruvchi uni surishi mumkin", "Majburiylik bir taraflama emas."],
        ["U kasaba uyushmasi talab qilgandagina majburiy kuchga kiradi", "Kelishish jadvalni tasdiqlash bosqichiga oid; majburiyligi talabga bog'liq emas."],
        ["U faqat birinchi ish yilidagi ta'tilga nisbatan qo'llanadi", "Aksincha, ikkinchi va keyingi ish yillari ta'tili jadval bilan beriladi."]),
      step("Nihoyat ta'tilga chiqdingiz. Uchinchi kuni rahbar: «Buyruq chiqardim, ertaga ishga qayt», deb yozdi. Siz rozi emassiz.", "Buyruqning kuchi qanday?",
        ["Roziligingiz bo'lmasa, ta'tildan chaqirib olish mumkin emas", "Chaqirib olishga faqat xodimning roziligi bilan yo'l qo'yiladi."],
        ["Ish zarurati asoslansa, roziligingiz talab qilinmaydi", "Ish zarurati xodim roziligining o'rnini bosmaydi."],
        ["Qolgan kunlar puli to'lansa, qaytishingiz shart", "Pul to'lash rozilik shartini bekor qilmaydi."],
        ["Kasaba uyushmasi rozi bo'lsa, qaytishingiz shart", "Rozilikni xodimning o'zi beradi."]),
    ],
  },
  {
    id: "s-accident", ask: "Avtohalokatdan keyin aybdor zararni to'lamayapti", unit: "online", title: "Kichik avtohalokat",
    refs: [{ code: "MJK", article: "137" }, { code: "FK2", article: "1003" }],
    steps: [
      step("Turgan mashinangizga orqadan urildi. Haydovchi telefon raqamini yozib berdi-yu, hodisani rasmiylashtirmay, joyidan haydab ketdi.", "Uning ketib qolishi qanday baholanadi?",
        ["Qoidani buzib hodisa joyidan ketish — alohida huquqbuzarlik", "Raqam qoldirish rasmiylashtirish o'rnini bosmaydi."],
        ["Raqam qoldirgani uchun javobgarlik istisno etiladi", "Aloqa ma'lumotini qoldirish belgilangan qoidalarni bajarish degani emas."],
        ["Tan jarohati bo'lmagani uchun faqat fuqarolik nizosi bor", "Jarohatsiz ham ketib qolish javobgarlikka sabab; jarohat esa uni og'irlashtiradi."],
        ["Zararni to'lasa, huquqbuzarlik bo'lmagan hisoblanadi", "Zararni to'lash ketib qolish faktini yo'qqa chiqarmaydi."]),
      step("Haydovchi topildi. Sudda u: «Pul bermayman, mashinani o'zim tuzattirib beraman», dedi. Siz pul talab qilyapsiz.", "Zararni qoplash usulini kim belgilaydi?",
        ["Sud — ish holatlariga qarab: aslicha qoplash yoki pul", "Sud holatga qarab ikki usuldan birini yuklaydi."],
        ["Faqat jabrlanuvchi — u tanlagan usul sud uchun majburiy", "Talab muhim, lekin qonun sudga ish holatlarini baholashni topshirgan."],
        ["Faqat javobgar — u arzonroq usulni tanlashga haqli", "Javobgarga bunday tanlov huquqi berilmagan."],
        ["Hech kim — qonun faqat pul bilan qoplashga ruxsat beradi", "Qonun ashyoni tuzatish yoki o'rniga ashyo berishni ham biladi."]),
    ],
  },
  {
    id: "s-bankcall", ask: "Firibgarlar telefon qilib karta kodimni bilib olishdi, pul yechildi", unit: "online", title: "«Bank xodimi» qo'ng'irog'i",
    refs: [{ code: "JK", article: "168" }],
    steps: [
      step("«Bank xavfsizligi»dan qo'ng'iroq: ismingiz va oxirgi xaridingizni aniq aytib, «shubhali o'tkazmani bekor qilish uchun» SMS kodni so'rashdi.", "Qaysi harakat xavfni haqiqatan kamaytiradi?",
        ["Suhbatni tugatib, kartadagi raqam orqali bankka o'zim qo'ng'iroq qilish", "Ma'lumotingizni bilishi uning bank xodimi ekanini isbotlamaydi; mustaqil kanal tekshiradi."],
        ["Kodni aytishdan oldin xodimning ism-sharifi va guvohnoma raqamini yozib olish", "Aytilgan ism va raqamni telefonda tekshirib bo'lmaydi."],
        ["Ekrandagi raqam bankning rasmiy raqamiga mosligini solishtirib, so'ng kodni aytish", "Qo'ng'iroq raqamini soxtalashtirish mumkin; kod hech qachon aytilmaydi."],
        ["Kodni aytmay, ular yuborgan havolada o'tkazmani o'zim bekor qilish", "Havola karta ma'lumotini o'g'irlash uchun bo'lishi mumkin."]),
      step("Onangiz kodni o'zi aytib qo'ydi va pul yechildi. Qarindoshlar: «O'zi ixtiyoriy aytgan, jinoyat yo'q», deyishdi.", "Bu fikrga to'g'ri baho qaysi?",
        ["Aldov ta'sirida aytilgan — bu firibgarlikni istisno etmaydi", "Aldash orqali mulkni qo'lga kiritish — firibgarlik; jabrlanuvchi ko'pincha o'zi topshiradi."],
        ["Qarindoshlar haq — kod ixtiyoriy berilsa, nizo faqat bank bilan", "Aldov ostidagi «ixtiyoriylik» jinoyatni yo'qqa chiqarmaydi."],
        ["Bu o'g'rilik — chunki pul jabrlanuvchi ko'rmagan holda yechilgan", "Mulk aldash yo'li bilan qo'lga kiritilgani asosiy belgi."],
        ["Jinoyat bor, lekin avval bankning rad javobini kutish shart", "Ariza berish bank javobiga bog'liq emas; kechikish pul izini yo'qotadi."]),
    ],
  },
  {
    id: "s-probation", ask: "Sinov muddatida ish haqi to'lanadimi?", unit: "labor", title: "Sinovdan keyin bo'shatishdi",
    refs: [{ code: "MK", article: "131" }, { code: "MK", article: "253" }],
    steps: [
      step("Ikki oylik sinovdan so'ng: «Sinovdan o'tmadingiz, shuning uchun bu davr stajga ham kirmaydi, haqi ham yo'q», deyishdi.", "Qonunga mos xulosa qaysi?",
        ["Ish haqi ham to'lanadi, davr ham stajga kiradi", "Sinovda mehnat qonunchiligi to'liq amal qiladi va davr stajga qo'shiladi."],
        ["Ish haqi to'lanadi, lekin davr stajga kirmaydi", "Qonun sinov davrini stajga, shu jumladan ta'til stajiga kiritadi."],
        ["Davr stajga kiradi, ish haqi esa faqat sinovdan o'tganda beriladi", "Haq bajarilgan ish uchun to'lanadi, sinov natijasi uchun emas."],
        ["Ikkalasi ham shartnomada alohida yozilgan bo'lsagina", "Bu kafolatlar qonundan kelib chiqadi, shartnomaviy ruxsatga bog'liq emas."]),
      step("Ish beruvchi: «Sinovdagilarga maoshni oxirida bir marta beramiz, buyurtmachi bizga to'lagach», dedi.", "Bu tartib qonunga mosmi?",
        ["Yo'q — haq davriy to'lanadi va boshqa to'lovlarga bog'lab qo'yilmaydi", "Qonun davriylikni belgilaydi, boshqa to'lovlarga bog'lashni taqiqlaydi."],
        ["Ha — agar xodim shu tartibga yozma ravishda rozi bo'lgan bo'lsa", "Rozilik qonundan past kafolatni qonuniy qilmaydi."],
        ["Ha — sinov davrida to'lov davriyligi talabi qo'llanmaydi", "Sinov davrida ham qonunchilik to'liq amal qiladi."],
        ["Yo'q, lekin faqat buyurtmachi pulni kechiktirgan taqdirda", "Buyurtmachi to'lovi umuman ahamiyatga ega emas."]),
    ],
  },
  {
    id: "s-wrongitem", ask: "Buyurtma qilganim emas, boshqa narsa keldi", unit: "consumer", title: "Boshqa tovar keldi",
    refs: [{ code: "IHQ", article: "28-1" }, { code: "IHQ", article: "13" }],
    steps: [
      step("Onlayn do'kondan olingan sumka choki yirtiq chiqdi. Do'kon: «Qaytaring, lekin jo'natish xarajati sizdan», dedi.", "Qaytarish xarajatini kim ko'taradi?",
        ["Sotuvchi — axborot tizimi orqali savdoda bu uning zimmasida", "Qonun qaytarish bilan bog'liq barcha xarajatni sotuvchiga yuklaydi."],
        ["Xaridor — tovarni qaytarish uning tashabbusi bo'lgani uchun", "Tashabbus kimdanligi xarajatni xaridorga o'tkazmaydi."],
        ["Teng — agar shartnomada boshqacha yozilmagan bo'lsa", "Bunday teng bo'lish qoidasi yo'q."],
        ["Kuryer xizmati — nuqson yetkazishda chiqqan bo'lishi mumkin", "Iste'molchi oldida sotuvchi javob beradi; kuryer bilan hisob uning ishi."]),
      step("Do'kon: «Faqat boshqa sumkaga almashtiramiz, pul qaytarish bizda yo'q», dedi. Siz pulni xohlaysiz.", "Kim haq?",
        ["Siz — talab turini nuqsonli tovar olgan iste'molchi tanlaydi", "Qonun talabni iste'molchining xohishiga qoldirgan."],
        ["Do'kon — nuqsonda birinchi navbatda almashtirish taklif qilinadi", "Bunday majburiy navbat belgilanmagan."],
        ["Do'kon — agar pul qaytmasligi saytda oldindan e'lon qilingan bo'lsa", "Huquqni cheklovchi va qonunga zid shart haqiqiy emas."],
        ["Siz — lekin faqat do'konda o'xshash sumka qolmagan taqdirda", "Pul talabi omborda tovar bor-yo'qligiga bog'lanmagan."]),
    ],
  },
];
