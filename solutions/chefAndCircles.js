const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let idx = 0;

const MAXK = 1000000;

function solve() {
  const n = Number(tokens[idx++]);
  const q = Number(tokens[idx++]);
  const x = new Int32Array(n);
  const y = new Int32Array(n);
  const r = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    x[i] = Number(tokens[idx++]);
    y[i] = Number(tokens[idx++]);
    r[i] = Number(tokens[idx++]);
  }
  const diff = new Int32Array(MAXK + 2);
  for (let i = 0; i < n; i++) {
    const xi = x[i];
    const yi = y[i];
    const ri = r[i];
    for (let j = i + 1; j < n; j++) {
      const dx = xi - x[j];
      const dy = yi - y[j];
      const d2 = dx * dx + dy * dy;
      const d = Math.sqrt(d2);
      const rsum = ri + r[j];
      const rdiff = ri > r[j] ? ri - r[j] : r[j] - ri;
      const rsum2 = rsum * rsum;
      const rdiff2 = rdiff * rdiff;

      let lo = 0;
      if (d2 > rsum2) {
        lo = Math.ceil(d - rsum);
        while (lo > 0 && (lo - 1 + rsum) * (lo - 1 + rsum) >= d2) lo--;
        while ((lo + rsum) * (lo + rsum) < d2) lo++;
      } else if (d2 < rdiff2) {
        lo = Math.ceil(rdiff - d);
        while (lo > 0 && rdiff - (lo - 1) >= 0 && (rdiff - (lo - 1)) * (rdiff - (lo - 1)) <= d2) lo--;
        while (rdiff - lo >= 0 && (rdiff - lo) * (rdiff - lo) > d2) lo++;
      }

      let hi = Math.floor(d + rsum);
      while (hi >= rsum && (hi - rsum) * (hi - rsum) > d2) hi--;
      while ((hi + 1 - rsum) * (hi + 1 - rsum) <= d2) hi++;

      if (lo < 0) lo = 0;
      if (hi > MAXK) hi = MAXK;
      if (lo <= hi) {
        diff[lo]++;
        diff[hi + 1]--;
      }
    }
  }
  for (let i = 1; i <= MAXK; i++) diff[i] += diff[i - 1];
  const out = new Array(q);
  for (let i = 0; i < q; i++) {
    out[i] = diff[Number(tokens[idx++])];
  }
  console.log(out.join('\n'));
}

solve();
