const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function upperBound(arr, lo, hi, target) {
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (arr[mid] < target) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

const out = [];

function solve() {
  const T = Number(input[ptr++]);
  for (let tc = 0; tc < T; tc++) {
    const n = Number(input[ptr++]);
    const a = new Int32Array(n + 1);
    const negPref = new Float64Array(n + 1);
    const prefNegPref = new Float64Array(n + 1);
    let f0 = 0n;
    for (let i = 1; i <= n; i++) {
      const v = Number(input[ptr++]);
      a[i] = v;
      negPref[i] = negPref[i - 1] + (v < 0 ? -v : 0);
      prefNegPref[i] = prefNegPref[i - 1] + negPref[i - 1];
      f0 += BigInt(v) * BigInt(i) * BigInt(n - i + 1);
    }

    const stL = new Int32Array(n + 5);
    const stR = new Int32Array(n + 5);
    const stV = new Float64Array(n + 5);
    const stC = new Float64Array(n + 5);
    let top = 0;
    let stackSum = 0n;
    let totalGain = 0n;

    for (let r = 1; r <= n; r++) {
      const v = a[r] > 0 ? negPref[r - 1] - a[r] : -1e18;
      let nl = r;
      while (top > 0 && stV[top - 1] <= v) {
        top--;
        nl = stL[top];
        stackSum -= BigInt(stC[top]);
      }
      let contrib = 0;
      if (v > -1e17) {
        const cut = upperBound(negPref, nl - 1, r, v);
        const cnt = cut - (nl - 1);
        if (cnt > 0) {
          const sumNeg = prefNegPref[cut] - prefNegPref[nl - 1];
          contrib = cnt * v - sumNeg;
        }
      }
      stL[top] = nl;
      stR[top] = r;
      stV[top] = v;
      stC[top] = contrib;
      top++;
      stackSum += BigInt(contrib);
      totalGain += stackSum;
    }

    out.push((f0 + 2n * totalGain).toString());
  }
  console.log(out.join('\n'));
}

solve();
