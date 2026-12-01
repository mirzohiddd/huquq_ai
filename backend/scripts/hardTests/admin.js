"use strict";
const q = require("./q");

// Ma'muriy javobgarlik — MJtK moddalari matni bilan tekshirilgan.
module.exports = {
  title: "Ma'muriy javobgarlik",
  questions: [
    q("Haqoratlangan Saida ariza bermadi, lekin profilaktika inspektori o'zi bayonnoma tuzib, ish boshladi. Saida voyaga yetgan, hech kimga qaram emas. Ishning taqdiri qanday?",
      ["Tugatilishi lozim — jabrlanuvchining arizasi yo'q", "Davom etadi — mansabdor huquqbuzarlikni o'zi aniqlagan", "Davom etadi — haqorat har doim jamoat tartibini buzadi", "Tugatiladi — haqorat faqat jinoyat ishi sifatida ko'riladi"],
      "Haqorat kabi ishlar jabrlanuvchining arizasiga ko'ra yuritiladi, ariza bo'lmasa ish tugatiladi. Istisno — jabrlanuvchi nochor, voyaga yetmagan, qaram bo'lib, o'zini himoya qila olmaydigan holatlar."),
    q("Sudda Botir aybiga iqror bo'ldi, jabrlanuvchi bilan yarashdi, zararni qopladi. Ammo bir yil ichida xuddi shu huquqbuzarlikni takroran sodir etgani aniqlandi. Yarashuv asosida ozod qilinadimi?",
      ["Yo'q — takroriylik yarashuv bilan ozod qilishni istisno etadi", "Ha — uchala shart bajarilgan, takroriylik ahamiyatsiz", "Ha — lekin jarimaning yarmi baribir undiriladi", "Yo'q — ma'muriy ishda yarashuv instituti mavjud emas"],
      "Yarashuv asosida ozod qilish uchun iqrorlik, yarashish va zararni bartaraf etish kerak. Ammo shu huquqbuzarlikni bir yil ichida takroran sodir etgan shaxsga bu qo'llanmaydi."),
    q("Harakatda alomatlar ma'muriy huquqbuzarlikka ham, jinoyatga ham mos keladi. Mansabdor «yengilroq bo'lsin» deb ma'muriy jazo qo'llamoqchi. Qonunning yondashuvi qanday?",
      ["Ma'muriy javobgarlik qilmish jinoyat bo'lmagandagina qo'llanadi", "Ikkala javobgarlik bir vaqtda qo'llanib, jazolar qo'shiladi", "Tanlov mansabdorda, u shaxsga yengilrog'ini qo'llashi mumkin", "Avval ma'muriy, natija bermasa, jinoiy javobgarlik qo'llanadi"],
      "Ma'muriy javobgarlik huquqbuzarlik o'z xususiyatiga ko'ra jinoiy javobgarlikka sabab bo'lmagan taqdirdagina amalga oshiriladi; shu fakt bo'yicha jinoyat ishi qo'zg'atilsa, ma'muriy ish yuritilmaydi."),
    q("Ishni ko'rib chiqish joyi va vaqti haqida xabar qilingan Farhod kelmadi, kechiktirishni ham so'ramadi. Uning qilmishi uchun ma'muriy qamoq nazarda tutilgan. Ish uning ishtirokisiz ko'riladimi?",
      ["Yo'q — qamoq nazarda tutilsa, ishtiroki shart", "Ha — xabardor qilingani va iltimos yo'qligi yetarli", "Ha — agar advokati sudda ishtirok etayotgan bo'lsa", "Yo'q — ma'muriy ish hech qachon shaxssiz ko'rilmaydi"],
      "Umumiy qoida: xabardor qilingan va kechiktirish so'ramagan bo'lsa, ish shaxssiz ko'riladi. Ammo qamoq, musodara yoki haq to'lab olib qo'yish nazarda tutilsa, uning ishtiroki SHART."),
    q("Fuqaro joyida solingan kichik jarimaga e'tiroz bildirdi. Inspektor: «Summa kam, bayonnoma tuzilmaydi, to'lang», deydi. Qilmish yo'l harakatiga aloqador emas. Inspektor nima qilishi kerak?",
      ["E'tiroz bo'lgani uchun bayonnoma tuzishi", "Kvitansiya yozib, e'tirozni keyin ko'rib chiqishi", "Ogohlantirish berib, ishni tugatishi", "Guvohlar imzosi bilan jarimani undirishi"],
      "Bayonnomasiz tartib faqat fuqaro huquqbuzarlik faktiga e'tiroz bildirmasa va jarima belgilangan chegaradan oshmasa qo'llanadi. Jarimaga e'tiroz bildirilsa, bayonnoma tuziladi."),
    q("Tezlikni oshirish avtomatik kamera bilan qayd etildi. Haydovchi: «Bayonnoma tuzilmagan, demak jarima noqonuniy», deydi. Uning dalili qanday baholanadi?",
      ["Asossiz — avtomatik qayd etishda bayonnoma tuzilmaydi", "Asosli — yo'l harakatida bayonnoma har doim tuziladi", "Asosli — bayonnoma o'rnini faqat guvohlar bosa oladi", "Asossiz — bayonnoma faqat baxtsiz hodisada tuziladi"],
      "Yo'l harakati qoidabuzarligida bayonnoma tuziladi, ammo maxsus avtomatlashtirilgan foto-video vositalar qayd etgan holat bundan mustasno."),
    q("Shaxs jinoyat ishi bo'yicha tekshirildi, ish tugatildi, lekin ma'muriy huquqbuzarlik alomati topildi. Organ bir qarorni shu zahoti emas, ancha keyin chiqardi. Qaysi ikki muddat birga tekshiriladi?",
      ["Ish tugatilgandan hisoblanadigani va umumiy jazo muddati", "Faqat umumiy muddat, u jinoyat ishi bilan qayta boshlanadi", "Faqat jinoyat ishi tugatilgan kundan boshlanadigan muddat", "Jinoiy javobgarlikka tortish muddati va shikoyat muddati"],
      "Jinoyat ishi rad etilsa yoki tugatilsa, ma'muriy jazo shu qarordan keyingi qisqa muddatda va faqat umumiy jazo muddati o'tmagan bo'lsa qo'llanishi mumkin. Umumiy muddat yangidan boshlanmaydi."),
    q("Bir shaxs ikki huquqbuzarlik qildi, ikkala ish bir vaqtda bitta organda ko'rilmoqda. Har biri uchun alohida jarima sanksiyasi bor. Uzil-kesil jazo qanday belgilanadi?",
      ["Og'irroq jazoni nazarda tutgan sanksiya doirasida", "Ikkala sanksiyaning eng yuqori chegarasi qo'shilib", "Yengilroq jazoni nazarda tutgan sanksiya doirasida", "Ikkala sanksiyaning o'rtachasi olinib"],
      "Bir necha huquqbuzarlik ishi bir vaqtda ayni bir organda ko'rilsa, uzil-kesil jazo og'irroq jazoni nazarda tutuvchi sanksiya doirasida qo'llanadi."),
    q("Inspektor qilmish kam ahamiyatli degan xulosaga keldi va shaxsni o'zi javobgarlikdan ozod qilib, ogohlantirmoqchi. U sudya emas. Vakolat masalasi qanday hal qilinadi?",
      ["Ozod qilish masalasini sud hal etadi, ish unga yuboriladi", "Inspektor o'zi ozod qila oladi, chunki ishni u yuritmoqda", "Ozod qilish uchun yuqori turuvchi mansabdor ruxsati yetarli", "Kam ahamiyatlilik bo'lsa, ish sudsiz, o'z-o'zidan tugaydi"],
      "Kam ahamiyatlilik bo'yicha ogohlantirish bilan ozod qilish vakolati SUDda. Boshqa organ shunday xulosaga kelsa, ishni belgilangan tartibda sudga yuboradi."),
    q("Qaror chiqqach, fuqaro: «Qaror shikoyat muddati tugagandan keyingina kuchga kiradi, shikoyat uchun esa davlat boji to'layman», deb o'yladi. Uning fikrlaridan qaysi biri to'g'ri?",
      ["Hech biri", "Faqat kuchga kirish haqidagisi", "Faqat davlat boji haqidagisi", "Ikkalasi ham"],
      "Ma'muriy ish bo'yicha qaror darhol e'lon qilinadi va chiqarilgan paytdan qonuniy kuchga kiradi. Qaror ustidan shikoyat bergan shaxs esa davlat bojidan ozod etiladi."),
  ],
};
