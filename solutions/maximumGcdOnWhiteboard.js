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
  const k = readInt();
  const freq = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) freq[readInt()]++;
  const pref = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) pref[i] = pref[i - 1] + freq[i];

  let ans = 1;
  for (let d = n; d >= 1; d--) {
    const lim = 4 * d - 1 < n ? 4 * d - 1 : n;
    let good = freq[d];
    if (2 * d <= n) good += freq[2 * d];
    if (3 * d <= n) good += freq[3 * d];
    const need = pref[lim] - good;
    if (need <= k) {
      ans = d;
      break;
    }
  }
  out.push(ans);
}
process.stdout.write(out.join('\n') + '\n');
