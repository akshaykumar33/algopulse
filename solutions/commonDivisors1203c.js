const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const n = +data[ptr++];
function gcd(a, b) {
  while (b !== 0) {
    const r = a % b;
    a = b;
    b = r;
  }
  return a;
}
let g = +data[ptr++];
for (let i = 1; i < n; i++) g = gcd(g, +data[ptr++]);
let ans = 0;
for (let d = 1; d * d <= g; d++) {
  if (g % d === 0) {
    ans++;
    if (d * d !== g) ans++;
  }
}
console.log(ans);
