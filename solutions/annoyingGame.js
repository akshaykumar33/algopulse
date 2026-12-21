'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let pos = 0;
const len = data.length;

function readInt() {
  while (pos < len && data.charCodeAt(pos) <= 32) pos++;
  let neg = false;
  if (pos < len && data.charCodeAt(pos) === 45) {
    neg = true;
    pos++;
  }
  let res = 0;
  while (pos < len) {
    const c = data.charCodeAt(pos);
    if (c < 48 || c > 57) break;
    res = res * 10 + (c - 48);
    pos++;
  }
  return neg ? -res : res;
}

const out = [];
const T = readInt();
for (let tc = 0; tc < T; tc++) {
  const n = readInt();
  const k = readInt();
  const a = new Float64Array(n);
  const b = new Float64Array(n);
  for (let i = 0; i < n; i++) a[i] = readInt();
  for (let i = 0; i < n; i++) b[i] = readInt();

  const pref = new Float64Array(n);
  pref[0] = a[0];
  let best = pref[0];
  for (let i = 1; i < n; i++) {
    const v = pref[i - 1] > 0 ? pref[i - 1] + a[i] : a[i];
    pref[i] = v;
    if (v > best) best = v;
  }

  if ((k & 1) === 0) {
    out.push(best);
    continue;
  }

  const suff = new Float64Array(n);
  suff[n - 1] = a[n - 1];
  for (let i = n - 2; i >= 0; i--) {
    suff[i] = suff[i + 1] > 0 ? suff[i + 1] + a[i] : a[i];
  }

  let ans = best;
  for (let i = 0; i < n; i++) {
    const cand = pref[i] + suff[i] - a[i] + b[i];
    if (cand > ans) ans = cand;
  }
  out.push(ans);
}
process.stdout.write(out.join('\n') + '\n');
