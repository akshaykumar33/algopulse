const fs = require('fs');
const n = +fs.readFileSync(0, 'utf8').trim();
let x = n;
let ans = 1;
for (let p = 2; p * p <= x; p++) {
  if (x % p === 0) {
    ans *= p;
    while (x % p === 0) x = Math.floor(x / p);
  }
}
if (x > 1) ans *= x;
console.log(ans);
