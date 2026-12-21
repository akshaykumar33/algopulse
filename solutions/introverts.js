'use strict';

const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const nextInt = () => Number(data[ptr++]);

function solve() {
  const t = nextInt();
  const out = new Array(t);
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const pos = new Int32Array(n + 1);
    for (let i = 1; i <= n; i++) {
      pos[nextInt()] = i;
    }
    if (n <= 2) {
      out[tc] = 'YES';
      continue;
    }
    const p1 = pos[1];
    const p2 = pos[2];
    if (!((p1 === 1 && p2 === n) || (p1 === n && p2 === 1))) {
      out[tc] = 'NO';
      continue;
    }
    const prv = new Int32Array(n + 2);
    const nxt = new Int32Array(n + 2);
    for (let i = 1; i <= n; i++) {
      prv[i] = i - 1;
      nxt[i] = i + 1;
    }
    const left = new Int32Array(n + 1);
    const right = new Int32Array(n + 1);
    for (let x = n; x >= 3; x--) {
      const p = pos[x];
      const l = prv[p];
      const r = nxt[p];
      left[x] = l;
      right[x] = r;
      nxt[l] = r;
      prv[r] = l;
    }
    const cnt = new Int32Array(n + 2);
    let curD = (n - 1) >> 1;
    cnt[curD] = 1;
    let ok = true;
    for (let x = 3; x <= n; x++) {
      while (curD > 0 && cnt[curD] === 0) curD--;
      const l = left[x];
      const r = right[x];
      const p = pos[x];
      const len = r - l - 1;
      const d = (len + 1) >> 1;
      if (d !== curD) {
        ok = false;
        break;
      }
      const distP = Math.min(p - l, r - p);
      if (distP !== d) {
        ok = false;
        break;
      }
      cnt[d]--;
      const l1 = p - l - 1;
      if (l1 > 0) cnt[(l1 + 1) >> 1]++;
      const l2 = r - p - 1;
      if (l2 > 0) cnt[(l2 + 1) >> 1]++;
    }
    out[tc] = ok ? 'YES' : 'NO';
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
