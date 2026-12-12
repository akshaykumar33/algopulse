const fs = require('fs');
const input = fs.readFileSync(0, 'utf-8').trim().split(/\s+/);
let ptr = 0;

const readInt = () => parseInt(input[ptr++], 10);

function solve() {
  const MAXA = 100000;
  const dcnt = new Int32Array(MAXA + 1);
  for (let d = 1; d <= MAXA; d++) {
    for (let x = d; x <= MAXA; x += d) dcnt[x]++;
  }
  const dstart = new Int32Array(MAXA + 2);
  for (let i = 1; i <= MAXA + 1; i++) dstart[i] = dstart[i - 1] + dcnt[i - 1];
  const divs = new Int32Array(dstart[MAXA + 1]);
  const dpos = new Int32Array(dstart);
  for (let d = 1; d <= MAXA; d++) {
    for (let x = d; x <= MAXA; x += d) divs[dpos[x]++] = d;
  }

  const t = readInt();
  const out = new Array(t);
  for (let tc = 0; tc < t; tc++) {
    const n = readInt();
    const m = readInt();
    const a = new Int32Array(n);
    for (let i = 0; i < n; i++) a[i] = readInt();
    a.sort();
    const cnt = new Int32Array(m + 1);
    let covered = 0;
    let l = 0;
    let ans = 1e9;
    for (let r = 0; r < n; r++) {
      const rv = a[r];
      const rs = dstart[rv];
      const re = dstart[rv + 1];
      for (let i = rs; i < re; i++) {
        const d = divs[i];
        if (d > m) break;
        if (cnt[d]++ === 0) covered++;
      }
      while (covered === m) {
        const diff = a[r] - a[l];
        if (diff < ans) ans = diff;
        const lv = a[l];
        const ls = dstart[lv];
        const le = dstart[lv + 1];
        for (let i = ls; i < le; i++) {
          const d = divs[i];
          if (d > m) break;
          if (--cnt[d] === 0) covered--;
        }
        l++;
      }
    }
    out[tc] = ans === 1e9 ? -1 : ans;
  }
  console.log(out.join('\n'));
}

solve();
