const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;
const t = +data[ptr++];
const out = [];
function minSplit(n, p, s) {
  const idx = new Int32Array(n);
  for (let i = 0; i < n; i++) idx[i] = i;
  idx.sort((a, b) => p[a] - p[b]);
  const sufMin = new Int32Array(n);
  const sufMax = new Int32Array(n);
  sufMin[n - 1] = s[idx[n - 1]];
  sufMax[n - 1] = s[idx[n - 1]];
  for (let i = n - 2; i >= 0; i--) {
    const v = s[idx[i]];
    sufMin[i] = v < sufMin[i + 1] ? v : sufMin[i + 1];
    sufMax[i] = v > sufMax[i + 1] ? v : sufMax[i + 1];
  }
  let pMin = s[idx[0]], pMax = s[idx[0]];
  const xMin = p[idx[0]];
  const xMax = p[idx[n - 1]];
  let best = BigInt(xMax - xMin) * BigInt(sufMax[0] - sufMin[0]);
  for (let i = 0; i < n - 1; i++) {
    const v = s[idx[i]];
    if (v < pMin) pMin = v;
    if (v > pMax) pMax = v;
    const a1 = BigInt(p[idx[i]] - xMin) * BigInt(pMax - pMin);
    const a2 = BigInt(xMax - p[idx[i + 1]]) * BigInt(sufMax[i + 1] - sufMin[i + 1]);
    if (a1 + a2 < best) best = a1 + a2;
  }
  return best;
}
for (let tc = 0; tc < t; tc++) {
  const n = +data[ptr++];
  const x = new Int32Array(n);
  const y = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    x[i] = +data[ptr++];
    y[i] = +data[ptr++];
  }
  if (n <= 2) {
    out.push('0');
    continue;
  }
  const b1 = minSplit(n, x, y);
  const b2 = minSplit(n, y, x);
  out.push((b1 < b2 ? b1 : b2).toString());
}
console.log(out.join('\n'));
