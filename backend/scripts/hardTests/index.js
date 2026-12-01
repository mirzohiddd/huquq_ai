"use strict";
/** Oddiy (mavzuli) 10 ta testning qiyin savollari — seedHardTests.js yozadi. */
const arrange = require("./arrange");

const FILES = [
  "labor", "family", "inheritance", "consumer", "criminal",
  "land", "constitution", "civil", "admin", "court",
];

module.exports = FILES.map((f, i) => {
  const t = require(`./${f}`);
  return { ...t, questions: arrange(t.questions, i * 5) };
});
