const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const MOD = 998244353;
const n = +data[ptr++];
const k = +data[ptr++];
const thresh = n - k;
let maxSum = 0;
let ways = 1;
let last = -1;
for (let i = 0; i < n; i++) {
  const v = +data[ptr++];
  if (v > thresh) {
    maxSum += v;
    if (last !== -1) {
      ways = (ways * (i - last)) % MOD;
    }
    last = i;
  }
}
console.log(maxSum + ' ' + ways);
