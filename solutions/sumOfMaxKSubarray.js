const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;
const readInt = () => parseInt(data[idx++], 10);

const MOD = 1000000007n;
const MAXN = 300000;
const fact = new BigInt64Array(MAXN + 1);
fact[0] = 1n;
for (let i = 1; i <= MAXN; i++) {
  fact[i] = (fact[i - 1] * BigInt(i)) % MOD;
}

const output = [];
function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const row = new Array(n);
    for (let k = 1; k <= n; k++) {
      const m = n - k + 1;
      const q = (m / k) | 0;
      const r = m % k;
      let val;
      if (r === 0) {
        val = (fact[q] * fact[n - q]) % MOD;
      } else {
        val = (((fact[q + 1] * BigInt(k - r + 1)) % MOD) * fact[n - q - 1]) % MOD;
      }
      row[k - 1] = val.toString();
    }
    output.push(row.join(' '));
  }
}

solve();
console.log(output.join('\n'));
