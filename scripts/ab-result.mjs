// Reads the result of an A/B test. Get the four numbers from GA4, then run:
//   npm run ab -- <A visitors> <A clicks> <B visitors> <B clicks>
//   npm run ab -- 1200 48 1180 71

const [visitorsA, clicksA, visitorsB, clicksB] = process.argv.slice(2).map(Number);

const valid =
  [visitorsA, clicksA, visitorsB, clicksB].every((n) => Number.isInteger(n) && n >= 0) &&
  visitorsA > 0 &&
  visitorsB > 0 &&
  clicksA <= visitorsA &&
  clicksB <= visitorsB;

if (!valid) {
  console.log('Usage: npm run ab -- <A visitors> <A clicks> <B visitors> <B clicks>');
  process.exit(1);
}

const rateA = clicksA / visitorsA;
const rateB = clicksB / visitorsB;
const percent = (n) => `${(n * 100).toFixed(2)}%`;

// Two-proportion z-test: how often would a gap this big show up by luck alone?
const pooled = (clicksA + clicksB) / (visitorsA + visitorsB);
const error = Math.sqrt(pooled * (1 - pooled) * (1 / visitorsA + 1 / visitorsB));
const z = error === 0 ? 0 : (rateB - rateA) / error;
const pValue = 2 * (1 - normalCdf(Math.abs(z)));

console.log(`A: ${percent(rateA)} clicked`);
console.log(`B: ${percent(rateB)} clicked`);
if (rateA > 0) console.log(`B compared with A: ${rateB >= rateA ? '+' : ''}${percent(rateB / rateA - 1)}`);
console.log(`Chance of a gap this big if the versions perform the same: ${percent(pValue)}`);

if (Math.min(clicksA, clicksB) < 25) {
  console.log('\nToo few clicks to trust. Keep the test running until each version has at least 25.');
} else if (pValue < 0.05) {
  console.log(`\n${rateB > rateA ? 'B' : 'A'} did better, and luck is an unlikely explanation.`);
} else {
  console.log('\nNo clear winner. The gap could easily be luck.');
}
console.log('Decide how long to run a test before it starts. Stopping when it looks good gives false wins.');

// Zelen and Severo's approximation of the normal curve.
function normalCdf(x) {
  const t = 1 / (1 + 0.2316419 * x);
  const d = 0.3989422804014327 * Math.exp((-x * x) / 2);
  return (
    1 - d * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))))
  );
}
