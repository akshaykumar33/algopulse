'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

function solve() {
  if (!data[0]) return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    const c = readInt();
    const k = readInt();
    const cnt = new Int32Array(n);
    for (let i = 0; i < k; i++) {
      const l = readInt() - 1;
      const r = readInt() - 1;
      for (let j = l; j <= r; j++) cnt[j]++;
    }

    const dp = new Float64Array(c);
    const nxt = new Float64Array(c);
    const expVal = new Float64Array(k + 1);
    dp[1] = 1.0;

    let e0 = 0;
    for (let col = 0; col < c; col++) e0 += col * dp[col];
    expVal[0] = e0;

    const factor = 0.5 / c;
    for (let step = 1; step <= k; step++) {
      nxt.fill(0);
      for (let col = 0; col < c; col++) {
        const p = dp[col];
        if (p === 0) continue;
        nxt[col] += p * 0.5;
        const pf = p * factor;
        for (let b = 0; b < c; b++) {
          nxt[(col * b) % c] += pf;
        }
      }
      let ev = 0;
      for (let col = 0; col < c; col++) {
        dp[col] = nxt[col];
        ev += col * nxt[col];
      }
      expVal[step] = ev;
    }

    let ans = 0;
    for (let j = 0; j < n; j++) ans += expVal[cnt[j]];
    print(ans.toFixed(9));
  }
}

solve();
printAll();
