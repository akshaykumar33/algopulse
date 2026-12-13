const fs = require('fs');
const raw = fs.readFileSync(0, 'utf-8').trim();
const tokens = raw ? raw.split(/\s+/) : [];
let ptr = 0;

function readInt() {
  return parseInt(tokens[ptr++], 10);
}

const output = [];

function solve() {
  if (ptr >= tokens.length) return;
  const t = readInt();
  for (let tc = 0; tc < t; tc++) {
    const n = readInt();
    const a = new Int32Array(n);
    let total = 0;
    for (let i = 0; i < n; i++) {
      a[i] = readInt();
      total += a[i];
    }
    const p = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      p[i] = readInt();
    }
    const dp = new Float64Array(total + 1);
    dp[0] = 1;
    let curSum = 0;
    for (let i = 0; i < n; i++) {
      const w = a[i];
      const q = p[i] / 100;
      const r = 1 - q;
      for (let s = curSum; s >= 0; s--) {
        const val = dp[s];
        if (val === 0) continue;
        dp[s] = val * r;
        dp[s + w] += val * q;
      }
      curSum += w;
    }
    const need = (total + 1) >> 1;
    let ans = 0;
    for (let s = need; s <= total; s++) {
      ans += dp[s];
    }
    output.push(ans.toFixed(7));
  }
}

solve();
console.log(output.join('\n'));
