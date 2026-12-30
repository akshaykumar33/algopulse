'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(data[ptr++], 10);

const output = [];
const print = (val) => output.push(val);
const printAll = () => console.log(output.join('\n'));

const MOD = 1000000009;

function buildSA(s, n) {
  const sa = new Int32Array(n);
  const rank = new Int32Array(n);
  const tmp = new Int32Array(n);
  const nsa = new Int32Array(n);
  let maxVal = 205;
  const cnt = new Int32Array(Math.max(n, maxVal) + 2);

  for (let i = 0; i < n; i++) {
    rank[i] = s[i];
    cnt[rank[i]]++;
  }
  for (let i = 1; i <= maxVal; i++) cnt[i] += cnt[i - 1];
  for (let i = n - 1; i >= 0; i--) sa[--cnt[rank[i]]] = i;

  let classes = 1;
  tmp[sa[0]] = 0;
  for (let i = 1; i < n; i++) {
    if (rank[sa[i]] !== rank[sa[i - 1]]) classes++;
    tmp[sa[i]] = classes - 1;
  }
  for (let i = 0; i < n; i++) rank[i] = tmp[i];

  for (let k = 1; k < n && classes < n; k <<= 1) {
    for (let i = 0; i < n; i++) {
      let p = sa[i] - k;
      if (p < 0) p += n;
      nsa[i] = p;
    }
    cnt.fill(0, 0, classes);
    for (let i = 0; i < n; i++) cnt[rank[nsa[i]]]++;
    for (let i = 1; i < classes; i++) cnt[i] += cnt[i - 1];
    for (let i = n - 1; i >= 0; i--) {
      const p = nsa[i];
      sa[--cnt[rank[p]]] = p;
    }
    classes = 1;
    tmp[sa[0]] = 0;
    for (let i = 1; i < n; i++) {
      const a = sa[i];
      const b = sa[i - 1];
      const a2 = a + k < n ? a + k : a + k - n;
      const b2 = b + k < n ? b + k : b + k - n;
      if (rank[a] !== rank[b] || rank[a2] !== rank[b2]) classes++;
      tmp[a] = classes - 1;
    }
    for (let i = 0; i < n; i++) rank[i] = tmp[i];
  }

  return sa;
}

function solve() {
  if (!data[0]) return;
  const T = readInt();
  for (let t = 0; t < T; t++) {
    const n = readInt();
    if (n <= 1) {
      for (let i = 0; i < n; i++) readInt();
      print(0);
      continue;
    }
    let prev = readInt();
    const m = n - 1;
    const s = new Int32Array(m + 1);
    for (let i = 0; i < m; i++) {
      const cur = readInt();
      s[i] = cur - prev + 101;
      prev = cur;
    }
    s[m] = 0;
    const saLen = m + 1;
    const sa = buildSA(s, saLen);
    const rank = new Int32Array(saLen);
    for (let i = 0; i < saLen; i++) rank[sa[i]] = i;

    let lcpSum = 0;
    let h = 0;
    for (let i = 0; i < m; i++) {
      const r = rank[i];
      if (r === 0) continue;
      const j = sa[r - 1];
      while (i + h < m && j + h < m && s[i + h] === s[j + h]) h++;
      lcpSum += h;
      if (h > 0) h--;
    }

    const totalSub = (m * (m + 1)) / 2;
    let ans = (totalSub - lcpSum) % MOD;
    if (ans < 0) ans += MOD;
    print(ans);
  }
}

solve();
printAll();
