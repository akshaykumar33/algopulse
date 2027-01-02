const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let idx = 0;
const len = data.length;

function nextInt() {
  while (idx < len && data.charCodeAt(idx) <= 32) idx++;
  let num = 0;
  while (idx < len) {
    const c = data.charCodeAt(idx);
    if (c <= 32) break;
    num = num * 10 + (c - 48);
    idx++;
  }
  return num;
}

const MOD = 1000000007;
const MAXV = 160;
const SIZE = MAXV * MAXV;
const out = [];

function solve() {
  const T = nextInt();
  let dp = new Int32Array(SIZE);
  let ndp = new Int32Array(SIZE);
  let active = new Int32Array(SIZE);
  let nactive = new Int32Array(SIZE);
  const a = new Int32Array(120);

  for (let tc = 0; tc < T; tc++) {
    const n = nextInt();
    for (let i = 0; i < 120; i++) a[i] = 0;
    for (let i = 0; i < n; i++) a[i] = nextInt();
    if (n === 1) {
      out.push(1);
      continue;
    }
    const startKey = a[0] * MAXV + a[1];
    dp[startKey] = 1;
    active[0] = startKey;
    let actLen = 1;
    let ans = 0;
    let i = 0;
    while (actLen > 0) {
      const baseNext = i + 2 < 120 ? a[i + 2] : 0;
      let nactLen = 0;
      for (let p = 0; p < actLen; p++) {
        const key = active[p];
        const ways = dp[key];
        dp[key] = 0;
        const c0 = (key / MAXV) | 0;
        const c1 = key - c0 * MAXV;
        if (i >= n - 2 && c0 === 0 && c1 === 0 && baseNext === 0) {
          ans += ways;
          if (ans >= MOD) ans -= MOD;
          continue;
        }
        const lim = c0 < c1 ? c0 : c1;
        for (let k = 0; k <= lim; k++) {
          const nkey = (c1 - k) * MAXV + (baseNext + k);
          if (ndp[nkey] === 0) nactive[nactLen++] = nkey;
          let nv = ndp[nkey] + ways;
          if (nv >= MOD) nv -= MOD;
          ndp[nkey] = nv;
        }
      }
      const td = dp;
      dp = ndp;
      ndp = td;
      const ta = active;
      active = nactive;
      nactive = ta;
      actLen = nactLen;
      i++;
    }
    out.push(ans);
  }
}

solve();
console.log(out.join('\n'));
