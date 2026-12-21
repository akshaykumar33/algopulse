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

function countAtMost(a, n, lim, l, r, freq) {
  if (lim === 0) return 0;
  let distinct = 0;
  let left = 0;
  let res = 0;
  for (let right = 0; right < n; right++) {
    const v = a[right];
    if (freq[v] === 0) distinct++;
    freq[v]++;
    while (distinct > lim) {
      const lv = a[left++];
      freq[lv]--;
      if (freq[lv] === 0) distinct--;
    }
    const maxB = right - l + 1;
    if (maxB >= 0) {
      let minB = right - r + 1;
      if (left > minB) minB = left;
      if (maxB >= minB) res += maxB - minB + 1;
    }
  }
  for (let i = left; i < n; i++) freq[a[i]] = 0;
  return res;
}

const out = [];
const T = readInt();
for (let tc = 0; tc < T; tc++) {
  const n = readInt();
  const k = readInt();
  const l = readInt();
  const r = readInt();
  const raw = new Int32Array(n);
  const sorted = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    const v = readInt();
    raw[i] = v;
    sorted[i] = v;
  }
  sorted.sort();
  let u = 0;
  for (let i = 0; i < n; i++) {
    if (i === 0 || sorted[i] !== sorted[i - 1]) sorted[u++] = sorted[i];
  }
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    const target = raw[i];
    let lo = 0;
    let hi = u - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (sorted[mid] < target) lo = mid + 1;
      else hi = mid;
    }
    a[i] = lo;
  }
  const freq = new Int32Array(u);
  const ans = countAtMost(a, n, k, l, r, freq) - countAtMost(a, n, k - 1, l, r, freq);
  out.push(ans);
}
process.stdout.write(out.join('\n') + '\n');
