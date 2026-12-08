const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
function gcd(a, b) {
  while (b !== 0) { const r = a % b; a = b; b = r; }
  return a;
}
for (let tc = 0; tc < t; tc++) {
  const b = +data[ptr++];
  const c = +data[ptr++];
  out.push(c / gcd(b, c));
}
console.log(out.join('\n'));
