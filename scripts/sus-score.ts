import { susScore } from "../src/lib/analytics/study";
const score = susScore(process.argv.slice(2).map(n => n === "-" ? null : Number(n)));
console.log(score === null ? "Incomplete SUS. No score." : "SUS: " + score + " / 100");
