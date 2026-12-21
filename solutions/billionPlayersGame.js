'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let pos = 0;
const len = data.length;

function readInt() {
  while (pos < len && data.charCodeAt(pos) <= 32) pos++;
  let res = 0;
  while (pos < len) {
    const c = data.charCodeAt(pos);
    if (c < 48 || c > 57) break;
    res = res * 10 + (c - 48);
    pos++;
  }
  return res;
}

const out = [];
const T = readInt();
for (let tc = 0; tc < T; tc++) {
  const n = readInt();
  const l = readInt();
  const r = readInt();
  let baseL = 0;
  let baseR = 0;
  const mid = [];
  for (let i = 0; i < n; i++) {
    const v = readInt();
    if (v < l) {
      baseL += l - v;
      baseR += r - v;
    } else if (v > r) {
      baseL += v - l;
      baseR += v - r;
    } else {
      mid.push(v);
    }
  }
  mid.sort((x, y) => x - y);
  const k = mid.length;
  const pref = new Float64Array(k + 1);
  for (let i = 0; i < k; i++) pref[i + 1] = pref[i] + mid[i];
  const total = pref[k];

  let ans = -Infinity;
  for (let nR = 0; nR <= k; nR++) {
    const sumR = pref[nR];
    const nL1 = k - nR;
    const sumL1 = total - sumR;
    const fL1 = baseL + nR * l - sumR + sumL1 - nL1 * l;
    const fR1 = baseR + nR * r - sumR + sumL1 - nL1 * r;
    const m1 = fL1 < fR1 ? fL1 : fR1;
    if (m1 > ans) ans = m1;

    if (nR < k) {
      const nL2 = k - 1 - nR;
      const sumL2 = total - pref[nR + 1];
      const fL2 = baseL + nR * l - sumR + sumL2 - nL2 * l;
      const fR2 = baseR + nR * r - sumR + sumL2 - nL2 * r;
      const m2 = fL2 < fR2 ? fL2 : fR2;
      if (m2 > ans) ans = m2;
    }
  }
  out.push(ans);
}
process.stdout.write(out.join('\n') + '\n');
