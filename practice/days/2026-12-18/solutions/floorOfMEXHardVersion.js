const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/).map(Number);
let idx = 0;
const MOD = 1000000007;

function solve() {
  const t = input[idx++];
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = input[idx++];
    const a = new Int32Array(n + 1);
    for (let k = 1; k <= n; k++) a[k] = input[idx++];
    const ban = new Int32Array(n + 1);
    const need = new Int32Array(n).fill(-1);
    for (let k = 1; k <= n; k++) {
      const st = a[k] * k;
      if (st < n) { ban[st]++; ban[Math.min(n, st + k)]--; }
      for (let j = 0; j < a[k]; j++) {
        const r = Math.min(n - 1, j * k + k - 1);
        if (j * k > need[r]) need[r] = j * k;
      }
    }
    const ways = new Int32Array(n + 1);
    let none = 1, total = 1, lo = 0, cur = 0;
    for (let x = 0; x < n; x++) {
      cur += ban[x];
      if (cur === 0) {
        ways[x] = total;
        total = (total + ways[x]) % MOD;
      }
      if (need[x] >= 0) {
        if (none) { total = (total - none + MOD) % MOD; none = 0; }
        while (lo < need[x]) { total = (total - ways[lo] + MOD) % MOD; ways[lo] = 0; lo++; }
      }
    }
    out.push(total);
  }
  console.log(out.join('\n'));
}

solve();
