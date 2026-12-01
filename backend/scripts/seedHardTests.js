"use strict";
/**
 * QIYIN TESTLARNI BAZAGA YOZISH (idempotent, 2026-12-01).
 *
 * Ishlatish: node scripts/seedHardTests.js          — faqat tekshiruv
 *            node scripts/seedHardTests.js --write  — zaxira olib, yozadi
 *
 * ⚠️ Faqat `questions` (va berilgan bo'lsa `desc`) almashadi: ID, sarlavha,
 * tartib va savollar SONI saqlanadi — foydalanuvchi natijalari, bepul tarif
 * chegarasi va savol kalitlari (`quizId:index`) shularga bog'langan.
 * Yozishdan oldin barcha testlar `backups/` ga to'liq nusxalanadi.
 */
require("dotenv").config({ path: require("path").join(__dirname, "../.env") });
const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
const { Quiz } = require("../models");
const HARD = require("./hardTests");
const { validateTests } = require("./hardTests/validate");

function backup(all) {
  const dir = path.join(__dirname, "../backups");
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, `quizzes-${new Date().toISOString().replace(/[:.]/g, "-")}.json`);
  fs.writeFileSync(file, JSON.stringify(all, null, 1));
  if (JSON.parse(fs.readFileSync(file, "utf8")).length !== all.length) throw new Error("zaxira to'liq emas");
  return file;
}

async function main() {
  const write = process.argv.includes("--write");
  console.log("sifat:", validateTests(HARD));
  await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 20000 });
  const all = await Quiz.find().lean();
  // Avval HAMMASI tekshiriladi — yarmi yozilib qolmasin
  const plan = HARD.map((t) => {
    const found = all.filter((x) => x.title === t.title);
    if (found.length !== 1) throw new Error(`"${t.title}": bazada ${found.length} ta`);
    if (found[0].questions.length !== t.questions.length) throw new Error(`"${t.title}": savollar soni ${found[0].questions.length} ≠ ${t.questions.length}`);
    return { id: found[0]._id, set: { questions: t.questions, ...(t.desc ? { desc: t.desc } : {}) }, title: t.title };
  });
  if (write) {
    console.log("zaxira:", backup(all));
    for (const p of plan) {
      await Quiz.updateOne({ _id: p.id }, { $set: p.set }, { runValidators: true });
      console.log("yangilandi ", p.title, `(${p.set.questions.length} savol)`);
    }
  } else console.log(`${plan.length} ta test yozishga tayyor (--write bilan ishga tushiring)`);
  await mongoose.disconnect();
}

main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
