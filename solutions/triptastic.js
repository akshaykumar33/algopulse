const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

const out = [];

function solve() {
  const T = Number(input[ptr++]);
  for (let tc = 0; tc < T; tc++) {
    const n = Number(input[ptr++]);
    const m = Number(input[ptr++]);
    const k = Number(input[ptr++]);
    const need = k + 1;
    const stride = m + 1;
    const grid = new Int32Array(n * m);
    const pref = new Float64Array((n + 1) * stride);
    let total = 0;
    for (let i = 0; i < n; i++) {
      const rowOff = i * m;
      const pRow = (i + 1) * stride;
      const pPrev = i * stride;
      let rowSum = 0;
      for (let j = 0; j < m; j++) {
        const v = Number(input[ptr++]);
        grid[rowOff + j] = v;
        rowSum += v;
        pref[pRow + j + 1] = pref[pPrev + j + 1] + rowSum;
      }
      total += rowSum;
    }
    if (total < need) {
      out.push('-1');
      continue;
    }
    let lo = 0;
    let hi = n > m ? n : m;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      let ok = false;
      for (let i = 0; i < n && !ok; i++) {
        const r1 = i - mid < 0 ? 0 : i - mid;
        const r2 = i + mid >= n ? n - 1 : i + mid;
        const pR2 = (r2 + 1) * stride;
        const pR1 = r1 * stride;
        const rowOff = i * m;
        for (let j = 0; j < m; j++) {
          if (grid[rowOff + j] === 0) continue;
          const c1 = j - mid < 0 ? 0 : j - mid;
          const c2 = j + mid >= m ? m - 1 : j + mid;
          const s = pref[pR2 + c2 + 1] - pref[pR1 + c2 + 1] - pref[pR2 + c1] + pref[pR1 + c1];
          if (s >= need) {
            ok = true;
            break;
          }
        }
      }
      if (ok) hi = mid;
      else lo = mid + 1;
    }
    out.push(lo);
  }
  console.log(out.join('\n'));
}

solve();
