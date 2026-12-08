const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const a = new Int32Array(n);
  let rawSum = 0;
  for (let i = 0; i < n; i++) {
    const v = +data[ptr++];
    a[i] = v;
    rawSum += v;
  }
  let bestSum = rawSum;
  let bestP = -1;
  let prefAbs = 0;
  let suffRaw = rawSum;
  for (let p = 0; p < n; p++) {
    suffRaw -= a[p];
    if (a[p] > 0) {
      const cand = prefAbs - a[p] + suffRaw;
      if (cand > bestSum) {
        bestSum = cand;
        bestP = p;
      }
    }
    prefAbs += Math.abs(a[p]);
  }
  if (bestP === -1) {
    out.push('0', '');
  } else {
    const ops = [];
    let flip = 0;
    for (let i = bestP - 1; i >= 0; i--) {
      const cur = flip ? -a[i] : a[i];
      if (cur > 0) {
        ops.push(i + 1);
        flip ^= 1;
      }
    }
    ops.push(bestP + 1);
    out.push(String(ops.length), ops.join(' '));
  }
}
console.log(out.join('\n'));
