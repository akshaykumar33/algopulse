const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let idx = 0;

const readInt = () => parseInt(input[idx++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MAX = 200000;
const spf = new Int32Array(MAX + 1);
for (let i = 2; i <= MAX; i++) {
  if (spf[i] === 0) {
    spf[i] = i;
    if (i * i <= MAX) {
      for (let j = i * i; j <= MAX; j += i) {
        if (spf[j] === 0) spf[j] = i;
      }
    }
  }
}

function solve() {
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const k = readInt();
    const a = new Int32Array(n);
    let maxA = k;
    for (let i = 0; i < n; i++) {
      const v = readInt();
      a[i] = v;
      if (v > maxA) maxA = v;
    }
    const dp = new Int32Array(maxA + 1);
    for (let x = k + 1; x <= maxA; x++) {
      let cur = x;
      let best = 1e9;
      while (cur > 1) {
        const p = spf[cur];
        const cost = 1 + p * dp[(x / p) | 0];
        if (cost < best) best = cost;
        while (cur % p === 0) cur = (cur / p) | 0;
      }
      dp[x] = best;
    }
    let ans = 0;
    for (let i = 0; i < n; i++) ans += dp[a[i]];
    print(ans);
  }
}

solve();
printAll();
