const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
function gcd(a, b) {
  while (b !== 0) { const r = a % b; a = b; b = r; }
  return a;
}
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const m = +data[ptr++];
  const a = +data[ptr++];
  const b = +data[ptr++];
  if (gcd(a, n) === 1 && gcd(b, m) === 1 && gcd(n, m) <= 2) out.push('YES');
  else out.push('NO');
}
console.log(out.join('\n'));
