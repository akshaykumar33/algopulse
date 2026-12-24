'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;

function solve() {
  const t = Number(data[idx++]);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = Number(data[idx++]);
    const m = Number(data[idx++]);
    const maxV = n + m + 1;
    const cur = new Int32Array(n);
    const start = new Int32Array(maxV);
    start.fill(-1);
    const cnt = new Int32Array(maxV);
    for (let i = 0; i < n; i++) {
      const v = Number(data[idx++]);
      cur[i] = v;
      start[v] = 0;
    }
    for (let step = 1; step <= m; step++) {
      const p = Number(data[idx++]) - 1;
      const v = Number(data[idx++]);
      const old = cur[p];
      if (old !== v) {
        cnt[old] += step - start[old];
        start[old] = -1;
        cur[p] = v;
        start[v] = step;
      }
    }
    for (let i = 0; i < n; i++) {
      const v = cur[i];
      cnt[v] += m + 1 - start[v];
    }
    const M = BigInt(m + 1);
    const totalPairs = (M * (M - 1n)) >> 1n;
    let ans = 0n;
    for (let v = 1; v < maxV; v++) {
      if (cnt[v] > 0) {
        const rem = M - BigInt(cnt[v]);
        ans += totalPairs - ((rem * (rem - 1n)) >> 1n);
      }
    }
    out.push(ans.toString());
  }
  console.log(out.join('\n'));
}

solve();
