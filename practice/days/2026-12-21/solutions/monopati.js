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
  const a1 = new Int32Array(n);
  const a2 = new Int32Array(n);
  for (let i = 0; i < n; i++) a1[i] = readInt();
  for (let i = 0; i < n; i++) a2[i] = readInt();

  const prefMin = new Int32Array(n);
  const prefMax = new Int32Array(n);
  prefMin[0] = a1[0];
  prefMax[0] = a1[0];
  for (let i = 1; i < n; i++) {
    const v = a1[i];
    prefMin[i] = v < prefMin[i - 1] ? v : prefMin[i - 1];
    prefMax[i] = v > prefMax[i - 1] ? v : prefMax[i - 1];
  }

  const suffMin = new Int32Array(n);
  const suffMax = new Int32Array(n);
  suffMin[n - 1] = a2[n - 1];
  suffMax[n - 1] = a2[n - 1];
  for (let i = n - 2; i >= 0; i--) {
    const v = a2[i];
    suffMin[i] = v < suffMin[i + 1] ? v : suffMin[i + 1];
    suffMax[i] = v > suffMax[i + 1] ? v : suffMax[i + 1];
  }

  const m = 2 * n;
  const best = new Int32Array(m + 2);
  best.fill(m + 1);
  for (let k = 0; k < n; k++) {
    const mn = prefMin[k] < suffMin[k] ? prefMin[k] : suffMin[k];
    const mx = prefMax[k] > suffMax[k] ? prefMax[k] : suffMax[k];
    if (mx < best[mn]) best[mn] = mx;
  }

  let ans = 0;
  let cur = m + 1;
  for (let l = m; l >= 1; l--) {
    if (best[l] < cur) cur = best[l];
    if (cur <= m) ans += m - cur + 1;
  }
  out.push(ans);
}
process.stdout.write(out.join('\n') + '\n');
