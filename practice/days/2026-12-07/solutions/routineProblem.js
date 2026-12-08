const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
const a = +data[0];
const b = +data[1];
const c = +data[2];
const d = +data[3];
function gcd(x, y) {
  while (y !== 0) { const r = x % y; x = y; y = r; }
  return x;
}
let num, den;
if (a * d >= b * c) {
  num = a * d - b * c;
  den = a * d;
} else {
  num = b * c - a * d;
  den = b * c;
}
const g = gcd(num, den);
console.log((num / g) + '/' + (den / g));
