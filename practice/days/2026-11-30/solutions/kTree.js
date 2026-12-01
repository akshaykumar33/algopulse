const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);

let ptr = 0;
const n = parseInt(tokens[ptr++], 10);
const k = parseInt(tokens[ptr++], 10);
const d = parseInt(tokens[ptr++], 10);

const MOD = 1000000007;

const dpTotal = new Array(n + 1).fill(0);
const dpAtLeastD = new Array(n + 1).fill(0);

dpTotal[0] = 1;
dpAtLeastD[0] = 1;

for (let i = 1; i <= n; ++i) {
  for (let j = 1; j <= k; ++j) {
    if (i - j >= 0) {
      dpTotal[i] = (dpTotal[i] + dpTotal[i - j]) % MOD;
    }
  }

  for (let j = 1; j < d; ++j) {
    if (i - j >= 0) {
      dpAtLeastD[i] = (dpAtLeastD[i] + dpAtLeastD[i - j]) % MOD;
    }
  }
}

const ans = (dpTotal[n] - dpAtLeastD[n] + MOD) % MOD;
console.log(ans);
