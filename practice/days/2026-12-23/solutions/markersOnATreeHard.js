'use strict';

const fs = require('fs');

const buf = fs.readFileSync(0);
let pos = 0;
const len = buf.length;

function nextInt() {
  while (pos < len && buf[pos] <= 32) pos++;
  let num = 0;
  while (pos < len && buf[pos] > 32) {
    num = num * 10 + (buf[pos++] - 48);
  }
  return num;
}

const MOD = 998244353;
const MAXN = 5005;

function mulMod(a, b) {
  const hi = b >>> 15;
  const lo = b & 32767;
  return ((((a * hi) % MOD) * 32768) + a * lo) % MOD;
}

const pow2 = new Int32Array(MAXN + 1);
pow2[0] = 1;
for (let i = 1; i <= MAXN; i++) {
  let v = pow2[i - 1] * 2;
  if (v >= MOD) v -= MOD;
  pow2[i] = v;
}

function solve() {
  const t = nextInt();
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = nextInt();
    const par = new Int32Array(n + 1);
    const sub = new Int32Array(n + 1);
    for (let i = 2; i <= n; i++) par[i] = nextInt();
    for (let i = 1; i <= n; i++) sub[i] = 1;
    for (let i = n; i >= 2; i--) sub[par[i]] += sub[i];

    const onPath = new Uint8Array(n + 1);
    const pathRev = [];
    for (let u = n; u >= 1; u = par[u]) {
      onPath[u] = 1;
      pathRev.push(u);
      if (u === 1) break;
    }
    pathRev.reverse();
    const d = pathRev.length - 1;

    let offSum = 0;
    const tot = pow2[n];
    for (let i = 2; i <= n; i++) {
      if (!onPath[i]) {
        let ways = tot - pow2[n - sub[i]];
        if (ways < 0) ways += MOD;
        offSum += ways;
        if (offSum >= MOD) offSum -= MOD;
      }
    }

    const sz = new Int32Array(d + 1);
    for (let k = 0; k <= d; k++) {
      const u = pathRev[k];
      if (k < d) {
        sz[k] = sub[u] - sub[pathRev[k + 1]];
      } else {
        sz[k] = sub[u];
      }
    }

    const w = new Int32Array(d + 1);
    w[0] = pow2[sz[0]];
    w[d] = pow2[sz[d]];
    for (let k = 1; k < d; k++) {
      let val = pow2[sz[k]] - 1;
      if (val < 0) val += MOD;
      w[k] = val;
    }

    let pathSum = 0;
    const pref = new Int32Array(d + 2);
    for (let L = 1; L < d; L++) {
      pref[0] = 0;
      const dp0 = w[0];
      pref[1] = dp0;
      let dpD = 0;
      for (let k = 1; k <= d; k++) {
        const left = k > L ? k - L : 0;
        let windowSum = pref[k] - pref[left];
        if (windowSum < 0) windowSum += MOD;
        const cur = mulMod(w[k], windowSum);
        if (k === d) {
          dpD = cur;
        } else {
          let np = pref[k] + cur;
          if (np >= MOD) np -= MOD;
          pref[k + 1] = np;
        }
      }
      pathSum += dpD;
      if (pathSum >= MOD) pathSum -= MOD;
    }

    let ans = offSum + pathSum;
    if (ans >= MOD) ans -= MOD;
    ans = (ans * 2) % MOD;
    out.push(ans);
  }
  process.stdout.write(out.join('\n') + '\n');
}

solve();
