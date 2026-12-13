const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function fold(num, den, lim) {
  const period = 2 * lim * den;
  let rem = ((num % period) + period) % period;
  if (rem > lim * den) rem = period - rem;
  return rem / den;
}

function solve() {
  if (ptr >= tokens.length) return;
  const a = parseInt(tokens[ptr++], 10);
  const b = parseInt(tokens[ptr++], 10);
  const m = parseInt(tokens[ptr++], 10);
  const vx = parseInt(tokens[ptr++], 10);
  const vy = parseInt(tokens[ptr++], 10);
  const vz = parseInt(tokens[ptr++], 10);

  const den = -vy;
  const x0 = fold(a * den + 2 * vx * m, 2 * den, a);
  const z0 = fold(vz * m, den, b);
  console.log(x0.toFixed(10) + ' ' + z0.toFixed(10));
}

solve();
