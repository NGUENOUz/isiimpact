// scripts/test-assistant.mjs
// Vérifie la base de connaissances locale de l'assistant WhatsApp :
//   node --experimental-strip-types scripts/test-assistant.mjs
// (ou `npm run test:assistant`)
import {
  TEST_QUESTIONS,
  findDirectAnswer,
  detectServiceInterest,
  normalizeText,
} from "../app/lib/whatsapp/knowledge.ts";

let passed = 0;
let failed = 0;

console.log("\n=== Questions / réponses directes ===");

for (const item of TEST_QUESTIONS) {
  const direct = findDirectAnswer(item.question);
  const answer = direct?.answer ?? "";
  const ok =
    Boolean(direct) &&
    normalizeText(answer).includes(normalizeText(item.expect));

  if (ok) {
    passed++;
    console.log(`✅ ${item.question}`);
  } else {
    failed++;
    console.log(`❌ ${item.question}`);
    console.log(`   attendu : "${item.expect}"`);
    console.log(`   obtenu  : ${direct ? direct.question : "(aucune réponse)"}`);
    if (direct) console.log(`   réponse : ${direct.answer.slice(0, 160)}…`);
  }
}

console.log("\n=== Détection du besoin (leads) ===");

const serviceCases = [
  { text: "Je veux une formation pour mon équipe", expect: "Formation" },
  { text: "Je cherche un coach exécutif", expect: "Coaching individuel" },
  { text: "Où puis-je acheter vos e-books ?", expect: "E-books & Ressources" },
  { text: "Quand est le prochain webinaire ?", expect: "Webinaire" },
  { text: "Nous avons besoin d'aide sur nos procédures internes", expect: "Conseil en procédures & structuration" },
  { text: "Bonjour, comment allez-vous ?", expect: null },
];

for (const item of serviceCases) {
  const got = detectServiceInterest(item.text);
  const ok = got === item.expect;
  if (ok) {
    passed++;
    console.log(`✅ ${item.text} → ${got ?? "(aucun)"}`);
  } else {
    failed++;
    console.log(`❌ ${item.text} → attendu ${item.expect ?? "(aucun)"}, obtenu ${got ?? "(aucun)"}`);
  }
}

console.log(`\nRésultat : ${passed} réussi(s), ${failed} échec(s)\n`);
process.exit(failed === 0 ? 0 : 1);
