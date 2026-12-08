const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const n = +data[ptr++];
const k = +data[ptr++];
const len = new Int32Array(k);
for (let i = 0; i < k; i++) len[i] = +data[ptr++];
const INF = 1e9;
const dpMin = new Int32Array(n + 1).fill(INF);
const dpMax = new Int32Array(n + 1).fill(-1);
dpMin[0] = 0;
dpMax[0] = 0;
for (let i = 0; i < k; i++) {
  const c = len[i];
  if (c > n) continue;
  for (let s = c; s <= n; s++) {
    const prevMin = dpMin[s - c] + 1;
    if (prevMin < dpMin[s]) dpMin[s] = prevMin;
    const prevMax = dpMax[s - c];
    if (prevMax !== -1 && prevMax + 1 > dpMax[s]) dpMax[s] = prevMax + 1;
  }
}
if (dpMax[n] === -1) console.log('-1 -1');
else console.log(dpMin[n] + ' ' + dpMax[n]);
