const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const MOD = 1000000007n;
const t = +data[ptr++];
const out = [];
function modPow(a, e) {
  let res = 1n;
  a %= MOD;
  while (e > 0n) {
    if (e & 1n) res = (res * a) % MOD;
    a = (a * a) % MOD;
    e >>= 1n;
  }
  return res;
}
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = +data[ptr++];
  a.sort();
  if (n === 1) {
    out.push(String(a[0] % 1000000007));
    continue;
  }
  const b = new Int32Array(n);
  for (let i = 0; i < n; i++) b[i] = a[n - 1 - i];
  if (b[0] === b[1]) {
    out.push('1');
    continue;
  }
  let k = 0;
  for (let i = 0; i < n; i++) {
    if (i + 1 < n && b[i] === b[i + 1]) break;
    k++;
  }
  let ans = BigInt(b[0]) % MOD;
  for (let i = 1; i < k; i++) {
    ans = (ans + modPow(BigInt(b[i] - 1), BigInt(i + 1))) % MOD;
  }
  out.push(ans.toString());
}
console.log(out.join('\n'));
