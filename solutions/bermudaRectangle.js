const fs = require('fs');
const data = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let ptr = 0;

function solve() {
  const T = Number(data[ptr++]);
  const out = [];
  for (let t = 0; t < T; t++) {
    const S = Number(data[ptr++]);
    const q = Number(data[ptr++]);
    const small = [];
    const large = [];
    const lim = Math.floor(Math.sqrt(S));
    for (let d = 1; d <= lim; d++) {
      if (S % d === 0) {
        small.push(d);
        const other = S / d;
        if (other !== d) large.push(other);
      }
    }
    const m = small.length + large.length;
    const a = new Float64Array(m + 1);
    const b = new Float64Array(m + 1);
    let idx = 1;
    for (let i = 0; i < small.length; i++) {
      a[idx] = small[i];
      b[idx] = S / small[i];
      idx++;
    }
    for (let i = large.length - 1; i >= 0; i--) {
      a[idx] = large[i];
      b[idx] = S / large[i];
      idx++;
    }
    const pref = new Float64Array(m + 1);
    for (let i = 1; i <= m; i++) {
      pref[i] = pref[i - 1] + (a[i] - a[i - 1]) * b[i];
    }
    for (let qi = 0; qi < q; qi++) {
      const x = Number(data[ptr++]);
      const y = Number(data[ptr++]);
      let lo = 0;
      let hi = m;
      while (lo < hi) {
        const mid = (lo + hi + 1) >> 1;
        if (a[mid] <= x) lo = mid;
        else hi = mid - 1;
      }
      const qx = lo;
      lo = 0;
      hi = m;
      while (lo < hi) {
        const mid = (lo + hi + 1) >> 1;
        if (b[mid] >= y) lo = mid;
        else hi = mid - 1;
      }
      const py = lo;
      const p = qx < py ? qx : py;
      let ans = a[p] * y + (pref[qx] - pref[p]);
      if (qx < m && a[qx] < x) {
        const h = b[qx + 1] < y ? b[qx + 1] : y;
        ans += (x - a[qx]) * h;
      }
      out.push(ans);
    }
  }
  console.log(out.join('\n'));
}

solve();
