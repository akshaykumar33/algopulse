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
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = readInt();
  a.sort();

  let pairSum = 0;
  let pairCnt = 0;
  const odds = [];
  let i = 0;
  while (i < n) {
    let j = i;
    while (j < n && a[j] === a[i]) j++;
    const cnt = j - i;
    const pairs = cnt >> 1;
    if (pairs > 0) {
      pairSum += pairs * 2 * a[i];
      pairCnt += pairs * 2;
    }
    if ((cnt & 1) === 1) odds.push(a[i]);
    i = j;
  }

  let ans = 0;
  if (pairCnt >= 4) ans = pairSum;
  if (pairCnt >= 2) {
    for (let k = 0; k < odds.length; k++) {
      if (odds[k] < pairSum) {
        const cand = pairSum + odds[k];
        if (cand > ans) ans = cand;
      }
    }
    for (let k = 0; k + 1 < odds.length; k++) {
      if (odds[k + 1] - odds[k] < pairSum) {
        const cand = pairSum + odds[k] + odds[k + 1];
        if (cand > ans) ans = cand;
      }
    }
  }
  out.push(ans);
}
process.stdout.write(out.join('\n') + '\n');
