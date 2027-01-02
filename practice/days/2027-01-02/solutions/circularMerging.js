const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
let pos = 0;
const len = data.length;

function nextInt() {
  while (pos < len && data.charCodeAt(pos) <= 32) pos++;
  let val = 0;
  while (pos < len) {
    const c = data.charCodeAt(pos);
    if (c <= 32) break;
    val = val * 10 + (c - 48);
    pos++;
  }
  return val;
}

const out = [];

function solve() {
  const T = nextInt();
  for (let t = 0; t < T; t++) {
    const n = nextInt();
    const m = 2 * n;
    const pref = new Float64Array(m + 1);
    for (let i = 0; i < n; i++) {
      const v = nextInt();
      pref[i + 1] = v;
      pref[i + n + 1] = v;
    }
    for (let i = 1; i <= m; i++) pref[i] += pref[i - 1];

    const dp = new Array(m);
    const opt = new Array(m);
    for (let i = 0; i < m; i++) {
      dp[i] = new Float64Array(m);
      opt[i] = new Int16Array(m);
      opt[i][i] = i;
    }

    for (let size = 2; size <= n; size++) {
      const maxL = m - size;
      for (let l = 0; l <= maxL; l++) {
        const r = l + size - 1;
        const w = pref[r + 1] - pref[l];
        let lo = opt[l][r - 1];
        let hi = opt[l + 1][r];
        if (hi >= r) hi = r - 1;
        let best = Infinity;
        let bestK = lo;
        const dpl = dp[l];
        for (let k = lo; k <= hi; k++) {
          const val = dpl[k] + dp[k + 1][r];
          if (val < best) {
            best = val;
            bestK = k;
          }
        }
        dpl[r] = best + w;
        opt[l][r] = bestK;
      }
    }

    let ans = Infinity;
    for (let i = 0; i < n; i++) {
      const v = dp[i][i + n - 1];
      if (v < ans) ans = v;
    }
    out.push(Math.round(ans));
  }
}

solve();
console.log(out.join('\n'));
